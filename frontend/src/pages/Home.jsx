import { Link } from 'react-router-dom';
import { useCampus } from '../hooks/useCampus';
import PlanView from '../components/PlanView';
import NowStrip from '../components/NowStrip';
import { buildRooms, latestReadings, ts } from '../lib/campus';

function Home() {
  const { sensors, readings, predictions, loading, error } = useCampus();
  const latest = latestReadings(readings);
  const rooms = buildRooms(sensors, latest);
  const updated = [...latest.values()].reduce((m, r) => Math.max(m, ts(r.timestamp)), 0) || null;

  return (
    <>
      <section className="wrap hero">
        <div>
          <h1>See the campus as it is now, and as it will be in an hour.</h1>
          <p className="lead">
            Campus Twin keeps a live virtual copy of a college building. It tracks temperature,
            occupancy and energy use, forecasts the next hour, and raises an alert when a room
            goes over its limit.
          </p>
          <div className="actions">
            <Link className="btn primary" to="/dashboard">Open the dashboard</Link>
            <a className="btn" href="#how">See how it works</a>
          </div>
          {loading && (
            <p className="hero-note">
              <strong>Loading live data.</strong> The free server sleeps when idle, so the first
              visit can take up to 90 seconds.
            </p>
          )}
          {error && (
            <p className="hero-note bad">
              Can't reach the server. Check that it is running, then reload the page.
            </p>
          )}
        </div>
        <PlanView rooms={rooms} updated={updated} />
      </section>

      <div className="wrap">
        <NowStrip sensors={sensors} readings={readings} predictions={predictions} />
      </div>
    </>
  );
}

export default Home;