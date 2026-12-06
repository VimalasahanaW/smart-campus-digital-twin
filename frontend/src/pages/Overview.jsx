import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCampus } from '../hooks/useCampus';
import NowStrip from '../components/NowStrip';
import SeriesChart from '../components/SeriesChart';
import { TYPES, META, ts } from '../lib/campus';

function Overview() {
  const { sensors, readings, predictions, alerts, loading, error } = useCampus({ alerts: true });
  const [type, setType] = useState('TEMPERATURE');

  if (loading) return <div className="wrap page"><p className="muted">Loading the dashboard. The free server can take up to 90 seconds to wake up.</p></div>;
  if (error) return <div className="wrap page"><p className="bad">Can't load data: {error}</p></div>;

  const sensor = sensors.find((s) => s.sensorType === type);
  const rs = sensor ? readings.filter((r) => r.sensor?.id === sensor.id) : [];
  const ps = sensor ? predictions.filter((p) => p.sensor?.id === sensor.id) : [];
  const recent = [...alerts].sort((a, b) => ts(b.timestamp) - ts(a.timestamp)).slice(0, 6);

  return (
    <div className="wrap page">
      <div className="page-head">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">Main Block, Chennai</p>
        </div>
        <span className="live"><i className="pulse" aria-hidden="true" />Updating every 20 seconds</span>
      </div>

      <NowStrip sensors={sensors} readings={readings} predictions={predictions} />

      <div className="grid-2" style={{ marginTop: 32 }}>
        <section className="panel" aria-label="Readings and forecast">
          <h2>Readings and forecast</h2>
          <div className="tabs" role="group" aria-label="Choose a measurement">
            {TYPES.map((t) => (
              <button key={t} type="button" aria-pressed={t === type} onClick={() => setType(t)}>
                {META[t].label}
              </button>
            ))}
          </div>
          <SeriesChart type={type} readings={rs} forecasts={ps} />
          {sensor && (
            <p className="muted" style={{ marginTop: 10, fontSize: '0.85rem' }}>
              <Link to={`/sensors/${sensor.id}`}>Open the {META[type].label.toLowerCase()} sensor</Link>
            </p>
          )}
        </section>

        <section className="panel" aria-label="Recent alerts">
          <h2>Recent alerts</h2>
          {recent.length === 0 ? (
            <p className="muted">No alerts. Every sensor is within its limit.</p>
          ) : (
            <ul className="list">
              {recent.map((a, i) => (
                <li key={a.id ?? i}>
                  <span className={`sev ${a.severity}`}>{a.severity}</span>{a.message}
                  <div className="item-meta">{a.sensor?.sensorId}, {new Date(a.timestamp).toLocaleString()}</div>
                </li>
              ))}
            </ul>
          )}
          <p style={{ marginTop: 12 }}><Link to="/alerts">All alerts</Link></p>
        </section>
      </div>
    </div>
  );
}

export default Overview;