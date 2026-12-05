// The three kinds of sensor, in the order we always show them
export const TYPES = ['TEMPERATURE', 'OCCUPANCY', 'ENERGY'];

// Name, unit, alert limit and decimals for each kind
export const META = {
  TEMPERATURE: { label: 'Temperature', unit: '°C', threshold: 35, digits: 1 },
  OCCUPANCY: { label: 'Occupancy', unit: 'people', threshold: 50, digits: 0 },
  ENERGY: { label: 'Energy use', unit: 'kW', threshold: 4.5, digits: 2 },
};

// A timestamp string -> a number we can compare
export const ts = (x) => new Date(x).getTime();

// 29.9123 -> "29.9" (or "—" if there is no value)
export const fmt = (type, v) =>
  v === null || v === undefined ? '—' : Number(v).toFixed(META[type]?.digits ?? 1);

// 29.9123 -> "29.9 °C"
export const withUnit = (type, v) =>
  v === null || v === undefined ? '—' : `${fmt(type, v)} ${META[type]?.unit ?? ''}`.trim();

// Is this value above the alert limit?
export const isCritical = (type, v) =>
  v !== null && v !== undefined && META[type] !== undefined && v > META[type].threshold;

// A timestamp -> "03:08 PM"
export const clock = (x, seconds = false) =>
  new Date(x).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    ...(seconds ? { second: '2-digit' } : {}),
  });

// From a long list of readings, keep only the newest one for each sensor
export function latestReadings(readings) {
  const m = new Map();
  for (const r of readings || []) {
    const k = r.sensor?.id;
    const cur = m.get(k);
    if (!cur || ts(r.timestamp) > ts(cur.timestamp)) m.set(k, r);
  }
  return m;
}

// Same idea for predictions: keep the most recently made one per sensor
export function latestForecasts(predictions) {
  const m = new Map();
  for (const p of predictions || []) {
    const k = p.sensor?.id;
    const cur = m.get(k);
    const when = ts(p.createdAt || p.forDate);
    if (!cur || when > ts(cur.createdAt || cur.forDate)) m.set(k, p);
  }
  return m;
}

export function buildRooms(sensors, latest) {
  const rooms = {};
  for (const s of sensors || []) {
    const r = latest.get(s.id);
    const value = r ? r.value : null;
    (rooms[s.location] ||= []).push({
      id: s.id,
      type: s.sensorType,
      value,
      critical: isCritical(s.sensorType, value),
    });
  }
  return Object.entries(rooms)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, readings]) => ({
      name,
      readings: readings.sort((a, b) => TYPES.indexOf(a.type) - TYPES.indexOf(b.type)),
      critical: readings.some((x) => x.critical),
    }));
}