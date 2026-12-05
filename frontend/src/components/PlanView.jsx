import { META, fmt, clock } from '../lib/campus';

const W = 184;
const H = 140;
const SLOTS = [
  { x: 36, y: 36 }, { x: 228, y: 36 }, { x: 420, y: 36 },
  { x: 36, y: 244 }, { x: 228, y: 244 }, { x: 420, y: 244 },
];

function PlanView({ rooms = [], building = 'Main Block', city = 'Chennai', updated }) {
  return (
    <figure className="plan">
      <svg viewBox="0 0 640 424" role="img" aria-label={`Floor plan of ${building}`}>
        <rect x="12" y="12" width="616" height="400" className="plan-wall" />
        <rect x="24" y="190" width="592" height="44" className="plan-corridor" />
        <text x="320" y="217" textAnchor="middle" className="plan-note">Corridor</text>

        {SLOTS.map((s, i) => {
          const room = rooms[i];
          if (!room) {
            return (
              <g key={i}>
                <rect x={s.x} y={s.y} width={W} height={H} className="plan-room empty" />
                <text x={s.x + W / 2} y={s.y + H / 2 + 4} textAnchor="middle" className="plan-note">
                  No sensors yet
                </text>
              </g>
            );
          }
          return (
            <g key={i}>
              <rect x={s.x} y={s.y} width={W} height={H} className={`plan-room ${room.critical ? 'bad' : 'ok'}`} />
              <text x={s.x + 14} y={s.y + 30} className="plan-room-name">Room {room.name}</text>
              {room.readings.map((r, j) => (
                <g key={r.id}>
                  <text x={s.x + 14} y={s.y + 66 + j * 26} className="plan-label">{META[r.type].label}</text>
                  <text x={s.x + W - 14} y={s.y + 66 + j * 26} textAnchor="end" className={`plan-val ${r.critical ? 'bad' : ''}`}>
                    {fmt(r.type, r.value)} {META[r.type].unit}
                  </text>
                </g>
              ))}
            </g>
          );
        })}
      </svg>

      <figcaption className="titleblock">
        <div><span>Building</span><b>{building}, {city}</b></div>
        <div><span>Sheet</span><b>Live floor plan</b></div>
        <div><span>Last reading</span><b>{updated ? clock(updated, true) : 'Waiting for data'}</b></div>
      </figcaption>
    </figure>
  );
}

export default PlanView;