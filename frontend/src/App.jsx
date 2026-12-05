import { Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import Dashboard from './pages/Dashboard';
import BuildingDetail from './pages/BuildingDetail';
import SensorDetail from './pages/SensorDetail';
import AlertsPanel from './pages/AlertsPanel';
import PredictionsPanel from './pages/PredictionsPanel';
import DigitalTwin from './pages/DigitalTwin';
import NowStrip from './components/NowStrip';
import PlanView from './components/PlanView';
import SeriesChart from './components/SeriesChart';
import { useCampus } from './hooks/useCampus';
import { buildRooms, latestReadings, ts } from './lib/campus';

function Soon({ name }) {
  return (
    <div className="wrap" style={{ paddingBlock: 32 }}>
      <h1>{name}</h1>
      <p className="muted">Coming soon.</p>
    </div>
  );
}

function HomeTest() {
  const { sensors, readings, predictions, loading, error } = useCampus();
  const latest = latestReadings(readings);
  const rooms = buildRooms(sensors, latest);
  const updated = [...latest.values()].reduce((m, r) => Math.max(m, ts(r.timestamp)), 0) || null;

  return (
    <div className="wrap" style={{ paddingBlock: 32 }}>
      <h1>Home</h1>
      {loading && <p className="muted">Loading...</p>}
      {error && <p className="bad">{error}</p>}
      {!loading && !error && (
        <>
          <PlanView rooms={rooms} updated={updated} />
          <div style={{ marginTop: 32 }}>
            <NowStrip sensors={sensors} readings={readings} predictions={predictions} />
          </div>
        </>
      )}
    </div>
  );
}

function DashboardTest() {
  const { sensors, readings, predictions, loading } = useCampus();
  if (loading) return <div className="wrap" style={{ paddingBlock: 32 }}><p className="muted">Loading...</p></div>;
  const sensor = sensors.find((s) => s.sensorType === 'TEMPERATURE');
  const rs = readings.filter((r) => r.sensor?.id === sensor?.id);
  const ps = predictions.filter((p) => p.sensor?.id === sensor?.id);
  return (
    <div className="wrap" style={{ paddingBlock: 32 }}>
      <h1>Dashboard</h1>
      <SeriesChart type="TEMPERATURE" readings={rs} forecasts={ps} />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomeTest />} />
        <Route path="/dashboard" element={<DashboardTest />} />
        <Route path="/buildings" element={<Dashboard />} />
        <Route path="/buildings/:id" element={<BuildingDetail />} />
        <Route path="/sensors/:id" element={<SensorDetail />} />
        <Route path="/twin" element={<DigitalTwin />} />
        <Route path="/forecasts" element={<PredictionsPanel />} />
        <Route path="/alerts" element={<AlertsPanel />} />
      </Route>
    </Routes>
  );
}

export default App;