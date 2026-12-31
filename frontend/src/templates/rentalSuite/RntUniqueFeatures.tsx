import React, { useState } from 'react';
import { RntProperty, RntSharedState, RntTemplateConfig } from './rntTypes';

interface Props {
  cfg: RntTemplateConfig;
  properties: RntProperty[];
  shared: RntSharedState | null;
  onUpdateShared: (next: RntSharedState) => void;
  onToast: (msg: string) => void;
}

export const RntUniqueFeatures: React.FC<Props> = ({ cfg, properties, shared, onUpdateShared, onToast }) => {
  const { kind, title, subtitle } = cfg.uniqueFeature;
  const p0 = properties[0];

  const [foodPlan, setFoodPlan] = useState<'None' | 'Veg Meals' | 'All Meals'>('Veg Meals');
  const [sleepPref, setSleepPref] = useState<'Early Bird' | 'Night Owl'>('Early Bird');
  const [workPref, setWorkPref] = useState<'WFH Quiet' | 'Campus / Office'>('WFH Quiet');

  const [vacStart, setVacStart] = useState('2027-01-16');
  const [vacEnd, setVacEnd] = useState('2027-01-19');
  const [vacGuest, setVacGuest] = useState('');
  const [vacErr, setVacErr] = useState<string | null>(null);

  const [leaseSqFt, setLeaseSqFt] = useState(2500);
  const [leaseRate, setLeaseRate] = useState(110);
  const [camFee, setCamFee] = useState(18);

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
      <span style={{ fontSize: 12, fontWeight: 800, color: cfg.theme.primary, textTransform: 'uppercase' }}>Signature Rental Tool · {cfg.uniqueFeature.navLabel}</span>
      <h1 style={{ margin: '4px 0', fontFamily: cfg.theme.headingFont }}>{title}</h1>
      <p style={{ margin: 0, color: cfg.theme.muted }}>{subtitle}</p>
    </div>
  );

  // 1. Family Homes: Sample Nearby Schools, Hospitals & Transport
  if (kind === 'rnt-family-nearby') {
    return (
      <div style={cardStyle}>
        {head}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12 }}>
          <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
            <strong>Nearby Schools (Sample)</strong>
            <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
              <li>Oakridge Public Academy — 0.8 km</li>
              <li>Greenwood Montessori — 1.2 km</li>
            </ul>
          </div>
          <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
            <strong>Nearby Hospitals (Sample)</strong>
            <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
              <li>ApexCare Family Clinic — 1.1 km</li>
              <li>Metro Heart &amp; Trauma — 2.4 km</li>
            </ul>
          </div>
          <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
            <strong>Public Transport (Sample)</strong>
            <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
              <li>Indiranagar Metro Station — 450 m</li>
              <li>Express Bus Bay 4 — 300 m</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // 2. PG & Hostels: Bed Availability & Food Plans
  if (kind === 'rnt-pg-beds') {
    const beds = [
      { room: 'Room 201 · Twin AC', openBeds: 2, base: 11500 },
      { room: 'Room 204 · Single Studio', openBeds: 1, base: 16500 },
      { room: 'Room 108 · Triple Sharing', openBeds: 0, base: 8500 },
    ];
    const mealAdd = foodPlan === 'None' ? 0 : foodPlan === 'Veg Meals' ? 3500 : 4500;
    return (
      <div style={cardStyle}>
        {head}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(['None', 'Veg Meals', 'All Meals'] as const).map((fp) => (
            <button key={fp} type="button" className="rnt-btn" onClick={() => setFoodPlan(fp)} style={{ background: foodPlan === fp ? cfg.theme.primary : cfg.theme.surfaceAlt, color: foodPlan === fp ? '#FFFFFF' : cfg.theme.text, borderRadius: 8 }}>{fp} (+₹{fp === 'None' ? 0 : fp === 'Veg Meals' ? 3500 : 4500})</button>
          ))}
        </div>
        {beds.map((b) => (
          <div key={b.room} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, flexWrap: 'wrap', gap: 8 }}>
            <div><strong>{b.room}</strong> · {b.openBeds > 0 ? `${b.openBeds} bed(s) open` : 'Full'} · Total: <strong>₹{(b.base + mealAdd).toLocaleString('en-IN')}/mo</strong></div>
            <button type="button" disabled={b.openBeds === 0} className="rnt-btn" onClick={() => onToast(`Reserved sample bed in ${b.room} (${foodPlan}).`)} style={{ background: b.openBeds > 0 ? cfg.theme.primary : '#E5E7EB', color: b.openBeds > 0 ? '#FFFFFF' : '#6B7280', borderRadius: 8 }}>
              {b.openBeds > 0 ? 'Hold Bed' : 'Full'}
            </button>
          </div>
        ))}
      </div>
    );
  }

  // 3. Co-living: Roommate Matching by Lifestyle Preferences Only (No Sensitive Demographics)
  if (kind === 'rnt-coliving-match') {
    const profiles = [
      { alias: 'Member #CL-18 (Sample)', sleep: 'Early Bird', work: 'WFH Quiet', hobbies: 'Running & Pour-over Coffee' },
      { alias: 'Member #CL-24 (Sample)', sleep: 'Night Owl', work: 'Campus / Office', hobbies: 'Design & Board Games' },
      { alias: 'Member #CL-31 (Sample)', sleep: 'Early Bird', work: 'Campus / Office', hobbies: 'Yoga & Cooking' },
    ];
    const matched = profiles.filter((m) => m.sleep === sleepPref || m.work === workPref);
    return (
      <div style={cardStyle}>
        {head}
        <p style={{ margin: 0, fontSize: 13, color: cfg.theme.muted }}>Matched strictly by sleep schedule, work routine, and shared hobbies—zero personal or sensitive attributes collected.</p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(['Early Bird', 'Night Owl'] as const).map((s) => (
            <button key={s} type="button" className="rnt-btn" onClick={() => setSleepPref(s)} style={{ background: sleepPref === s ? cfg.theme.primary : cfg.theme.surfaceAlt, color: sleepPref === s ? '#FFFFFF' : cfg.theme.text, borderRadius: 8 }}>{s}</button>
          ))}
          {(['WFH Quiet', 'Campus / Office'] as const).map((w) => (
            <button key={w} type="button" className="rnt-btn" onClick={() => setWorkPref(w)} style={{ background: workPref === w ? cfg.theme.accent : cfg.theme.surfaceAlt, color: workPref === w ? '#111827' : cfg.theme.text, borderRadius: 8 }}>{w}</button>
          ))}
        </div>
        {matched.map((m) => (
          <div key={m.alias} style={{ padding: 12, borderRadius: 8, background: cfg.theme.surfaceAlt }}>
            <strong>{m.alias}</strong> · {m.sleep} · {m.work} · {m.hobbies}
          </div>
        ))}
      </div>
    );
  }

  // 4. Vacation Stays: Booking Calendar with NO Double Booking
  if (kind === 'rnt-vacation-cal') {
    const existing = (shared?.vacationBookings || []).filter((b) => b.propertyId === p0.id);
    const submitStay = (e: React.FormEvent) => {
      e.preventDefault();
      if (!shared) return;
      if (!vacStart || !vacEnd || vacStart < '2026-12-29') return setVacErr('Check-in date cannot be in the past.');
      if (vacEnd <= vacStart) return setVacErr('Check-out date must be after check-in date.');
      if (vacGuest.trim().length < 2) return setVacErr('Enter guest name.');
      const overlap = existing.some((b) => vacStart < b.endDate && vacEnd > b.startDate);
      if (overlap) return setVacErr('Double-booking blocked: selected dates overlap an existing reservation.');
      setVacErr(null);
      onUpdateShared({
        ...shared,
        vacationBookings: [...shared.vacationBookings, { propertyId: p0.id, startDate: vacStart, endDate: vacEnd, guestName: vacGuest.trim() }],
      });
      setVacGuest('');
      onToast(`Confirmed sample vacation stay ${vacStart} to ${vacEnd}!`);
    };

    return (
      <div style={cardStyle}>
        {head}
        <div style={{ padding: 12, borderRadius: 8, background: cfg.theme.surfaceAlt }}>
          <strong>Booked Dates for {p0.title} (Blocked):</strong>
          {existing.map((b, i) => <div key={i} style={{ fontSize: 14 }}>• {b.startDate} to {b.endDate} ({b.guestName})</div>)}
        </div>
        {vacErr && <div role="alert" style={{ padding: 10, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontWeight: 700 }}>{vacErr}</div>}
        <form onSubmit={submitStay} noValidate style={{ display: 'grid', gap: 10 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 8 }}>
            <label style={{ display: 'grid', gap: 4, fontSize: 14 }}>Check-In<input type="date" className="rnt-input" value={vacStart} onChange={(e) => setVacStart(e.target.value)} style={{ border: `1px solid ${cfg.theme.border}` }} /></label>
            <label style={{ display: 'grid', gap: 4, fontSize: 14 }}>Check-Out<input type="date" className="rnt-input" value={vacEnd} onChange={(e) => setVacEnd(e.target.value)} style={{ border: `1px solid ${cfg.theme.border}` }} /></label>
          </div>
          <input type="text" className="rnt-input" placeholder="Guest Name *" value={vacGuest} onChange={(e) => setVacGuest(e.target.value)} style={{ border: `1px solid ${cfg.theme.border}` }} />
          <button type="submit" className="rnt-btn" style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Book Vacation Stay (Demo)</button>
        </form>
      </div>
    );
  }

  // 5. Commercial: Lease Cost Calculator
  const monthlyBase = Math.max(0, leaseSqFt) * Math.max(0, leaseRate);
  const monthlyCam = Math.max(0, leaseSqFt) * Math.max(0, camFee);
  const monthlyTotal = monthlyBase + monthlyCam;
  return (
    <div style={cardStyle}>
      {head}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10 }}>
        <label style={{ display: 'grid', gap: 4, fontSize: 14 }}>Suite Area (sq ft)<input type="number" className="rnt-input" value={leaseSqFt} onChange={(e) => setLeaseSqFt(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${cfg.theme.border}` }} /></label>
        <label style={{ display: 'grid', gap: 4, fontSize: 14 }}>Base Rent (₹/sq ft)<input type="number" className="rnt-input" value={leaseRate} onChange={(e) => setLeaseRate(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${cfg.theme.border}` }} /></label>
        <label style={{ display: 'grid', gap: 4, fontSize: 14 }}>CAM Charge (₹/sq ft)<input type="number" className="rnt-input" value={camFee} onChange={(e) => setCamFee(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${cfg.theme.border}` }} /></label>
      </div>
      <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
        Monthly Base: ₹{monthlyBase.toLocaleString('en-IN')} + CAM: ₹{monthlyCam.toLocaleString('en-IN')} = <strong style={{ fontSize: 20, color: cfg.theme.primary }}>₹{monthlyTotal.toLocaleString('en-IN')}/mo</strong> (Sample)
      </div>
    </div>
  );
};
