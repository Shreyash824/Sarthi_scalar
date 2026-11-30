from datetime import datetime
import math

import httpx
from fastapi import FastAPI, HTTPException, Query
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

app = FastAPI(title="Sarthi", version="1.2.0")
EARTH_RADIUS_METERS = 6_371_000
OVERPASS_URL = "https://overpass-api.de/api/interpreter"
FOOT_ROUTING_URL = "https://routing.openstreetmap.de/routed-foot/route/v1/driving"
app.mount("/static", StaticFiles(directory="frontend/static"), name="static")


@app.get("/", include_in_schema=False)
def index():
    return FileResponse("frontend/index.html")


def haversine(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    lat1, lon1, lat2, lon2 = map(math.radians, (lat1, lon1, lat2, lon2))
    dlat, dlon = lat2 - lat1, lon2 - lon1
    a = math.sin(dlat / 2) ** 2 + math.cos(lat1) * math.cos(lat2) * math.sin(dlon / 2) ** 2
    return EARTH_RADIUS_METERS * 2 * math.asin(math.sqrt(a))


def bounding_box(lat: float, lon: float, radius: int) -> tuple[float, float, float, float]:
    lat_delta = radius / 111_320
    lon_delta = radius / (111_320 * max(math.cos(math.radians(lat)), 0.01))
    return lat - lat_delta, lon - lon_delta, lat + lat_delta, lon + lon_delta


def transit_category(tags: dict) -> str:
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
    return {"status": "ok", "app": "Sarthi"}


@app.get("/api/nearby")
async def nearby(
    lat: float = Query(..., ge=-90, le=90),
    lon: float = Query(..., ge=-180, le=180),
    radius: int = Query(500, ge=100, le=5000),
):
    """Lookup transit data around the exact fresh client-provided GPS coordinate."""
    south, west, north, east = bounding_box(lat, lon, radius)
    try:
        async with httpx.AsyncClient(timeout=httpx.Timeout(30, connect=10)) as client:
            response = await client.post(
                OVERPASS_URL,
                data={"data": overpass_query(south, west, north, east)},
                headers={"User-Agent": "SarthiTransit/1.2 (open-source companion app)"},
            )
            response.raise_for_status()
            payload = response.json()
    except httpx.TimeoutException as error:
        raise HTTPException(status_code=504, detail="OpenStreetMap lookup timed out; retry in a few seconds.") from error
    except httpx.HTTPStatusError as error:
        raise HTTPException(status_code=502, detail=f"OpenStreetMap lookup returned HTTP {error.response.status_code}; retry later.") from error
    except (httpx.HTTPError, ValueError) as error:
        raise HTTPException(status_code=502, detail="Could not connect to OpenStreetMap. Check internet access and retry.") from error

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
    url = f"{FOOT_ROUTING_URL}/{startLon},{startLat};{endLon},{endLat}"
    try:
        async with httpx.AsyncClient(timeout=httpx.Timeout(30, connect=10)) as client:
            response = await client.get(url, params={"overview": "full", "steps": "true", "geometries": "geojson"})
            response.raise_for_status()
            payload = response.json()
    except httpx.TimeoutException as error:
        raise HTTPException(status_code=504, detail="Walking route request timed out; retry shortly.") from error
    except httpx.HTTPStatusError as error:
        raise HTTPException(status_code=502, detail=f"Walking directions service returned HTTP {error.response.status_code}.") from error
    except (httpx.HTTPError, ValueError) as error:
        raise HTTPException(status_code=502, detail="Could not connect to walking directions service.") from error

    if payload.get("code") != "Ok" or not payload.get("routes"):
        raise HTTPException(status_code=404, detail="No walkable route was found for these coordinates.")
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
    rush = 7 <= datetime.now().hour <= 10 or 17 <= datetime.now().hour <= 21
    return {
        "distanceMeters": round(selected.get("distance", 0)),
        "durationMinutes": max(1, round(selected.get("duration", 0) / 60)),
        "geometry": selected["geometry"],
        "instructions": instructions,
        "streetAdvice": {
            "preferred": "Follow mapped footpaths and pedestrian streets where available.",
            "caution": "Use footpaths, cross at marked crossings, and avoid walking in vehicle lanes.",
            "trafficStatus": "Possible rush-hour street activity" if rush else "No rush-hour estimate currently",
            "note": "Rush-hour status is based only on local clock time, not live congestion, crowd, lighting, or safety data.",
        },
    }
