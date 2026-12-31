import React, { useState } from 'react';
import { BldTemplateConfig } from './bldTypes';

interface Props {
  cfg: BldTemplateConfig;
  onBookVisit: () => void;
  onToast: (msg: string) => void;
}

export const BldUniqueFeatures: React.FC<Props> = ({ cfg, onBookVisit, onToast }) => {
  const { kind, title, subtitle } = cfg.uniqueFeature;

  const [tower, setTower] = useState<'Tower A' | 'Tower B' | 'Tower C'>('Tower A');
  const [floor, setFloor] = useState(14);
  const [selectedUnit, setSelectedUnit] = useState('1402');

  const [zoneId, setZoneId] = useState('Z1');

  const [teamSize, setTeamSize] = useState(45);
  const [meetingRooms, setMeetingRooms] = useState(2);

  const [areaSqFt, setAreaSqFt] = useState(2200);
  const [baseRate, setBaseRate] = useState(1850);
  const [finishRate, setFinishRate] = useState(650);

  const [baPct, setBaPct] = useState(55);
  const [renoPkg, setRenoPkg] = useState<'Essential' | 'Signature' | 'Full Structural'>('Signature');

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
      <span style={{ fontSize: 12, fontWeight: 800, color: cfg.theme.primary, textTransform: 'uppercase' }}>Signature Developer Tool · {cfg.uniqueFeature.navLabel}</span>
      <h1 style={{ margin: '4px 0', fontFamily: cfg.theme.headingFont }}>{title}</h1>
      <p style={{ margin: 0, color: cfg.theme.muted }}>{subtitle}</p>
    </div>
  );

  // 1. Luxury: Unit selector by tower & floor
  if (kind === 'bld-tower-unit') {
    const units = [
      { no: `${floor}01`, cfg: '3 BHK Sky Deck (2,450 sq ft)', status: 'Available' },
      { no: `${floor}02`, cfg: '4 BHK Corner Suite (3,280 sq ft)', status: 'Available' },
      { no: `${floor}03`, cfg: '3 BHK Garden View (2,200 sq ft)', status: 'Booked' },
      { no: `${floor}04`, cfg: '4 BHK Presidential (3,850 sq ft)', status: 'Available' },
    ];
    return (
      <div style={cardStyle}>
        {head}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(['Tower A', 'Tower B', 'Tower C'] as const).map((t) => (
            <button key={t} type="button" className="bld-btn" onClick={() => setTower(t)} style={{ background: tower === t ? cfg.theme.primary : cfg.theme.surfaceAlt, color: tower === t ? '#FFFFFF' : cfg.theme.text, borderRadius: 8 }}>{t}</button>
          ))}
          {[5, 14, 24, 36].map((fl) => (
            <button key={fl} type="button" className="bld-btn" onClick={() => { setFloor(fl); setSelectedUnit(`${fl}01`); }} style={{ background: floor === fl ? cfg.theme.accent : cfg.theme.surfaceAlt, color: floor === fl ? '#111827' : cfg.theme.text, borderRadius: 8 }}>Floor {fl}</button>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
          {units.map((u) => (
            <button
              key={u.no}
              type="button"
              disabled={u.status === 'Booked'}
              onClick={() => setSelectedUnit(u.no)}
              style={{
                padding: 14, borderRadius: 10, textAlign: 'left', cursor: u.status === 'Booked' ? 'not-allowed' : 'pointer',
                border: selectedUnit === u.no ? `2px solid ${cfg.theme.accent}` : `1px solid ${cfg.theme.border}`,
                background: u.status === 'Booked' ? '#E5E7EB' : cfg.theme.surfaceAlt, color: cfg.theme.text,
              }}
            >
              <div style={{ fontWeight: 800 }}>{tower} · Unit {u.no}</div>
              <div style={{ fontSize: 12 }}>{u.cfg}</div>
              <div style={{ fontSize: 12, fontWeight: 700, marginTop: 4 }}>{u.status}</div>
            </button>
          ))}
        </div>
        <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <span>Selected: <strong>{tower} · Floor {floor} · Unit {selectedUnit}</strong></span>
          <button type="button" className="bld-btn" onClick={() => { onToast(`Simulated hold inquiry for ${tower} Unit ${selectedUnit}.`); onBookVisit(); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Book Tour for Unit {selectedUnit}</button>
        </div>
      </div>
    );
  }

  // 2. Township: Clickable Master Plan
  if (kind === 'bld-masterplan') {
    const zones = [
      { id: 'Z1', name: 'Central 6-Acre Lake & Trails', desc: 'Amphitheatre, jogging track, and native botanical park.' },
      { id: 'Z2', name: 'Meadow Grove Villa Cluster', desc: '140 low-rise 4BHK villas with private solar roofs.' },
      { id: 'Z3', name: 'Clubhouse & Wellness Pavilion', desc: '25m lap pool, indoor courts, and co-working lounge.' },
      { id: 'Z4', name: 'High-Street Retail & School Spine', desc: 'Walkable daily grocery, clinic, and K–12 campus.' },
    ];
    const activeZ = zones.find((z) => z.id === zoneId) || zones[0];
    return (
      <div style={cardStyle}>
        {head}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
          {zones.map((z) => (
            <button key={z.id} type="button" className="bld-btn" onClick={() => setZoneId(z.id)} style={{ justifyContent: 'flex-start', background: zoneId === z.id ? cfg.theme.primary : cfg.theme.surfaceAlt, color: zoneId === z.id ? '#FFFFFF' : cfg.theme.text, borderRadius: 10 }}>
              {z.id}: {z.name}
            </button>
          ))}
        </div>
        <div style={{ padding: 16, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
          <strong>{activeZ.name}</strong>
          <p style={{ margin: '6px 0 0' }}>{activeZ.desc}</p>
        </div>
      </div>
    );
  }

  // 3. Commercial: Office Space Planner
  if (kind === 'bld-office-planner') {
    const totalSqFt = teamSize * 95 + meetingRooms * 280 + 450;
    return (
      <div style={cardStyle}>
        {head}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
          <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>Workstation Headcount<input type="number" className="bld-input" value={teamSize} onChange={(e) => setTeamSize(Math.max(1, Number(e.target.value) || 1))} style={{ border: `1px solid ${cfg.theme.border}` }} /></label>
          <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>Glass Meeting Rooms<input type="number" className="bld-input" value={meetingRooms} onChange={(e) => setMeetingRooms(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${cfg.theme.border}` }} /></label>
        </div>
        <div style={{ padding: 16, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
          Recommended Commercial Floorplate: <strong style={{ fontSize: 22, color: cfg.theme.primary }}>{totalSqFt.toLocaleString('en-IN')} sq ft</strong> (includes reception, pantry &amp; server room).
        </div>
      </div>
    );
  }

  // 4. Home Construction: Cost Calculator with Editable Rates
  if (kind === 'bld-cost-calc') {
    const safeArea = Math.max(0, areaSqFt);
    const total = safeArea * (Math.max(0, baseRate) + Math.max(0, finishRate));
    return (
      <div style={cardStyle}>
        {head}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
          <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>Built-Up Area (sq ft)<input type="number" className="bld-input" value={areaSqFt} onChange={(e) => setAreaSqFt(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${cfg.theme.border}` }} /></label>
          <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>Structure Rate (₹/sq ft)<input type="number" className="bld-input" value={baseRate} onChange={(e) => setBaseRate(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${cfg.theme.border}` }} /></label>
          <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>Finishes &amp; MEP Rate (₹/sq ft)<input type="number" className="bld-input" value={finishRate} onChange={(e) => setFinishRate(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${cfg.theme.border}` }} /></label>
        </div>
        <div style={{ padding: 16, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
          Estimated Turnkey Construction Budget (Sample): <strong style={{ fontSize: 22, color: cfg.theme.primary }}>₹{total.toLocaleString('en-IN')}</strong>
        </div>
      </div>
    );
  }

  // 5. Renovation: Before/After Slider + Packages
  return (
    <div style={cardStyle}>
      {head}
      <div style={{ position: 'relative', height: 280, borderRadius: cfg.theme.radius, overflow: 'hidden', border: `1px solid ${cfg.theme.border}` }}>
        <img src="/images/bld5/bld-reno-after.jpg" alt="After Renovation (Artist's impression)" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, width: `${baPct}%`, overflow: 'hidden', borderRight: '3px solid #FFFFFF' }}>
          <img src="/images/open-source/builder/4.jpg" alt="Before Renovation Shell" style={{ width: 520, maxWidth: 'none', height: '100%', objectFit: 'cover' }} />
        </div>
        <span style={{ position: 'absolute', top: 10, left: 10, padding: '3px 8px', borderRadius: 6, background: 'rgba(0,0,0,0.65)', color: '#fff', fontSize: 12, fontWeight: 700 }}>Before</span>
        <span style={{ position: 'absolute', top: 10, right: 10, padding: '3px 8px', borderRadius: 6, background: 'rgba(0,0,0,0.65)', color: '#fff', fontSize: 12, fontWeight: 700 }}>After · Artist's impression</span>
      </div>
      <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>
        Slide Before / After Comparison ({baPct}%)
        <input type="range" min={10} max={90} value={baPct} onChange={(e) => setBaPct(Number(e.target.value))} />
      </label>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {(['Essential', 'Signature', 'Full Structural'] as const).map((pk) => (
          <button key={pk} type="button" className="bld-btn" onClick={() => setRenoPkg(pk)} style={{ background: renoPkg === pk ? cfg.theme.primary : cfg.theme.surfaceAlt, color: renoPkg === pk ? '#FFFFFF' : cfg.theme.text, borderRadius: 8 }}>{pk} Package</button>
        ))}
      </div>
      <div style={{ padding: 12, borderRadius: 8, background: cfg.theme.surfaceAlt }}>
        <strong>{renoPkg} Package (Sample):</strong>{' '}
        {renoPkg === 'Essential'
          ? '₹1,150/sq ft · Limewash paint, lighting fixtures, and bath refresh (30 days).'
          : renoPkg === 'Signature'
          ? '₹1,850/sq ft · Oak flooring, quartz kitchen island, and custom millwork (45 days).'
          : '₹2,650/sq ft · Wall reconfiguration, MEP rewiring, waterproofing, and full turnkey finish (60 days).'}
      </div>
    </div>
  );
};
