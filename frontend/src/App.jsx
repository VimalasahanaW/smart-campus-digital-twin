import { useCampus } from './hooks/useCampus';
import { Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import Dashboard from './pages/Dashboard';
import BuildingDetail from './pages/BuildingDetail';
import SensorDetail from './pages/SensorDetail';
import AlertsPanel from './pages/AlertsPanel';
import PredictionsPanel from './pages/PredictionsPanel';
import DigitalTwin from './pages/DigitalTwin';
import NowStrip from './components/NowStrip';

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
  return (
    <div className="wrap" style={{ paddingBlock: 32 }}>
      <h1>Home</h1>
      <p className="muted">
        {loading ? <p className="muted">Loading...</p> : error ? <p className="bad">{error}</p> : <NowStrip sensors={sensors} readings={readings} predictions={predictions} />}
      </p>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomeTest />} />
        <Route path="/dashboard" element={<Soon name="Dashboard" />} />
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