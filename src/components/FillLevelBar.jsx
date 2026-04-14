export default function FillLevelBar({ percent }) {
  const color =
    percent >= 60 ? 'var(--color-success)' :
    percent >= 30 ? 'var(--color-warning)' :
    'var(--color-critical)';

  return (
    <div className="fill-bar-wrap">
      <div className="fill-bar-track">
        <div
          className="fill-bar-fill"
          style={{ width: `${percent}%`, background: color }}
        />
      </div>
      <span className="fill-bar-label" style={{ color }}>{percent}%</span>
    </div>
  );
}
