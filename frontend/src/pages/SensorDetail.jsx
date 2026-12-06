import { useParams, Link } from 'react-router-dom';
import { useCampus } from '../hooks/useCampus';
import SeriesChart from '../components/SeriesChart';
import { META, withUnit, latestForecasts, ts, clock } from '../lib/campus';

function SensorDetail() {
  const { id } = useParams();
  const { sensors, readings, predictions, loading, error } = useCampus();

  if (loading) return <div className="wrap page"><p className="muted">Loading readings. The free server can take up to 90 seconds to wake up.</p></div>;
  if (error) return <div className="wrap page"><p className="bad">Can't load readings: {error}</p></div>;

  const sensor = sensors.find((s) => String(s.id) === id);
  if (!sensor) {
    return <div className="wrap page"><p className="muted">Sensor not found. <Link to="/buildings">Back to buildings</Link></p></div>;
  }

  const type = sensor.sensorType;
  const rs = readings
    .filter((r) => r.sensor?.id === sensor.id)
    .sort((a, b) => ts(a.timestamp) - ts(b.timestamp));
  const ps = predictions.filter((p) => p.sensor?.id === sensor.id);

  const latest = rs[rs.length - 1];
  const forecast = latestForecasts(ps).get(sensor.id);

  // Statistics over the last 3 hours, the same window the chart shows
  const since = latest ? ts(latest.timestamp) - 3 * 60 * 60 * 1000 : 0;
  const values = rs.filter((r) => ts(r.timestamp) >= since).map((r) => r.value);
  const avg = values.length ? values.reduce((a, b) => a + b, 0) / values.length : null;

  return (
    <div className="wrap page">
      <Link to={`/buildings/${sensor.building?.id}`} className="back">Back to {sensor.building?.name}</Link>
      <div className="page-head">
        <div>
          <h1>{META[type].label}</h1>
          <p className="muted">{sensor.sensorId}, room {sensor.location}</p>
        </div>
        <span className="live"><i className="pulse" aria-hidden="true" />Updating every 20 seconds</span>
      </div>

      <div className="stats">
        <div><span>Now{latest ? ` (${clock(latest.timestamp)})` : ''}</span><b>{latest ? withUnit(type, latest.value) : '—'}</b></div>
        <div><span>Next-hour forecast</span><b>{forecast ? withUnit(type, forecast.predictedValue) : '—'}</b></div>
        <div><span>Average, last 3 hours</span><b>{avg === null ? '—' : withUnit(type, avg)}</b></div>
        <div><span>Highest, last 3 hours</span><b>{values.length ? withUnit(type, Math.max(...values)) : '—'}</b></div>
      </div>

      <section className="panel">
        <SeriesChart type={type} readings={rs} forecasts={ps} height={360} />
      </section>
    </div>
  );
}

export default SensorDetail;