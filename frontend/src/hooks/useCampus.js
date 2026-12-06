import { usePolling } from './usePolling';
import { getSensors } from '../api/sensors';
import { getSensorReadings } from '../api/readings';
import { getPredictions } from '../api/predictions';
import { getAlerts } from '../api/alerts';

// A fetch that does nothing, used for data a page doesn't need
const none = () => Promise.resolve([]);

export function useCampus(
  { sensors = true, readings = true, predictions = true, alerts = false } = {},
  intervalMs = 20000,
) {
  const s = usePolling(sensors ? getSensors : none, intervalMs);
  const r = usePolling(readings ? getSensorReadings : none, intervalMs);
  const p = usePolling(predictions ? getPredictions : none, intervalMs);
  const a = usePolling(alerts ? getAlerts : none, intervalMs);

  return {
    sensors: s.data || [],
    readings: r.data || [],
    predictions: p.data || [],
    alerts: a.data || [],
    loading: s.loading || r.loading || p.loading || a.loading,
    error: s.error || r.error || p.error || a.error,
  };
}