import { useParams, useNavigate } from 'react-router-dom';
import tanks, { computeDaysToEmpty } from '../data/tanks';
import SemiGauge from '../components/SemiGauge';
import SparklineChart from '../components/SparklineChart';
import WeatherPanel from '../components/WeatherPanel';
import AIForecastCard from '../components/AIForecastCard';
import StatusBadge from '../components/StatusBadge';

export default function TankDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const tank = tanks.find(t => t.id === id);

  if (!tank) {
    return (
      <div className="page-content">
        <div className="card" style={{ textAlign: 'center', padding: 40 }}>
          <h2>Tank not found</h2>
          <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => navigate('/fleet')}>
            ← Back to Fleet
          </button>
        </div>
      </div>
    );
  }

  const days = computeDaysToEmpty(tank);

  return (
    <div className="page-content">
      {/* Header */}
      <div className="tank-header">
        <div>
          <button
            className="btn btn-outline"
            style={{ marginBottom: 12, padding: '6px 14px', fontSize: '0.82rem' }}
            onClick={() => navigate('/fleet')}
          >
            ← Fleet Dashboard
          </button>
          <h1>{tank.name}</h1>
          <p>{tank.station} · <span style={{ fontFamily: 'monospace' }}>{tank.id}</span></p>
        </div>
        <StatusBadge status={tank.status} />
      </div>

      {/* Top row: Gauge + Sparkline */}
      <div className="detail-grid" style={{ marginBottom: 20 }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div className="card__header" style={{ width: '100%' }}>
            <span className="card__title">Current Fill Level</span>
          </div>
          <SemiGauge percent={tank.fillPercent} />
          <div style={{ marginTop: 12, display: 'flex', gap: 24, fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
            <span>Capacity: <b style={{ color: 'var(--color-text)' }}>{tank.maxCapacity.toLocaleString()} gal</b></span>
            <span>Daily Use: <b style={{ color: 'var(--color-text)' }}>{tank.dailyUsage} gal/day</b></span>
          </div>
        </div>

        <div className="card">
          <div className="card__header">
            <span className="card__title">30-Day Fill History</span>
          </div>
          <SparklineChart history={tank.history} />
        </div>
      </div>

      {/* Bottom row: Weather + Stats + AI */}
      <div className="detail-grid-3">
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="card__header">
            <span className="card__title">Weather at Station</span>
          </div>
          <WeatherPanel weather={tank.weather} />
        </div>

        <div className="card">
          <div className="card__header">
            <span className="card__title">Tank Stats</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              ['Fill %',         `${tank.fillPercent}%`],
              ['Max Capacity',   `${tank.maxCapacity.toLocaleString()} gal`],
              ['Daily Usage',    `${tank.dailyUsage} gal/day`],
              ['Lead Days',      `${tank.leadDays} days`],
              ['Data Richness',  tank.dataRich ? 'Data-Rich (buffer ×1.0)' : 'Data-Sparse (buffer ×1.3)'],
              ['Formula Est.',   `${days} days to empty`],
            ].map(([label, value]) => (
              <div key={label}>
                <div className="account-field__label">{label}</div>
                <div className="account-field__value">{value}</div>
              </div>
            ))}
          </div>
        </div>

        <AIForecastCard tank={tank} />
      </div>
    </div>
  );
}
