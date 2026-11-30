# Sarthi — Voice Transit Companion

Sarthi is a voice-enabled web app that searches mapped bus, metro, railway and public-vehicle stops within 500 metres of your GPS location. Select a stop for pedestrian directions and street guidance.

## Run on laptop and phone

Double-click `start.bat`. It installs what it needs and opens a secure page so the microphone and GPS also work on a phone.

- Laptop: https://localhost:8443
- Phone, same Wi-Fi: open the `https://` link shown at the top of the page. Choose Advanced, then Continue, then allow Location and Microphone.

Say “where is my location” into the mic and the map marks that GPS point. Say “walk” and the walkable roads appear in red.

Docker still works for the laptop only: `docker compose up --build`, then http://localhost:8000. Phone mic and GPS need `start.bat`.

## What the dashboard does

- **Search** any place and put the walking-person marker on that location.
- **Where is my location** (button or mic) reads GPS and speaks the current place.
- **Walkable roads** draws streets a person can walk within 500 metres as red lines. Say “walk” or tap the walking icon.
- **Train & Metro** puts train and metro icons on the map. Tap an icon to see which station it is.
- **Vehicle parking** shows parking points.
- Voice works in Chrome and Edge: “where is my location”, “walk”, “metro”, “parking”, or a place name.

## Features

- GPS search and place search
- English, Hindi and Marathi spoken responses (other language options use English copy)
- Browser voice input and speech synthesis where supported
- Walkable-road map, train/metro identification, and parking points
- No secrets or required environment variables

## Data notes

Transit locations are queried from OpenStreetMap via Overpass. Pedestrian routing uses the public OpenStreetMap routing service. Live timetables are not included: schedules require an authoritative local GTFS or transit-operator feed. Rush-hour status is a clock-based estimate only; it is not live congestion, crowd, lighting or safety data. External map/data services require an internet connection and can occasionally be unavailable. The main screen still loads without them.

## API

- `GET /api/health` — container readiness
- `GET /api/nearby?lat=LAT&lon=LON&radius=500` — nearby map data
- `GET /api/route?startLat=LAT&startLon=LON&endLat=LAT&endLon=LON` — pedestrian directions
