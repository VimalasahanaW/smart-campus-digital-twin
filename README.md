# Campus Twin: AI Digital Twin for a Smart Campus

A live virtual copy of a college building. It tracks temperature, occupancy and energy use, forecasts the next hour, and raises an alert when a room goes over its limit.

**Live site:** https://smart-campus-digital-twin-seven.vercel.app
**API:** https://smart-campus-backend-yzt1.onrender.com

> The backend runs on free hosting and sleeps when idle. The first visit can take up to 90 seconds to load.

Student project, Saveetha Engineering College.

**Team**

- Vimala Sahana W: backend and deployment
- Preethika: frontend
- Varsha: forecasting models and sensor simulator

## What it does

- **Watch:** shows the latest temperature, occupancy and energy readings for each room on a live floor plan and dashboard.
- **Forecast:** predicts the next hour for each measurement using regression models. Forecasts refresh every 15 minutes.
- **Alert:** raises an alert automatically when a reading goes above 35 °C, 50 people or 4.5 kW.

## How it works

```
Sensors (simulator today, ESP32 later)
        |  POST readings
        v
Spring Boot REST API  ---->  MySQL (Aiven)
        ^                         |
        |  POST forecasts         |  training data
        |                         v
Python prediction script  <--  Regression models
        ^
        |  GET readings, forecasts, alerts
React website (Vercel)
```

The simulator calls the same API a real ESP32 sensor would use, so hardware can replace it without changing the backend or the website.

## Tech stack

| Part | Technology |
|---|---|
| Backend | Java 21, Spring Boot, JPA and Hibernate |
| Database | MySQL, hosted on Aiven |
| Simulator and forecasting | Python, scikit-learn (linear regression), joblib |
| Frontend | React, React Router, Recharts, Vite |
| Hosting | Render (Docker), Vercel |

## Repository layout

```
backend/    Spring Boot application and Dockerfile
frontend/   React website
ml/         Sensor simulator, model training and prediction scripts
docs/       API contract
```

## API overview

Full details are in [`docs/api-contract.md`](docs/api-contract.md).

| Endpoint | Purpose |
|---|---|
| `/api/buildings` | Buildings |
| `/api/sensors` | Sensors (temperature, occupancy, energy) |
| `/api/sensor-readings` | Readings, also filterable with `?sensorId=S001` |
| `/api/predictions` | Forecasts written by the ML script |
| `/api/alerts` | Alerts created automatically by the backend |

Every endpoint supports create, read, update and delete.

## Run it locally

### Backend

Set these environment variables, then run the Spring Boot application from `backend/`:

```
DB_URL=jdbc:mysql://<host>:<port>/<database>
DB_USERNAME=<user>
DB_PASSWORD=<password>
```

### Sensor simulator and forecasts

From the `ml/` folder:

```
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python simulator/sensor_simulator.py
python training/train_model.py
python training/predict.py
```

The simulator posts a reading for every active sensor. The prediction script loads the saved models and posts forecasts every 15 minutes.

### Website

From the `frontend/` folder, create a `.env` file:

```
VITE_API_BASE_URL=https://smart-campus-backend-yzt1.onrender.com
```

Then run:

```
npm install
npm run dev
```

## Limitations

- Sensor readings come from a simulator that follows daily patterns, so the forecasts show that the pipeline works and not how accurate it would be in a real building.
- The forecasting models are simple linear regressions on hour of day, day of week and a class-hours flag.
- Only one building and one room have sensors so far.

## Future work

Real ESP32 sensors, automatic model retraining and validation, more rooms and buildings, and anomaly detection.
