import React, { useState } from 'react';
import { ReProperty, ReTemplateConfig } from './reTypes';

interface Props {
  cfg: ReTemplateConfig;
  properties: ReProperty[];
  onSelectProperty: (id: string) => void;
  onBookVisit: (prop: ReProperty) => void;
  onToast: (msg: string) => void;
}

export const ReUniqueFeatures: React.FC<Props> = ({ cfg, properties, onSelectProperty, onBookVisit, onToast }) => {
  const { kind, title, subtitle } = cfg.uniqueFeature;
  const p0 = properties[0];

  const [tourRoom, setTourRoom] = useState<'Exterior Dusk' | 'Double-Height Living' | 'Chef Kitchen' | 'Floor Plan'>('Exterior Dusk');
  const [maxCommute, setMaxCommute] = useState(35);
  const [monthlyIncome, setMonthlyIncome] = useState(150000);
  const [selectedPlot, setSelectedPlot] = useState('P-101');

  const cardStyle: React.CSSProperties = {
    background: cfg.theme.surface,
    border: `1px solid ${cfg.theme.border}`,
    borderRadius: cfg.theme.radius,
    padding: 20,
    display: 'grid',
    gap: 14,
  };

  const head = (
    <div>
      <span style={{ fontSize: 12, fontWeight: 800, color: cfg.theme.primary, textTransform: 'uppercase' }}>
        Signature Tool · {cfg.uniqueFeature.navLabel}
      </span>
      <h1 style={{ margin: '4px 0', fontFamily: cfg.theme.headingFont }}>{title}</h1>
      <p style={{ margin: 0, color: cfg.theme.muted }}>{subtitle}</p>
    </div>
  );

  // 1. Luxury Villas (Black/Gold): Virtual Tour + Floor Plans
  if (kind === 're-villa-tour') {
    const roomImg =
      tourRoom === 'Exterior Dusk'
        ? '/images/re5/villa-ext.jpg'
        : tourRoom === 'Double-Height Living'
        ? '/images/re5/villa-living.jpg'
        : tourRoom === 'Chef Kitchen'
        ? '/images/open-source/property-listings/1.jpg'
        : '/images/open-source/property-listings/4.jpg';
    return (
      <div style={cardStyle}>
        {head}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(['Exterior Dusk', 'Double-Height Living', 'Chef Kitchen', 'Floor Plan'] as const).map((rm) => (
            <button key={rm} type="button" className="re-btn" onClick={() => setTourRoom(rm)} style={{ background: tourRoom === rm ? cfg.theme.primary : cfg.theme.surfaceAlt, color: tourRoom === rm ? '#FFFFFF' : cfg.theme.text, borderRadius: 8 }}>
              {rm}
            </button>
          ))}
        </div>
        <img src={roomImg} alt={tourRoom} style={{ width: '100%', maxHeight: 340, objectFit: 'cover', borderRadius: cfg.theme.radius }} />
        <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div><strong>{tourRoom}</strong> · {p0.title} ({p0.sizeSqFt.toLocaleString('en-IN')} sq ft · Ground + First Level Blueprint)</div>
          <button type="button" className="re-btn" onClick={() => onBookVisit(p0)} style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Book Private Villa Tour</button>
        </div>
      </div>
    );
  }

  // 2. City Apartments (Blue/White): Simulated Map Search + Sample Commute Time
  if (kind === 're-apt-map') {
    const visible = properties.filter((p) => (p.commuteMin ?? 20) <= maxCommute);
    return (
      <div style={cardStyle}>
        {head}
        <div style={{ padding: 10, borderRadius: 8, background: '#DBEAFE', color: '#1E3A8A', fontSize: 13, fontWeight: 700 }}>
          Simulated Interactive Transit Map (Sample commute times — no external map API key required).
        </div>
        <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>
          Max Metro Commute to Tech Park: {maxCommute} mins
          <input type="range" min={10} max={45} step={5} value={maxCommute} onChange={(e) => setMaxCommute(Number(e.target.value))} />
        </label>
        <div style={{ position: 'relative', height: 260, borderRadius: cfg.theme.radius, background: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)', border: `1px solid ${cfg.theme.border}`, overflow: 'hidden' }}>
          {visible.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectProperty(p.id)}
              style={{
                position: 'absolute',
                left: `${p.mapCoords.x}%`,
                top: `${p.mapCoords.y}%`,
                transform: 'translate(-50%, -50%)',
                padding: '6px 10px',
                borderRadius: 99,
                background: cfg.theme.primary,
                color: '#FFFFFF',
                border: '2px solid #FFFFFF',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {p.commuteMin ?? 18}m · ₹{(p.price / 100000).toFixed(1)}L
            </button>
          ))}
        </div>
      </div>
    );
  }

  // 3. Rental Homes (Green): Visit Booking + Rent Affordability Checker
  if (kind === 're-rental-afford') {
    const safeRent = Math.round(monthlyIncome * 0.3);
    const affordable = properties.filter((p) => p.price <= safeRent);
    return (
      <div style={cardStyle}>
        {head}
        <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>
          Monthly Household Take-Home (₹)
          <input type="number" className="re-input" value={monthlyIncome} onChange={(e) => setMonthlyIncome(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${cfg.theme.border}` }} />
        </label>
        <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
          Recommended Safe Monthly Rent (30% Rule): <strong>₹{safeRent.toLocaleString('en-IN')}/mo</strong> · {affordable.length} matching homes
        </div>
        <div style={{ display: 'grid', gap: 8 }}>
          {affordable.map((p) => (
            <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 10, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, flexWrap: 'wrap', gap: 8 }}>
              <span><strong>{p.title}</strong> · ₹{p.price.toLocaleString('en-IN')}/mo</span>
              <button type="button" className="re-btn" onClick={() => onBookVisit(p)} style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Book Visit</button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 4. Commercial Spaces (Grey): Side-by-Side Comparison with Cost per Sq Ft
  if (kind === 're-comm-compare') {
    return (
      <div style={cardStyle}>
        {head}
        <table className="re-table">
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: `1px solid ${cfg.theme.border}` }}>
              <th style={{ padding: 8 }}>Commercial Space</th>
              <th style={{ padding: 8 }}>Area (sq ft)</th>
              <th style={{ padding: 8 }}>Total Price / Lease</th>
              <th style={{ padding: 8 }}>Cost / sq ft</th>
            </tr>
          </thead>
          <tbody>
            {properties.map((p) => {
              const perSqFt = Math.round(p.price / Math.max(1, p.sizeSqFt));
              return (
                <tr key={p.id} style={{ borderBottom: `1px solid ${cfg.theme.border}` }}>
                  <td data-label="Space" style={{ padding: 8, fontWeight: 700 }}>{p.title}</td>
                  <td data-label="Area" style={{ padding: 8 }}>{p.sizeSqFt.toLocaleString('en-IN')} sq ft</td>
                  <td data-label="Price" style={{ padding: 8 }}>₹{p.price.toLocaleString('en-IN')}</td>
                  <td data-label="Cost / sq ft" style={{ padding: 8, fontWeight: 800, color: cfg.theme.primary }}>₹{perSqFt.toLocaleString('en-IN')} / sq ft</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }

  // 5. Plots and Land (Brown/Green): Clickable Plot Layout with Availability
  const plots = [
    { id: 'P-101', dim: '40 × 60 ft (2,400 sq ft)', status: 'Available', price: '₹84,00,000' },
    { id: 'P-102', dim: '30 × 50 ft (1,500 sq ft)', status: 'Reserved', price: '₹52,50,000' },
    { id: 'P-103', dim: '40 × 60 ft Corner', status: 'Available', price: '₹92,00,000' },
    { id: 'P-104', dim: '50 × 80 ft Lakefront', status: 'Sold', price: '₹1,60,00,000' },
    { id: 'P-105', dim: '30 × 40 ft East-Facing', status: 'Available', price: '₹42,00,000' },
    { id: 'P-106', dim: '40 × 60 ft Park-Facing', status: 'Available', price: '₹88,00,000' },
  ];
  const curPlot = plots.find((pl) => pl.id === selectedPlot) || plots[0];
  return (
    <div style={cardStyle}>
      {head}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10 }}>
        {plots.map((pl) => (
          <button
            key={pl.id}
            type="button"
            onClick={() => setSelectedPlot(pl.id)}
            style={{
              padding: 14,
              borderRadius: 10,
              textAlign: 'left',
              cursor: 'pointer',
              border: selectedPlot === pl.id ? `2px solid ${cfg.theme.primary}` : `1px solid ${cfg.theme.border}`,
              background: pl.status === 'Available' ? '#DCFCE7' : pl.status === 'Reserved' ? '#FEF3C7' : '#E5E7EB',
              color: '#111827',
            }}
          >
            <div style={{ fontWeight: 800 }}>{pl.id}</div>
            <div style={{ fontSize: 12 }}>{pl.dim}</div>
            <div style={{ fontSize: 12, fontWeight: 700, marginTop: 4 }}>{pl.status}</div>
          </button>
        ))}
      </div>
      <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div>Selected <strong>{curPlot.id}</strong> ({curPlot.dim}) · {curPlot.price} · <strong>{curPlot.status}</strong></div>
        {curPlot.status === 'Available' && (
          <button type="button" className="re-btn" onClick={() => onToast(`Hold inquiry placed for Plot ${curPlot.id} (Demo).`)} style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>
            Hold Plot {curPlot.id}
          </button>
        )}
      </div>
    </div>
  );
};
