# Sarthi — Voice Transit Companion

Sarthi is a voice-enabled web app that searches mapped bus, metro, railway and public-vehicle stops within 500 metres of your GPS location. Select a stop for pedestrian directions and street guidance.

## Run with one command

Docker and Docker Compose are the only requirements. No API keys, `.env` file, frontend build step or host-side dependencies are needed.

```bash
docker compose up --build
```

Open <http://localhost:8000>. The published port serves Sarthi's main screen. Grant browser location permission to search nearby. Stop the app with `docker compose down`.

## Features

- GPS search for transit locations inside a 500-metre radius
- English, Hindi, Marathi, Bengali, Tamil and Telugu spoken responses
- Browser voice input and speech synthesis where supported
- Map, pedestrian route, distance and walking directions
- Footpath and pedestrian street guidance
- Rush-hour street-activity estimate with clear limitations
- No secrets or required environment variables

## Data notes

Transit locations are queried from OpenStreetMap via Overpass. Pedestrian routing uses the public OpenStreetMap routing service. Live timetables are not included: schedules require an authoritative local GTFS or transit-operator feed. Rush-hour status is a clock-based estimate only; it is not live congestion, crowd, lighting or safety data. External map/data services require an internet connection and can occasionally be unavailable. The main screen still loads without them.

## API

- `GET /api/health` — container readiness
- `GET /api/nearby?lat=LAT&lon=LON&radius=500` — nearby map data
- `GET /api/route?startLat=LAT&startLon=LON&endLat=LAT&endLon=LON` — pedestrian directions
