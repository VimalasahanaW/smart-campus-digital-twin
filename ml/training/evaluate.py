import requests
import pandas as pd
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

API_BASE = "https://smart-campus-backend-yzt1.onrender.com"

def get(path):
    r = requests.get(f"{API_BASE}{path}", timeout=120)
    r.raise_for_status()
    return r.json()

readings = pd.DataFrame([
    {"sensor_id": r["sensor"]["id"], "time": r["timestamp"], "actual": r["value"]}
    for r in get("/api/sensor-readings")
])
preds = pd.DataFrame([
    {"sensor_id": p["sensor"]["id"], "type": p["sensor"]["sensorType"],
     "time": p["forDate"], "forecast": p["predictedValue"]}
    for p in get("/api/predictions")
])

readings["time"] = pd.to_datetime(readings["time"])
preds["time"] = pd.to_datetime(preds["time"])
preds = preds[preds["time"] <= pd.Timestamp.now()]   # only forecasts whose time has passed

matched = pd.merge_asof(
    preds.sort_values("time"), readings.sort_values("time"),
    on="time", by="sensor_id", direction="nearest",
    tolerance=pd.Timedelta("5min"),
).dropna(subset=["actual"])

print(f"Matched {len(matched)} forecasts to real readings\n")
for t, g in matched.groupby("type"):
    mae = mean_absolute_error(g["actual"], g["forecast"])
    rmse = mean_squared_error(g["actual"], g["forecast"]) ** 0.5
    r2 = r2_score(g["actual"], g["forecast"]) if len(g) > 1 else float("nan")
    print(f"{t}: n={len(g)}  MAE={mae:.2f}  RMSE={rmse:.2f}  R2={r2:.2f}")

matched.to_csv("forecast_vs_actual.csv", index=False)
print("\nSaved forecast_vs_actual.csv")