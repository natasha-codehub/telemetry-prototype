// SVG-based semicircular gauge (0–180°)
export default function SemiGauge({ percent, size = 220 }) {
  const r = (size - 20) / 2;
  const cx = size / 2;
  const cy = size / 2;

  // Arc helpers (clockwise from left to right along top)
  function polarToXY(angleDeg, radius) {
    const rad = ((angleDeg - 180) * Math.PI) / 180;
    return {
      x: cx + radius * Math.cos(rad),
      y: cy + radius * Math.sin(rad),
    };
  }

  const startAngle = 0;   // left
  const endAngle = 180;   // right
  const fillAngle = (percent / 100) * 180;

  const trackStart = polarToXY(startAngle, r);
  const trackEnd = polarToXY(endAngle, r);
  const fillEnd = polarToXY(fillAngle, r);

  const trackPath = [
    `M ${trackStart.x} ${trackStart.y}`,
    `A ${r} ${r} 0 0 1 ${trackEnd.x} ${trackEnd.y}`,
  ].join(' ');

  const fillPath = [
    `M ${trackStart.x} ${trackStart.y}`,
    `A ${r} ${r} 0 ${fillAngle > 90 ? 1 : 0} 1 ${fillEnd.x} ${fillEnd.y}`,
  ].join(' ');

  const color =
    percent >= 60 ? 'var(--color-success)' :
    percent >= 30 ? 'var(--color-warning)' :
    'var(--color-critical)';

  return (
    <div className="semi-gauge-wrap">
      <svg width={size} height={size / 2 + 20} viewBox={`0 0 ${size} ${size / 2 + 20}`}>
        {/* Track */}
        <path d={trackPath} fill="none" stroke="#e4e7ea" strokeWidth="18" strokeLinecap="round" />
        {/* Fill */}
        <path d={fillPath} fill="none" stroke={color} strokeWidth="18" strokeLinecap="round" />
        {/* Tick labels */}
        <text x={8} y={cy + 16} fontSize="11" fill="var(--color-text-muted)">0%</text>
        <text x={size - 30} y={cy + 16} fontSize="11" fill="var(--color-text-muted)">100%</text>
      </svg>
      <div className="semi-gauge-label" style={{ color }}>{percent}%</div>
      <div className="semi-gauge-sub">Current Fill Level</div>
    </div>
  );
}
