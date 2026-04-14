import { Link, useLocation } from 'react-router-dom';

export default function TopNav() {
  const { pathname } = useLocation();

  const crumbs = [];
  if (pathname.startsWith('/fleet')) {
    crumbs.push({ label: 'BNSF Railway', to: '/' });
    crumbs.push({ label: 'Fleet Dashboard', to: null });
  } else if (pathname.startsWith('/tank/')) {
    crumbs.push({ label: 'BNSF Railway', to: '/' });
    crumbs.push({ label: 'Fleet Dashboard', to: '/fleet' });
    crumbs.push({ label: 'Tank Detail', to: null });
  }

  return (
    <nav className="top-nav">
      <Link to="/" className="top-nav__logo">
        ⛽ Gas<span>Company</span>
      </Link>
      {crumbs.length > 0 && (
        <div className="top-nav__breadcrumb">
          {crumbs.map((c, i) => (
            <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              {i > 0 && <span>›</span>}
              {c.to ? <Link to={c.to}>{c.label}</Link> : <span style={{ color: '#fff' }}>{c.label}</span>}
            </span>
          ))}
        </div>
      )}
    </nav>
  );
}
