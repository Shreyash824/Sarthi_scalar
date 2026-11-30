# Sarthi — Voice-based public-transit companion

Sarthi opens a Dockerized web application that uses browser GPS to find mapped public-transit stops within a 500-metre radius and returns them by voice in a selected language.

## Features

- GPS location with a 500-metre search radius
- Bus stops, bus stations, railway stations, metro stations and taxi locations
- Voice input and text-to-speech output
- English, Hindi, Marathi, Bengali, Tamil and Telugu interface support
- Leaflet/OpenStreetMap map
- OSRM walking route directions
- Walkable pedestrian/residential street guidance
- Time-based rush-hour caution for 07:00–10:00 and 17:00–21:00
- Docker-only startup

## Start with Docker

```bash
docker compose up --build
```

Open <http://localhost:8000>. Allow location access when the browser asks.

## Stop the application

```bash
docker compose down
``>

## APIs

- `GET /api/nearby?lat=LAT&lon=LON&radius=500`
- `GET /api/route?startLat=LAT&startLon=LON&endLat=LAT&endLon=LON`

## Data and limitations

Nearby transit locations come from OpenStreetMap through the Overpass API. Walking directions come from OSRM. Real-time schedules require a GTFS or city-transit API for the target city. Rush-area warnings are estimates based on time of day, not live crowd or safety data.
