import { Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import Home from './pages/Home';
import Overview from './pages/Overview';
import Buildings from './pages/Buildings';
import BuildingDetail from './pages/BuildingDetail';
import SensorDetail from './pages/SensorDetail';
import AlertsPanel from './pages/AlertsPanel';
import PredictionsPanel from './pages/PredictionsPanel';
import DigitalTwin from './pages/DigitalTwin';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Overview />} />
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