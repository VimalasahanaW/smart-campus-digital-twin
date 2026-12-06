import { useCampus } from '../hooks/useCampus';
import NowStrip from '../components/NowStrip';
import { META, withUnit, ts } from '../lib/campus';

function PredictionsPanel() {
  const { sensors, readings, predictions, loading, error } = useCampus();

  if (loading) return <div className="wrap page"><p className="muted">Loading forecasts.</p></div>;
  if (error) return <div className="wrap page"><p className="bad">Can't load forecasts: {error}</p></div>;

  const rows = [...predictions]
    .sort((a, b) => ts(b.createdAt || b.forDate) - ts(a.createdAt || a.forDate))
    .slice(0, 60);

  return (
    <div className="wrap page">
      <div className="page-head">
        <h1>Forecasts</h1>
        <p className="muted">Refreshed every 15 minutes</p>
      </div>

      <NowStrip sensors={sensors} readings={readings} predictions={predictions} />

      <h2 style={{ margin: '32px 0 12px' }}>Recent forecasts</h2>
      {rows.length === 0 ? (
        <p className="muted">No forecasts yet. Run the prediction script and they appear here.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Measurement</th><th>Sensor</th><th>Forecast</th><th>For</th><th>Made at</th></tr>
            </thead>
            <tbody>
              {rows.map((p, i) => {
                const type = p.sensor?.sensorType;
                return (
                  <tr key={p.id ?? i}>
                    <td>{META[type]?.label || p.predictionType}</td>
                    <td>{p.sensor?.sensorId}</td>
                    <td>{withUnit(type, p.predictedValue)}</td>
                    <td>{new Date(p.forDate).toLocaleString()}</td>
                    <td>{p.createdAt ? new Date(p.createdAt).toLocaleString() : '—'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      {predictions.length > 60 && <p className="item-meta" style={{ marginTop: 8 }}>Showing the latest 60.</p>}
    </div>
  );
}

export default PredictionsPanel;