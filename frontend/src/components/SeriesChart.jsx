import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { META, ts, clock, fmt } from '../lib/campus';

const INK = '#16231F';
const BRASS = '#9A6A12';
const GRID = '#C4CCC2';
const RED = '#B3321F';

function SeriesChart({ type, readings, forecasts, height = 320 }) {
  const meta = META[type];

    // Measured values: last 3 hours, oldest first
  const all = [...readings].sort((a, b) => ts(a.timestamp) - ts(b.timestamp));
  const newest = all.length ? ts(all[all.length - 1].timestamp) : 0;
  const recent = all.filter((r) => ts(r.timestamp) >= newest - 3 * 60 * 60 * 1000);
  const points = recent.map((r) => ({ t: ts(r.timestamp), actual: r.value }));
  const first = points.length ? points[0].t : 0;

  // Forecasts only inside the same window, up to one hour after the newest reading
  const last = newest + 75 * 60 * 1000;
  const fpoints = forecasts
    .filter((p) => ts(p.forDate) >= first && ts(p.forDate) <= last)
    .sort((a, b) => ts(a.forDate) - ts(b.forDate))
    .map((p) => ({ t: ts(p.forDate), forecast: p.predictedValue }));

  const data = [...points, ...fpoints].sort((a, b) => a.t - b.t);

  if (points.length === 0) {
    return <p className="muted">No readings yet. Start the simulator and this chart fills in.</p>;
  }

  return (
    <div>
      <div className="legend">
        <span><i style={{ background: INK }} />Measured</span>
        <span><i style={{ background: BRASS }} />Forecast</span>
        <span><i style={{ background: RED }} />Limit {meta.threshold} {meta.unit}</span>
      </div>
      <div style={{ width: '100%', height }}>
        <ResponsiveContainer>
          <LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
            <CartesianGrid stroke={GRID} strokeDasharray="2 4" />
            <XAxis
              dataKey="t"
              type="number"
              scale="time"
              domain={['dataMin', 'dataMax']}
              tickFormatter={(t) => clock(t)}
              stroke={INK}
              tick={{ fontSize: 12 }}
            />
            <YAxis domain={[(min) => Math.floor(min - 1), (max) => Math.ceil(max + 1)]} stroke={INK} tick={{ fontSize: 12 }} width={44} />
            <Tooltip
              labelFormatter={(t) => clock(t, true)}
              formatter={(v, name) => [`${fmt(type, v)} ${meta.unit}`, name === 'actual' ? 'Measured' : 'Forecast']}
              contentStyle={{ background: '#F6F7F2', border: `1px solid ${GRID}`, borderRadius: 2 }}
            />
            <ReferenceLine y={meta.threshold} stroke={RED} strokeDasharray="6 4" ifOverflow="hidden" />
            <Line type="monotone" dataKey="actual" stroke={INK} strokeWidth={2} dot={false} connectNulls isAnimationActive={false} />
            <Line type="monotone" dataKey="forecast" stroke={BRASS} strokeWidth={2} strokeDasharray="5 4" dot={{ r: 3, fill: BRASS }} connectNulls isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default SeriesChart;