from datetime import datetime
import math

import httpx
from fastapi import FastAPI, HTTPException, Query
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

app = FastAPI(title="Sarthi", version="1.1.0")

EARTH_RADIUS_METERS = 6_371_000
OVERPASS_URL = "https://overpass-api.de/api/interpreter"
# The routing.openstreetmap.de foot profile is used for pedestrian routes.
FOOT_ROUTING_URL = "https://routing.openstreetmap.de/routed-foot/route/v1/driving"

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


def transit_category(tags: dict) -> str:
    """Map common OpenStreetMap tags to human-readable transit categories."""
    if tags.get("railway") == "station":
        return "Railway station"
    if tags.get("station") in {"subway", "light_rail"} or tags.get("railway") == "subway_entrance":
        return "Metro station"
    if tags.get("amenity") == "bus_station":
        return "Bus station"
    if tags.get("highway") == "bus_stop" or tags.get("public_transport") == "platform":
        return "Bus stop"
    if tags.get("amenity") == "taxi":
        return "Taxi stand"
    if tags.get("public_transport") == "station":
        return "Public transport station"
    return "Transit stop"


def overpass_query(south: float, west: float, north: float, east: float) -> str:
    """Build a bounded query for transit locations and pedestrian ways."""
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


@app.get("/api/health")
def health():
    """Small readiness endpoint; the app has no required secrets or external setup."""
    return {"status": "ok", "app": "Sarthi"}


@app.get("/api/nearby")
async def nearby(
    lat: float = Query(..., ge=-90, le=90),
    lon: float = Query(..., ge=-180, le=180),
    radius: int = Query(500, ge=100, le=5000),
):
    """Find mapped transport facilities within the requested radius."""
    south, west, north, east = bounding_box(lat, lon, radius)
    query = overpass_query(south, west, north, east)
    try:
        async with httpx.AsyncClient(timeout=25) as client:
            response = await client.post(
                OVERPASS_URL,
                data={"data": query},
                headers={"User-Agent": "SarthiTransit/1.1 (open-source companion app)"},
            )
            response.raise_for_status()
            payload = response.json()
    except (httpx.HTTPError, ValueError) as error:
        raise HTTPException(status_code=502, detail="Transit map data is temporarily unavailable") from error

    places = []
    for element in payload.get("elements", []):
        center = element.get("center", {})
        place_lat = element.get("lat", center.get("lat"))
        place_lon = element.get("lon", center.get("lon"))
        if place_lat is None or place_lon is None:
            continue
        distance = haversine(lat, lon, place_lat, place_lon)
        if distance > radius:
            continue
        tags = element.get("tags", {})
        places.append({
            "id": f"{element.get('type', 'node')}-{element['id']}",
            "name": tags.get("name") or tags.get("ref") or "Unnamed stop",
            "category": transit_category(tags),
            "distanceMeters": round(distance),
            "latitude": place_lat,
            "longitude": place_lon,
            "schedule": "Live arrival times need a local transit feed and are not provided by OpenStreetMap.",
        })

    places.sort(key=lambda place: place["distanceMeters"])
    return {"latitude": lat, "longitude": lon, "radiusMeters": radius, "places": places[:40]}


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
                headers={"User-Agent": "SarthiTransit/1.1"},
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

    # This is an estimate, not live traffic or pedestrian-safety data.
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
