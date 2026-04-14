import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import tanks, { computeDaysToEmpty, getStatusColor } from '../data/tanks';
import FillLevelBar from '../components/FillLevelBar';
import StatusBadge from '../components/StatusBadge';

const STATUS_COLORS = { ok: '#2e7d32', warning: '#f57c00', critical: '#c62828' };

export default function FleetPage() {
  const [view, setView] = useState('map');
  const navigate = useNavigate();

  return (
    <div className="page-content">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: '1.4rem', marginBottom: 4 }}>Fleet Dashboard</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.88rem' }}>
            {tanks.length} stations · BNSF Railway Account
          </p>
        </div>
        <div className="toggle-bar">
          <button className={`btn ${view === 'map' ? 'active' : ''}`} onClick={() => setView('map')}>
            🗺 Map View
          </button>
          <button className={`btn ${view === 'table' ? 'active' : ''}`} onClick={() => setView('table')}>
            📋 Table View
          </button>
        </div>
      </div>

      {view === 'map' ? (
        <MapView tanks={tanks} navigate={navigate} />
      ) : (
        <TableView tanks={tanks} navigate={navigate} />
      )}
    </div>
  );
}

function MapView({ tanks, navigate }) {
  return (
    <div className="map-container">
      <MapContainer
        center={[32.72, -97.32]}
        zoom={5}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {tanks.map(tank => {
          const days = computeDaysToEmpty(tank);
          const color = STATUS_COLORS[tank.status];
          return (
            <CircleMarker
              key={tank.id}
              center={[tank.lat, tank.lng]}
              radius={14}
              pathOptions={{
                fillColor: color,
                color: '#fff',
                weight: 2,
                fillOpacity: 0.9,
              }}
              eventHandlers={{ click: () => navigate(`/tank/${tank.id}`) }}
            >
              <Popup>
                <div style={{ minWidth: 160 }}>
                  <strong>{tank.name}</strong><br />
                  <span style={{ color: '#54698d', fontSize: '0.8rem' }}>{tank.station}</span><br />
                  <span>Fill: <b>{tank.fillPercent}%</b></span><br />
                  <span>Est. {days} days to empty</span><br />
                  <button
                    style={{ marginTop: 6, cursor: 'pointer', color: '#0070d2', background: 'none', border: 'none', padding: 0, fontSize: '0.85rem', fontWeight: 600 }}
                    onClick={() => navigate(`/tank/${tank.id}`)}
                  >
                    View Details →
                  </button>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
    </div>
  );
}

function TableView({ tanks, navigate }) {
  return (
    <div className="card" style={{ padding: 0, overflow: 'auto' }}>
      <table className="fleet-table">
        <thead>
          <tr>
            <th>BusinessCentral #</th>
            <th>Station Name</th>
            <th>Fill Level</th>
            <th>Status</th>
            <th>AI Forecast — Days to Empty</th>
          </tr>
        </thead>
        <tbody>
          {tanks.map(tank => {
            const days = computeDaysToEmpty(tank);
            const daysCls =
              tank.status === 'critical' ? 'days-crit' :
              tank.status === 'warning'  ? 'days-warn' :
              'days-ok';
            return (
              <tr key={tank.id} onClick={() => navigate(`/tank/${tank.id}`)}>
                <td style={{ fontFamily: 'monospace', fontSize: '0.88rem', fontWeight: 600 }}>{tank.id}</td>
                <td>
                  <div style={{ fontWeight: 600 }}>{tank.name}</div>
                  <div style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>{tank.station}</div>
                </td>
                <td><FillLevelBar percent={tank.fillPercent} /></td>
                <td><StatusBadge status={tank.status} /></td>
                <td>
                  <span className={`days-to-empty ${daysCls}`}>{days} days</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
