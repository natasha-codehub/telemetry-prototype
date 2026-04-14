import { useNavigate } from 'react-router-dom';

const ACCOUNT = {
  name: 'BNSF Railway Company',
  accountNumber: 'ACC-00294817',
  industry: 'Railroad Transportation',
  region: 'Southwest & Northern Plains',
  contact: 'Margaret T. Collins',
  contactEmail: 'mt.collins@bnsf.com',
  contractType: 'Enterprise — Fixed Volume',
  territory: 'TX / MT / MO / CA / WA / NE',
  lastDelivery: 'April 10, 2026',
  activeStations: 8,
  annualVolume: '2.4M gal / yr',
  accountManager: 'Derek Olson',
};

export default function AccountPage() {
  const navigate = useNavigate();

  return (
    <div className="page-content">
      {/* Hero */}
      <div className="account-hero">
        <div>
          <div style={{ fontSize: '0.8rem', color: '#a8c0e0', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '1px' }}>
            Account Record
          </div>
          <div className="account-hero__name">{ACCOUNT.name}</div>
          <div className="account-hero__sub">
            {ACCOUNT.accountNumber} · {ACCOUNT.industry}
          </div>
        </div>
        <button
          className="btn btn-primary"
          style={{ fontSize: '1rem', padding: '12px 28px', whiteSpace: 'nowrap' }}
          onClick={() => navigate('/fleet')}
        >
          📡 Telemetry Dashboard →
        </button>
      </div>

      {/* Details */}
      <div className="card">
        <div className="card__header">
          <span className="card__title">Account Details</span>
        </div>
        <div className="account-fields">
          {[
            ['Primary Contact',     ACCOUNT.contact],
            ['Contact Email',       ACCOUNT.contactEmail],
            ['Contract Type',       ACCOUNT.contractType],
            ['Territory',           ACCOUNT.territory],
            ['Region',              ACCOUNT.region],
            ['Account Manager',     ACCOUNT.accountManager],
            ['Last Delivery Date',  ACCOUNT.lastDelivery],
            ['Active Stations',     ACCOUNT.activeStations],
            ['Annual Volume',       ACCOUNT.annualVolume],
          ].map(([label, value]) => (
            <div key={label}>
              <div className="account-field__label">{label}</div>
              <div className="account-field__value">{value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Activity */}
      <div className="card">
        <div className="card__header">
          <span className="card__title">Recent Activity</span>
        </div>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            { date: 'Apr 10, 2026', event: 'Delivery completed — Cleburne Yard (3,800 gal)' },
            { date: 'Apr 07, 2026', event: 'AI Forecast alert — Alliance Yard below 10% fill' },
            { date: 'Apr 03, 2026', event: 'Contract renewed — Enterprise Fixed Volume, 12-month term' },
            { date: 'Mar 28, 2026', event: 'Delivery completed — Havre Sub North (9,200 gal)' },
          ].map((item, i) => (
            <li key={i} style={{ display: 'flex', gap: 16, borderBottom: '1px solid var(--color-border)', paddingBottom: 12 }}>
              <span style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem', whiteSpace: 'nowrap', minWidth: 90 }}>{item.date}</span>
              <span style={{ fontSize: '0.9rem' }}>{item.event}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
