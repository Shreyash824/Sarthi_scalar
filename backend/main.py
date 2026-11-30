from fastapi import FastAPI, HTTPException, Query
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
import httpx
import math
from datetime import datetime

app = FastAPI(title="Sarthi", version="1.0.0")

EARTH_RADIUS_METERS = 6371000
OVERPASS_URL = "https://overpass-api.de/api/interpreter"
OSRM_URL = "https://router.project-osrm.org/route/v1/walking"

app.mount("/static", StaticFiles(directory="frontend/static"), name="static")


@app.get("/")
def index():
    return FileResponse("frontend/index.html")


def haversine(lat1, lon1, lat2, lon2):
    lat1, lon1, lat2, lon2 = map(math.radians, (lat1, lon1, lat2, lon2))
    dlat = lat2 - lat1
    dlon = lon2 - lon1
    a = math.sin(dlat / 2) ** 2 + math.cos(lat1) * math.cos(lat2) * math.sin(dlon / 2) ** 2
    return EARTH_RADIUS_METERS * 2 * math.asin(math.sqrt(a))


def bbox(lat, lon, radius=500):
    lat_delta = radius / 111320
    lon_delta = radius / (111320 * max(math.cos(math.radians(lat)), 0.01))
    return lat - lat_delta, lon - lon_delta, lat + lat_delta, lon + lon_delta


def spoken_category(tags):
    if tags.get("railway") == "station":
        return "Railway station"
    if tags.get("station") == "subway" or tags.get("railway") == "subway_entrance":
        return "Metro station"
    if tags.get("amenity") in ("bus_station", "bus_stop"):
        return "Bus stop"
    if tags.get("highway") == "bus_stop":
        return "Bus stop"
    if tags.get("public_transport") == "station":
        return "Public transport station"
    return "Public vehicle stop"


@app.get("/api/nearby")
async def nearby(lat: float = Query(...), lon: float = Query(...), radius: int = Query(500, ge=100, le=5000)):
    south, west, north, east = bbox(lat, lon, radius)
    query = f"""
    [out:json][timeout:25];
    (
      node["highway"="bus_stop"]({south},{west},{north},{east});
      node["amenity"="bus_station"]({south},{west},{north},{east});
      node["railway"="station"]({south},{west},{north},{east});
      node["station"="subway"]({south},{west},{north},{east});
      node["railway"="subway_entrance"]({south},{west},{north},{east});
      node["public_transport"="station"]({south},{west},{north},{east});
      node["amenity"="taxi"]({south},{west},{north},{east});
    );
    out center;
    """
    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.post(OVERPASS_URL, data={"data": query}, headers={"User-Agent": "Sarthi/1.0"})
        response.raise_for_status()
        data = response.json()

    places = []
    for element in data.get("elements", []):
        place_lat = element.get("lat") or element.get("center", {}).get("lat")
        place_lon = element.get("lon") or element.get("center", {}).get("lon")
        if place_lat is None or place_lon is None:
            continue
        tags = element.get("tags", {})
        name = tags.get("name") or tags.get("ref") or "Unnamed stop"
        distance = haversine(lat, lon, place_lat, place_lon)
        places.append({
            "id": element["id"],
            "name": name,
            "category": spoken_category(tags),
            "distanceMeters": round(distance),
            "latitude": place_lat,
            "longitude": place_lon,
            "schedule": "Use the next arrival displayed by the local transit operator; live timetable unavailable in this deployment.",
        })

    places.sort(key=lambda place: place["distanceMeters"])
    return {"latitude": lat, "longitude": lon, "radiusMeters": radius, "places": places[:30]}


@app.get("/api/route")
async def route(startLat: float = Query(...), startLon: float = Query(...), endLat: float = Query(...), endLon: float = Query(...)):
    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.get(
            f"{OSRM_URL}/{startLon},{startLat};{endLon},{endLat}",
            params={"overview": "full", "steps": "true", "geometries": "geojson"},
            headers={"User-Agent": "Sarthi/1.0"},
        )
        response.raise_for_status()
        data = response.json()

    if data.get("code") != "Ok" or not data.get("routes"):
        raise HTTPException(status_code=404, detail="No walkable route was found")

    selected = data["routes"][0]
    instructions = []
    for leg in selected["legs"]:
        for step in leg["steps"]:
            maneuver = step["maneuver"]
            name = step.get("name") or "the road"
            distance = round(step["distance"])
            instructions.append({
                "instruction": maneuver.get("type", "continue").replace("-", " ").capitalize(),
                "road": name,
                "distanceMeters": distance,
            })

    distance = round(selected["distance"])
    walk_minutes = max(1, round(selected["duration"] / 60))
    hour = datetime.now().hour
    rush = 7 <= hour <= 10 or 17 <= hour <= 21

    return {
        "distanceMeters": distance,
        "durationMinutes": walk_minutes,
        "geometry": selected["geometry"],
        "instructions": instructions,
        "streetAdvice": {
            "preferred": "Choose lit pedestrian routes, footpaths, and residential streets suggested by this route.",
            "caution": "Avoid busy motor roads when an alternative footpath or residential street is available.",
            "trafficStatus": "Rush-hour caution" if rush else "Normal traffic period",
            "note": "Rush-area information is an estimate based on time of day; confirm live conditions locally.",
        },
    }
