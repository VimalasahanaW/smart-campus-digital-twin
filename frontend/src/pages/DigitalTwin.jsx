import { useCampus } from '../hooks/useCampus';
import PlanView from '../components/PlanView';
import { buildRooms, latestReadings, ts } from '../lib/campus';

function DigitalTwin() {
  const { sensors, readings, loading, error } = useCampus({ predictions: false });

  if (loading) return <div className="wrap page"><p className="muted">Loading the floor plan. The free server can take up to 90 seconds to wake up.</p></div>;
  if (error) return <div className="wrap page"><p className="bad">Can't load the floor plan: {error}</p></div>;

  const latest = latestReadings(readings);
  const rooms = buildRooms(sensors, latest);
  const updated = [...latest.values()].reduce((m, r) => Math.max(m, ts(r.timestamp)), 0) || null;

  return (
    <div className="wrap page">
      <div className="page-head">
        <div>
          <h1>Floor plan</h1>
          <p className="muted">Each room shows its latest readings.</p>
        </div>
        <span className="live"><i className="pulse" aria-hidden="true" />Updating every 20 seconds</span>
      </div>

      <div style={{ maxWidth: 860 }}>
        <PlanView rooms={rooms} updated={updated} />
        <dl className="spec" style={{ marginTop: 24 }}>
          <dt>Green room</dt><dd>Every reading is within its limit.</dd>
          <dt>Red room</dt><dd>At least one reading is above its limit: 35 °C, 50 people or 4.5 kW.</dd>
          <dt>Dashed room</dt><dd>No sensors installed yet. New rooms appear here as soon as a sensor is added.</dd>
        </dl>
      </div>
    </div>
  );
}

export default DigitalTwin;