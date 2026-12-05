import { Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import Home from './pages/Home';
import Buildings from './pages/Buildings';
import BuildingDetail from './pages/BuildingDetail';
import SensorDetail from './pages/SensorDetail';
import AlertsPanel from './pages/AlertsPanel';
import PredictionsPanel from './pages/PredictionsPanel';
import DigitalTwin from './pages/DigitalTwin';
import SeriesChart from './components/SeriesChart';
import { useCampus } from './hooks/useCampus';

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
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<DashboardTest />} />
        <Route path="/buildings" element={<Buildings />} />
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