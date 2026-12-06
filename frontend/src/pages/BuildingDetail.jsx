import { useParams, Link } from 'react-router-dom';
import { useCampus } from '../hooks/useCampus';
import { META, withUnit, latestReadings, isCritical } from '../lib/campus';

function BuildingDetail() {
  const { id } = useParams();
  const { sensors, readings, loading, error } = useCampus({ predictions: false });

  if (loading) return <div className="wrap page"><p className="muted">Loading sensors.</p></div>;
  if (error) return <div className="wrap page"><p className="bad">Can't load sensors: {error}</p></div>;

  const mine = sensors.filter((s) => String(s.building?.id) === id);
  const latest = latestReadings(readings);
  const name = mine[0]?.building?.name || 'Building';

  return (
    <div className="wrap page">
      <Link to="/buildings" className="back">Back to buildings</Link>
      <div className="page-head">
        <h1>{name}</h1>
        <p className="muted">{mine.length} sensors</p>
      </div>
      {mine.length === 0 && <p className="muted">This building has no sensors yet.</p>}
      <div className="rows">
        {mine.map((s) => {
          const r = latest.get(s.id);
          return (
            <div className="row" key={s.id}>
              <h3>{META[s.sensorType]?.label || s.sensorType}</h3>
              <p className="muted">
                {s.sensorId}, room {s.location}, {s.status.toLowerCase()}. Latest:{' '}
                <b className={r && isCritical(s.sensorType, r.value) ? 'bad' : ''}>
                  {r ? withUnit(s.sensorType, r.value) : 'no reading yet'}
                </b>
              </p>
              <Link to={`/sensors/${s.id}`}>Open sensor</Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default BuildingDetail;