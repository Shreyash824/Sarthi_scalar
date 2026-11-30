import asyncio
from datetime import datetime
import math
import socket
import time

import httpx
from fastapi import FastAPI, HTTPException, Query
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

app = FastAPI(title="Sarthi", version="1.2.0")

EARTH_RADIUS_METERS = 6_371_000
OVERPASS_URLS = (
    "https://overpass-api.de/api/interpreter",
    "https://overpass.openstreetmap.fr/api/interpreter",
    "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
)
NOMINATIM_URL = "https://nominatim.openstreetmap.org"
# The routing.openstreetmap.de foot profile is used for pedestrian routes.
FOOT_ROUTING_URL = "https://routing.openstreetmap.de/routed-foot/route/v1/driving"
USER_AGENT = "SarthiTransit/1.2 (hackathon voice map companion)"
CACHE_SECONDS = 90
_cache: dict[str, tuple[float, dict]] = {}

app.mount("/static", StaticFiles(directory="frontend/static"), name="static")


@app.get("/", include_in_schema=False)
def index():
    """Serve the actual Sarthi app at the Docker-published root URL."""
    return FileResponse("frontend/index.html")


def haversine(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """Return the straight-line distance between two WGS84 positions in metres."""
    lat1, lon1, lat2, lon2 = map(math.radians, (lat1, lon1, lat2, lon2))
    dlat = lat2 - lat1
    dlon = lon2 - lon1
    a = math.sin(dlat / 2) ** 2 + math.cos(lat1) * math.cos(lat2) * math.sin(dlon / 2) ** 2
    return EARTH_RADIUS_METERS * 2 * math.asin(math.sqrt(a))


def bounding_box(lat: float, lon: float, radius: int) -> tuple[float, float, float, float]:
    """Approximate a radius-sized search box; results are later radius-filtered."""
    latitude_delta = radius / 111_320
    longitude_delta = radius / (111_320 * max(math.cos(math.radians(lat)), 0.01))
    return lat - latitude_delta, lon - longitude_delta, lat + latitude_delta, lon + longitude_delta


def cache_get(key: str):
    item = _cache.get(key)
    if not item:
        return None
    saved_at, payload = item
    if time.time() - saved_at > CACHE_SECONDS:
        _cache.pop(key, None)
        return None
    return payload


def cache_put(key: str, payload: dict) -> dict:
    _cache[key] = (time.time(), payload)
    return payload


def rounded_key(kind: str, lat: float, lon: float, radius: int) -> str:
    return f"{kind}:{round(lat, 4)}:{round(lon, 4)}:{radius}"


async def overpass(query: str) -> dict:
    last_error = None
    empty = None
    async with httpx.AsyncClient(timeout=28) as client:
        for url in OVERPASS_URLS:
            for _attempt in (1, 2):
                try:
                    response = await client.post(url, data={"data": query}, headers={"User-Agent": USER_AGENT})
                    if response.status_code in {429, 502, 503, 504}:
                        last_error = httpx.HTTPStatusError(
                            "overpass busy", request=response.request, response=response
                        )
                        await asyncio.sleep(0.8)
                        continue
                    response.raise_for_status()
                    payload = response.json()
                    if payload.get("elements"):
                        return payload
                    empty = payload
                    break
                except (httpx.HTTPError, ValueError) as error:
                    last_error = error
                    await asyncio.sleep(0.4)
    if empty is not None:
        return empty
    raise HTTPException(status_code=502, detail="Map data is temporarily unavailable") from last_error


def element_point(element: dict) -> tuple[float, float] | None:
    center = element.get("center", {})
    place_lat = element.get("lat", center.get("lat"))
    place_lon = element.get("lon", center.get("lon"))
    if place_lat is None or place_lon is None:
        return None
    return float(place_lat), float(place_lon)


def transit_category(tags: dict) -> str:
    """Map common OpenStreetMap tags to human-readable transit categories."""
    if tags.get("railway") == "subway_entrance" or tags.get("station") in {"subway", "light_rail"}:
        return "Metro station"
    if tags.get("railway") in {"station", "halt"}:
        return "Railway station"
    if tags.get("railway") == "tram_stop":
        return "Tram stop"
    if tags.get("amenity") == "bus_station":
        return "Bus station"
    if tags.get("highway") == "bus_stop" or tags.get("public_transport") == "platform":
        return "Bus stop"
    if tags.get("amenity") == "taxi":
        return "Taxi stand"
    if tags.get("public_transport") == "station":
        return "Public transport station"
    return "Transit stop"


def place_record(element: dict, lat: float, lon: float, radius: int, category: str) -> dict | None:
    point = element_point(element)
    if point is None:
        return None
    place_lat, place_lon = point
    distance = haversine(lat, lon, place_lat, place_lon)
    if distance > radius:
        return None
    tags = element.get("tags", {})
    name = tags.get("name") or tags.get("ref") or tags.get("operator") or category
    return {
        "id": f"{element.get('type', 'node')}-{element['id']}",
        "name": name,
        "category": category,
        "distanceMeters": round(distance),
        "latitude": place_lat,
        "longitude": place_lon,
    }


def overpass_query(south: float, west: float, north: float, east: float) -> str:
    """Build a bounded query for transit locations."""
    return f"""
    [out:json][timeout:20];
    (
      nwr["highway"="bus_stop"]({south},{west},{north},{east});
      nwr["amenity"="bus_station"]({south},{west},{north},{east});
      nwr["railway"="station"]({south},{west},{north},{east});
      nwr["station"~"subway|light_rail"]({south},{west},{north},{east});
      nwr["railway"="subway_entrance"]({south},{west},{north},{east});
      nwr["public_transport"~"station|platform"]({south},{west},{north},{east});
      nwr["amenity"="taxi"]({south},{west},{north},{east});
    );
    out center tags;
    """


def train_query(south: float, west: float, north: float, east: float) -> str:
    return f"""
    [out:json][timeout:25];
    (
      nwr["railway"="station"]({south},{west},{north},{east});
      nwr["railway"="halt"]({south},{west},{north},{east});
      nwr["railway"="subway_entrance"]({south},{west},{north},{east});
      nwr["railway"="tram_stop"]({south},{west},{north},{east});
      nwr["station"~"subway|light_rail"]({south},{west},{north},{east});
    );
    out center tags;
    """


def parking_query(south: float, west: float, north: float, east: float) -> str:
    return f"""
    [out:json][timeout:25];
    (
      nwr["amenity"="parking"]({south},{west},{north},{east});
      nwr["amenity"="parking_entrance"]({south},{west},{north},{east});
      nwr["amenity"="parking_space"]({south},{west},{north},{east});
    );
    out center tags;
    """


def walkable_query(south: float, west: float, north: float, east: float) -> str:
    return f"""
    [out:json][timeout:20];
    way["highway"~"footway|path|pedestrian|living_street|steps|residential|service|unclassified|tertiary|secondary|cycleway"]["area"!="yes"]({south},{west},{north},{east});
    out geom 300;
    """


def parking_label(tags: dict) -> str:
    if tags.get("amenity") == "parking_entrance":
        return "Parking entrance"
    if tags.get("amenity") == "parking_space":
        return "Parking space"
    fee = tags.get("fee")
    if fee == "yes":
        return "Paid parking"
    if fee == "no":
        return "Free parking"
    return "Vehicle parking"


def local_ips() -> list[str]:
    ips = set()
    try:
        sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        sock.connect(("8.8.8.8", 80))
        ips.add(sock.getsockname()[0])
        sock.close()
    except OSError:
        pass
    try:
        for info in socket.getaddrinfo(socket.gethostname(), None, socket.AF_INET):
            ip = info[4][0]
            if not ip.startswith("127."):
                ips.add(ip)
    except OSError:
        pass

    def rank(ip: str) -> tuple:
        private_wifi = ip.startswith("192.168.")
        dockerish = ip.startswith("172.")
        return (0 if private_wifi else 1 if not dockerish else 2, ip)

    return sorted(ips, key=rank)


@app.get("/api/health")
def health():
    """Small readiness endpoint; the app has no required secrets or external setup."""
    return {"status": "ok", "app": "Sarthi"}


@app.get("/api/access")
def access():
    """LAN addresses so a phone on the same Wi-Fi can open the laptop demo."""
    return {
        "ips": local_ips(),
        "note": "Phone and laptop must use the same Wi-Fi. Open http://<ip>:<this-port> on the phone.",
    }


@app.get("/api/nearby")
async def nearby(
    lat: float = Query(..., ge=-90, le=90),
    lon: float = Query(..., ge=-180, le=180),
    radius: int = Query(500, ge=100, le=5000),
):
    """Find mapped transport facilities within the requested radius."""
    south, west, north, east = bounding_box(lat, lon, radius)
    payload = await overpass(overpass_query(south, west, north, east))

    places = []
    for element in payload.get("elements", []):
        tags = element.get("tags", {})
        record = place_record(element, lat, lon, radius, transit_category(tags))
        if record:
            record["schedule"] = "Live arrival times need a local transit feed and are not provided by OpenStreetMap."
            places.append(record)

    places.sort(key=lambda place: place["distanceMeters"])
    return {"latitude": lat, "longitude": lon, "radiusMeters": radius, "places": places[:40]}


@app.get("/api/trains")
async def trains(
    lat: float = Query(..., ge=-90, le=90),
    lon: float = Query(..., ge=-180, le=180),
    radius: int = Query(2000, ge=200, le=8000),
):
    """Find railway, metro and tram stops so their icons can be identified on the map."""
    key = rounded_key("trains", lat, lon, radius)
    cached = cache_get(key)
    if cached:
        return cached
    south, west, north, east = bounding_box(lat, lon, radius)
    payload = await overpass(train_query(south, west, north, east))
    places = []
    for element in payload.get("elements", []):
        tags = element.get("tags", {})
        record = place_record(element, lat, lon, radius, transit_category(tags))
        if record:
            record["kind"] = "metro" if "Metro" in record["category"] or record["category"] == "Tram stop" else "train"
            places.append(record)
    places.sort(key=lambda place: place["distanceMeters"])
    return cache_put(key, {"latitude": lat, "longitude": lon, "radiusMeters": radius, "places": places[:60]})


@app.get("/api/parking")
async def parking(
    lat: float = Query(..., ge=-90, le=90),
    lon: float = Query(..., ge=-180, le=180),
    radius: int = Query(1000, ge=200, le=4000),
):
    """Find mapped places a vehicle can park."""
    key = rounded_key("parking", lat, lon, radius)
    cached = cache_get(key)
    if cached:
        return cached
    south, west, north, east = bounding_box(lat, lon, radius)
    payload = await overpass(parking_query(south, west, north, east))
    places = []
    for element in payload.get("elements", []):
        tags = element.get("tags", {})
        record = place_record(element, lat, lon, radius, parking_label(tags))
        if record:
            capacity = tags.get("capacity")
            record["detail"] = f"About {capacity} spaces" if capacity else "Parking point"
            places.append(record)
    places.sort(key=lambda place: place["distanceMeters"])
    return cache_put(key, {"latitude": lat, "longitude": lon, "radiusMeters": radius, "places": places[:80]})


@app.get("/api/walkable")
async def walkable(
    lat: float = Query(..., ge=-90, le=90),
    lon: float = Query(..., ge=-180, le=180),
    radius: int = Query(500, ge=100, le=1500),
):
    """Return walkable streets within the radius as red-line GeoJSON."""
    key = rounded_key("walk", lat, lon, radius)
    cached = cache_get(key)
    if cached:
        return cached
    south, west, north, east = bounding_box(lat, lon, radius)
    payload = await overpass(walkable_query(south, west, north, east))
    features = []
    for element in payload.get("elements", []):
        geometry = element.get("geometry") or []
        coords = [[point["lon"], point["lat"]] for point in geometry if "lat" in point and "lon" in point]
        if len(coords) < 2:
            continue
        nearest = min(haversine(lat, lon, point_lat, point_lon) for point_lon, point_lat in coords)
        if nearest > radius:
            continue
        tags = element.get("tags", {})
        highway = tags.get("highway", "path")
        features.append({
            "type": "Feature",
            "properties": {
                "name": tags.get("name") or "Walkable street",
                "highway": highway,
            },
            "geometry": {"type": "LineString", "coordinates": coords},
        })
        if len(features) >= 500:
            break
    return cache_put(key, {
        "latitude": lat,
        "longitude": lon,
        "radiusMeters": radius,
        "streetCount": len(features),
        "geojson": {"type": "FeatureCollection", "features": features},
    })


@app.get("/api/search")
async def search(q: str = Query(..., min_length=2, max_length=140)):
    """Find a place by name and return map coordinates."""
    try:
        async with httpx.AsyncClient(timeout=15) as client:
            response = await client.get(
                f"{NOMINATIM_URL}/search",
                params={"q": q, "format": "jsonv2", "limit": 6, "addressdetails": 1},
                headers={"User-Agent": USER_AGENT},
            )
            response.raise_for_status()
            payload = response.json()
    except (httpx.HTTPError, ValueError) as error:
        raise HTTPException(status_code=502, detail="Place search is temporarily unavailable") from error

    results = []
    for item in payload:
        try:
            results.append({
                "name": item.get("display_name") or q,
                "shortName": item.get("name") or (item.get("display_name") or q).split(",")[0],
                "latitude": float(item["lat"]),
                "longitude": float(item["lon"]),
            })
        except (KeyError, TypeError, ValueError):
            continue
    return {"query": q, "results": results}


@app.get("/api/reverse")
async def reverse(
    lat: float = Query(..., ge=-90, le=90),
    lon: float = Query(..., ge=-180, le=180),
):
    """Turn the current GPS point into a spoken place name."""
    try:
        async with httpx.AsyncClient(timeout=15) as client:
            response = await client.get(
                f"{NOMINATIM_URL}/reverse",
                params={"lat": lat, "lon": lon, "format": "jsonv2"},
                headers={"User-Agent": USER_AGENT},
            )
            response.raise_for_status()
            payload = response.json()
    except (httpx.HTTPError, ValueError) as error:
        raise HTTPException(status_code=502, detail="Address lookup is temporarily unavailable") from error
    address = payload.get("display_name") or "your current location"
    return {"latitude": lat, "longitude": lon, "address": address}


@app.get("/api/route")
async def walking_route(
    startLat: float = Query(..., ge=-90, le=90),
    startLon: float = Query(..., ge=-180, le=180),
    endLat: float = Query(..., ge=-90, le=90),
    endLon: float = Query(..., ge=-180, le=180),
):
    """Request pedestrian directions and provide explicitly qualified traffic advice."""
    url = f"{FOOT_ROUTING_URL}/{startLon},{startLat};{endLon},{endLat}"
    try:
        async with httpx.AsyncClient(timeout=25) as client:
            response = await client.get(
                url,
                params={"overview": "full", "steps": "true", "geometries": "geojson"},
                headers={"User-Agent": USER_AGENT},
            )
            response.raise_for_status()
            payload = response.json()
    except (httpx.HTTPError, ValueError) as error:
        raise HTTPException(status_code=502, detail="Walking route service is temporarily unavailable") from error

    if payload.get("code") != "Ok" or not payload.get("routes"):
        raise HTTPException(status_code=404, detail="No walkable route was found")

    selected = payload["routes"][0]
    instructions = []
    for leg in selected.get("legs", []):
        for step in leg.get("steps", []):
            maneuver = step.get("maneuver", {})
            instructions.append({
                "instruction": maneuver.get("type", "continue").replace("-", " ").capitalize(),
                "road": step.get("name") or "the path",
                "distanceMeters": round(step.get("distance", 0)),
            })

    hour = datetime.now().hour
    rush_hour_estimate = 7 <= hour <= 10 or 17 <= hour <= 21
    return {
        "distanceMeters": round(selected.get("distance", 0)),
        "durationMinutes": max(1, round(selected.get("duration", 0) / 60)),
        "geometry": selected["geometry"],
        "instructions": instructions,
        "streetAdvice": {
            "preferred": "Follow mapped footpaths and pedestrian streets where available.",
            "caution": "Use footpaths, cross at marked crossings, and avoid walking in vehicle lanes.",
            "trafficStatus": "Possible rush-hour street activity" if rush_hour_estimate else "No rush-hour estimate currently",
            "note": "Rush-hour status is based only on local clock time, not live congestion, crowd, lighting, or safety data.",
        },
    }
