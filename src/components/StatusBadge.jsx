const CONFIG = {
  ok:       { label: 'OK',       cls: 'badge-ok',       dot: '●' },
  warning:  { label: 'Warning',  cls: 'badge-warning',  dot: '●' },
  critical: { label: 'Critical', cls: 'badge-critical', dot: '●' },
};

export default function StatusBadge({ status }) {
  const { label, cls, dot } = CONFIG[status] || CONFIG.ok;
  return (
    <span className={`badge ${cls}`}>
      {dot} {label}
    </span>
  );
}
