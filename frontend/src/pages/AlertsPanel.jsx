import { useState } from 'react';
import { useCampus } from '../hooks/useCampus';
import { ts } from '../lib/campus';

const LEVELS = ['ALL', 'HIGH', 'MEDIUM', 'LOW'];

function AlertsPanel() {
  const { alerts, loading, error } = useCampus({ sensors: false, readings: false, predictions: false, alerts: true });
  const [level, setLevel] = useState('ALL');

  if (loading) return <div className="wrap page"><p className="muted">Loading alerts.</p></div>;
  if (error) return <div className="wrap page"><p className="bad">Can't load alerts: {error}</p></div>;

  const sorted = [...alerts].sort((a, b) => ts(b.timestamp) - ts(a.timestamp));
  const shown = sorted.filter((a) => level === 'ALL' || a.severity === level).slice(0, 100);

  return (
    <div className="wrap page">
      <div className="page-head">
        <h1>Alerts</h1>
        <p className="muted">{alerts.length} raised so far</p>
      </div>

      <div className="chips" role="group" aria-label="Filter by severity">
        {LEVELS.map((l) => (
          <button key={l} type="button" aria-pressed={l === level} onClick={() => setLevel(l)}>
            {l === 'ALL' ? 'All' : l[0] + l.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="muted">No alerts to show. Every sensor is within its limit.</p>
      ) : (
        <ul className="list">
          {shown.map((a, i) => (
            <li key={a.id ?? i}>
              <span className={`sev ${a.severity}`}>{a.severity}</span>{a.message}
              <div className="item-meta">{a.sensor?.sensorId}, {new Date(a.timestamp).toLocaleString()}</div>
            </li>
          ))}
        </ul>
      )}
      {alerts.length > 100 && <p className="item-meta">Showing the latest 100.</p>}
    </div>
  );
}

export default AlertsPanel;