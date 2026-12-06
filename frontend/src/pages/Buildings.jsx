import { Link } from 'react-router-dom';
import { usePolling } from '../hooks/usePolling';
import { getBuildings } from '../api/buildings';

function Buildings() {
  const { data, loading, error } = usePolling(getBuildings, 30000);

  if (loading) return <div className="wrap page"><p className="muted">Loading buildings. The free server can take up to 90 seconds to wake up.</p></div>;
  if (error) return <div className="wrap page"><p className="bad">Can't load buildings: {error}</p></div>;

  const buildings = data || [];
  return (
    <div className="wrap page">
      <div className="page-head"><h1>Buildings</h1><p className="muted">{buildings.length} on the campus</p></div>
      <div className="rows">
        {buildings.map((b) => (
          <div className="row" key={b.id}>
            <h3>{b.name}</h3>
            <p className="muted">{b.buildingType} building, {b.location}</p>
            <Link to={`/buildings/${b.id}`}>View sensors</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Buildings;