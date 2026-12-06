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

      <section className="wrap section">
        <h2>What staff can do with it</h2>
        <p className="lead">Three jobs, each on its own page.</p>
        <div className="rows">
          <div className="row">
            <h3>Watch rooms</h3>
            <p className="muted">Check temperature, occupancy and energy use for every room that has sensors. The numbers refresh every 20 seconds.</p>
            <Link to="/twin">Open the floor plan</Link>
          </div>
          <div className="row">
            <h3>Plan ahead</h3>
            <p className="muted">Read the forecast for the next hour before a class fills up or a room heats up. Forecasts are refreshed every 15 minutes.</p>
            <Link to="/forecasts">See forecasts</Link>
          </div>
          <div className="row">
            <h3>Get warned</h3>
            <p className="muted">An alert is raised automatically above 35 °C, above 50 people or above 4.5 kW, so nobody has to watch the numbers all day.</p>
            <Link to="/alerts">View alerts</Link>
          </div>
        </div>
      </section>

      <section className="wrap section" id="how">
        <h2>How a reading travels</h2>
        <p className="lead">Every reading takes the same five steps, from a sensor to this page.</p>
        <ol className="flow">
          <li><span className="n">1</span><h3>Sensors</h3><p>A simulator today. An ESP32 later, using the same API.</p></li>
          <li><span className="n">2</span><h3>REST API</h3><p>Spring Boot receives each reading and checks it against the limits.</p></li>
          <li><span className="n">3</span><h3>Database</h3><p>MySQL on Aiven stores readings, forecasts and alerts.</p></li>
          <li><span className="n">4</span><h3>Forecasts</h3><p>Python regression models predict the next hour.</p></li>
          <li><span className="n">5</span><h3>Dashboard</h3><p>This React site reads everything from the API.</p></li>
        </ol>
      </section>

      <div style={{ height: 64 }} />
    </>
  );
}

export default Home;