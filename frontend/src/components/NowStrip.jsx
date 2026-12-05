import { Link } from 'react-router-dom';
import { TYPES, META, fmt, isCritical, latestReadings, latestForecasts, clock } from '../lib/campus';

function NowStrip({ sensors, readings, predictions }) {
  const latest = latestReadings(readings);
  const forecasts = latestForecasts(predictions);

  return (
    <div className="now">
      {TYPES.map((type) => {
        const sensor = sensors.find((s) => s.sensorType === type);
        const r = sensor && latest.get(sensor.id);
        const f = sensor && forecasts.get(sensor.id);
        const critical = r && isCritical(type, r.value);

        return (
          <div key={type} className="now-cell">
            <div className="now-label">
              {sensor ? <Link to={`/sensors/${sensor.id}`}>{META[type].label}</Link> : META[type].label}
            </div>
            <div className={`now-value ${critical ? 'bad' : ''}`}>
              {r ? fmt(type, r.value) : '—'}
              <small>{META[type].unit}</small>
            </div>
            <div className="now-sub">
              {f
                ? `Forecast ${fmt(type, f.predictedValue)} ${META[type].unit} at ${clock(f.forDate)}`
                : 'No forecast yet'}
            </div>
            <div className="now-sub">Limit {META[type].threshold} {META[type].unit}</div>
          </div>
        );
      })}
    </div>
  );
}

export default NowStrip;