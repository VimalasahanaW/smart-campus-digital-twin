import requests
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

API_BASE = "https://smart-campus-backend-yzt1.onrender.com"
data = requests.get(f"{API_BASE}/api/sensor-readings", timeout=120).json()

df = pd.DataFrame([{"type": r["sensor"]["sensorType"],
                    "time": r["timestamp"], "value": r["value"]} for r in data])
df["time"] = pd.to_datetime(df["time"])
df["hour"] = df["time"].dt.hour
df["day_of_week"] = df["time"].dt.dayofweek
df["is_class_hours"] = df["hour"].between(9, 17).astype(int)
FEATURES = ["hour", "day_of_week", "is_class_hours"]

print(f"Readings: {len(df)}  from {df['time'].min()} to {df['time'].max()}\n")
for t, g in df.groupby("type"):
    X_tr, X_te, y_tr, y_te = train_test_split(
        g[FEATURES], g["value"], test_size=0.2, random_state=42)
    model = LinearRegression().fit(X_tr, y_tr)
    pred = model.predict(X_te)
    mae = mean_absolute_error(y_te, pred)
    rmse = mean_squared_error(y_te, pred) ** 0.5
    r2 = r2_score(y_te, pred)
    base = mean_absolute_error(y_te, [y_tr.mean()] * len(y_te))
    print(f"{t}: train={len(X_tr)} test={len(X_te)}  MAE={mae:.2f}  "
          f"RMSE={rmse:.2f}  R2={r2:.2f}  (mean-only baseline MAE={base:.2f})")