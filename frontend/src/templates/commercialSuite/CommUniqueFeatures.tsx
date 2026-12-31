import React, { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Users, Store, Warehouse, Clock, AlertTriangle } from 'lucide-react';
import { CommSharedState, CommSpace, CommTemplateConfig } from './commTypes';

interface Props {
  cfg: CommTemplateConfig;
  shared: CommSharedState;
  onUpdateShared: (next: CommSharedState) => void;
  onOpenSpace: (space: CommSpace) => void;
}

const COWORK_SLOTS = [
  '09:00 AM – 11:00 AM',
  '10:00 AM – 12:00 PM',
  '02:00 PM – 04:00 PM',
  '04:00 PM – 06:00 PM',
];

const EVENT_HALLS = [
  { name: 'Main Atrium Hall', ratePerHour: 18000, capacity: 420 },
  { name: 'Product Launch Gallery', ratePerHour: 12000, capacity: 220 },
  { name: 'Rooftop Showcase Deck', ratePerHour: 15000, capacity: 280 },
];

export const CommUniqueFeatures: React.FC<Props> = ({ cfg, shared, onUpdateShared, onOpenSpace }) => {
  // 1. Offices: Seat Capacity Calculator
  const [officeArea, setOfficeArea] = useState('6000');
  const [sqFtPerSeat, setSqFtPerSeat] = useState('100');
  const [collabPct, setCollabPct] = useState('20');

  // 3. Coworking: Desk & Meeting Room Booking
  const [cwUnit, setCwUnit] = useState('Meeting Pod A (12-Seat)');
  const [cwDate, setCwDate] = useState('2027-01-16');
  const [cwSlot, setCwSlot] = useState('10:00 AM – 12:00 PM');
  const [cwUser, setCwUser] = useState('');
  const [cwMsg, setCwMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // 4. Warehouses: Spec Matcher
  const [whMinArea, setWhMinArea] = useState('20000');
  const [whMinHeight, setWhMinHeight] = useState('32');
  const [whMinPower, setWhMinPower] = useState('250');
  const [whNeedDock, setWhNeedDock] = useState(true);

  // 5. Events / Showrooms: Hourly Calendar Booking
  const [evHall, setEvHall] = useState('Main Atrium Hall');
  const [evDate, setEvDate] = useState('2027-01-22');
  const [evStart, setEvStart] = useState('10');
  const [evHours, setEvHours] = useState('3');
  const [evHost, setEvHost] = useState('');
  const [evMsg, setEvMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const todayIso = new Date().toISOString().slice(0, 10);

  const seatStats = useMemo(() => {
    const area = Math.max(200, Number(officeArea) || 0);
    const perPerson = Math.max(40, Number(sqFtPerSeat) || 100);
    const collab = Math.min(45, Math.max(10, Number(collabPct) || 20));
    const usableSqFt = Math.round(area * (1 - collab / 100));
    const totalSeats = Math.max(1, Math.floor(usableSqFt / perPerson));
    const cabins = Math.max(1, Math.floor(totalSeats * 0.1));
    const meetingSeats = Math.max(4, Math.round((area - usableSqFt) / 45));
    return { area, perPerson, collab, usableSqFt, totalSeats, cabins, meetingSeats };
  }, [officeArea, sqFtPerSeat, collabPct]);

  const matchedWarehouses = useMemo(() => {
    const a = Number(whMinArea) || 0;
    const h = Number(whMinHeight) || 0;
    const p = Number(whMinPower) || 0;
    return shared.spaces.filter(
      (s) => s.approved && s.areaSqFt >= a && s.clearHeightFt >= h && s.powerKva >= p && (!whNeedDock || s.loadingDock),
    );
  }, [shared.spaces, whMinArea, whMinHeight, whMinPower, whNeedDock]);

  const bookCowork = (e: React.FormEvent) => {
    e.preventDefault();
    setCwMsg(null);
    if (!cwDate || cwDate < todayIso) {
      setCwMsg({ ok: false, text: 'Past dates are not allowed. Choose today or a future date.' });
      return;
    }
    if (cwUser.trim().length < 2) {
      setCwMsg({ ok: false, text: 'Enter team or member name (min 2 chars).' });
      return;
    }
    const overlap = shared.coworkSlots.some((b) => b.unit === cwUnit && b.date === cwDate && b.slot === cwSlot);
    if (overlap) {
      setCwMsg({ ok: false, text: `Double-booking blocked: ${cwUnit} is already reserved on ${cwDate} for ${cwSlot}.` });
      return;
    }
    onUpdateShared({
      ...shared,
      coworkSlots: [...shared.coworkSlots, { unit: cwUnit, date: cwDate, slot: cwSlot, userName: cwUser.trim() }],
    });
    setCwMsg({ ok: true, text: `Confirmed (Demo): ${cwUnit} reserved on ${cwDate} (${cwSlot}).` });
  };

  const bookEventHall = (e: React.FormEvent) => {
    e.preventDefault();
    setEvMsg(null);
    const startH = Number(evStart);
    const dur = Math.max(1, Math.min(10, Number(evHours) || 1));
    const endH = startH + dur;
    if (!evDate || evDate < todayIso) {
      setEvMsg({ ok: false, text: 'Past dates are not allowed. Choose today or a future date.' });
      return;
    }
    if (evHost.trim().length < 2) {
      setEvMsg({ ok: false, text: 'Enter host or brand name (min 2 chars).' });
      return;
    }
    const overlap = shared.eventSlots.some(
      (s) => s.hall === evHall && s.date === evDate && startH < s.startHour + s.hours && s.startHour < endH,
    );
    if (overlap) {
      setEvMsg({ ok: false, text: `Double-booking blocked: ${evHall} overlaps an existing booking on ${evDate}.` });
      return;
    }
    onUpdateShared({
      ...shared,
      eventSlots: [...shared.eventSlots, { hall: evHall, date: evDate, startHour: startH, hours: dur, hostName: evHost.trim() }],
    });
    const hallObj = EVENT_HALLS.find((h) => h.name === evHall) ?? EVENT_HALLS[0];
    setEvMsg({
      ok: true,
      text: `Booked (Demo): ${evHall} on ${evDate} (${startH}:00–${endH}:00) · ₹${(hallObj.ratePerHour * dur).toLocaleString('en-IN')}.`,
    });
  };

  const kind = cfg.uniqueFeature.kind;

  if (kind === 'comm-seat-calc') {
    return (
      <div className="cm-card" style={{ padding: 20, display: 'grid', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Users size={20} color={cfg.theme.primary} />
          <h3 style={{ margin: 0 }}>{cfg.uniqueFeature.title}</h3>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
          <div>
            <label className="cm-label" htmlFor="cm-seat-area">Floor Area (sq ft)</label>
            <input id="cm-seat-area" type="number" min={200} className="cm-input" value={officeArea} onChange={(e) => setOfficeArea(e.target.value)} />
          </div>
          <div>
            <label className="cm-label" htmlFor="cm-seat-density">Editable Area per Person (sq ft)</label>
            <input id="cm-seat-density" type="number" min={40} max={300} className="cm-input" value={sqFtPerSeat} onChange={(e) => setSqFtPerSeat(e.target.value)} />
          </div>
          <div>
            <label className="cm-label" htmlFor="cm-seat-collab">Circulation & Meeting Buffer ({seatStats.collab}%)</label>
            <input id="cm-seat-collab" type="range" min={10} max={45} value={collabPct} onChange={(e) => setCollabPct(e.target.value)} style={{ width: '100%', minHeight: 44 }} />
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12 }}>
          <div className="cm-card" style={{ padding: 14, background: cfg.theme.surfaceAlt }}>
            <div style={{ fontSize: '0.8rem', color: cfg.theme.muted }}>Total Workstations</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: cfg.theme.primary }}>{seatStats.totalSeats} seats</div>
          </div>
          <div className="cm-card" style={{ padding: 14, background: cfg.theme.surfaceAlt }}>
            <div style={{ fontSize: '0.8rem', color: cfg.theme.muted }}>Usable Desk Area</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800 }}>{seatStats.usableSqFt.toLocaleString('en-IN')} sq ft</div>
          </div>
          <div className="cm-card" style={{ padding: 14, background: cfg.theme.surfaceAlt }}>
            <div style={{ fontSize: '0.8rem', color: cfg.theme.muted }}>Private Cabins + Conf Seats</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>{seatStats.cabins} cabins · {seatStats.meetingSeats} conf</div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'comm-retail-footfall') {
    const sampleRows = shared.spaces.filter((s) => s.approved).map((s, idx) => ({
      space: s,
      dailyFootfall: 3400 + idx * 1450,
      weekendPeak: 6800 + idx * 2100,
      dwellMin: 42 + idx * 11,
      nearby: idx === 0 ? 'Specialty Coffee, Pharmacy, Bank ATM' : idx === 1 ? 'Multiplex, Flagship Apparel, EV Charger' : 'Gourmet Market, Salon, Metro Exit',
    }));
    return (
      <div className="cm-card" style={{ padding: 20, display: 'grid', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Store size={20} color={cfg.theme.primary} />
          <h3 style={{ margin: 0 }}>{cfg.uniqueFeature.title} (Sample Data)</h3>
        </div>
        <table className="cm-table">
          <thead>
            <tr><th>Retail Storefront</th><th>Daily Footfall (Sample)</th><th>Weekend Peak</th><th>Avg Dwell</th><th>Nearby Co-Tenants</th><th>Inspect</th></tr>
          </thead>
          <tbody>
            {sampleRows.map((r) => (
              <tr key={r.space.id}>
                <td data-label="Retail Storefront">{r.space.title}</td>
                <td data-label="Daily Footfall">{r.dailyFootfall.toLocaleString('en-IN')}/day</td>
                <td data-label="Weekend Peak">{r.weekendPeak.toLocaleString('en-IN')}/day</td>
                <td data-label="Avg Dwell">{r.dwellMin} mins</td>
                <td data-label="Nearby Co-Tenants">{r.nearby}</td>
                <td data-label="Inspect">
                  <button type="button" className="cm-btn cm-btn-outline" onClick={() => onOpenSpace(r.space)}>View Unit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (kind === 'comm-cowork-book') {
    return (
      <div className="cm-card" style={{ padding: 20, display: 'grid', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Calendar size={20} color={cfg.theme.primary} />
          <h3 style={{ margin: 0 }}>{cfg.uniqueFeature.title}</h3>
        </div>
        <form onSubmit={bookCowork} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, alignItems: 'end' }}>
          <div>
            <label className="cm-label" htmlFor="cm-cw-unit">Desk / Meeting Room</label>
            <select id="cm-cw-unit" className="cm-select" value={cwUnit} onChange={(e) => setCwUnit(e.target.value)}>
              <option>Meeting Pod A (12-Seat)</option>
              <option>Boardroom B (20-Seat)</option>
              <option>Dedicated Desk Cluster (6)</option>
            </select>
          </div>
          <div>
            <label className="cm-label" htmlFor="cm-cw-date">Date</label>
            <input id="cm-cw-date" type="date" className="cm-input" value={cwDate} onChange={(e) => setCwDate(e.target.value)} required />
          </div>
          <div>
            <label className="cm-label" htmlFor="cm-cw-slot">Time Slot</label>
            <select id="cm-cw-slot" className="cm-select" value={cwSlot} onChange={(e) => setCwSlot(e.target.value)}>
              {COWORK_SLOTS.map((sl) => <option key={sl}>{sl}</option>)}
            </select>
          </div>
          <div>
            <label className="cm-label" htmlFor="cm-cw-user">Team / Member Name</label>
            <input id="cm-cw-user" className="cm-input" value={cwUser} onChange={(e) => setCwUser(e.target.value)} placeholder="e.g. Studio North" required />
          </div>
          <button type="submit" className="cm-btn cm-btn-primary">Reserve Slot</button>
        </form>
        {cwMsg && (
          <div className={`cm-alert ${cwMsg.ok ? 'cm-alert-ok' : 'cm-alert-err'}`}>
            {cwMsg.ok ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />} {cwMsg.text}
          </div>
        )}
        <div>
          <strong style={{ fontSize: '0.9rem' }}>Confirmed Coworking Holds (Sample + Yours):</strong>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
            {shared.coworkSlots.map((c, idx) => (
              <span key={idx} className="cm-badge">{c.unit} · {c.date} · {c.slot} ({c.userName})</span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'comm-warehouse-match') {
    return (
      <div className="cm-card" style={{ padding: 20, display: 'grid', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Warehouse size={20} color={cfg.theme.primary} />
          <h3 style={{ margin: 0 }}>{cfg.uniqueFeature.title}</h3>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, alignItems: 'end' }}>
          <div>
            <label className="cm-label" htmlFor="cm-wh-area">Min Area (sq ft)</label>
            <input id="cm-wh-area" type="number" className="cm-input" value={whMinArea} onChange={(e) => setWhMinArea(e.target.value)} />
          </div>
          <div>
            <label className="cm-label" htmlFor="cm-wh-height">Min Clear Height (ft)</label>
            <input id="cm-wh-height" type="number" className="cm-input" value={whMinHeight} onChange={(e) => setWhMinHeight(e.target.value)} />
          </div>
          <div>
            <label className="cm-label" htmlFor="cm-wh-power">Min Power (kVA)</label>
            <input id="cm-wh-power" type="number" className="cm-input" value={whMinPower} onChange={(e) => setWhMinPower(e.target.value)} />
          </div>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, minHeight: 44, cursor: 'pointer' }}>
            <input type="checkbox" checked={whNeedDock} onChange={(e) => setWhNeedDock(e.target.checked)} />
            Require Loading Dock Bays
          </label>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 12 }}>
          {matchedWarehouses.length === 0 ? (
            <div className="cm-alert cm-alert-err">No warehouse matches these minimum specifications. Lower thresholds to inspect options.</div>
          ) : (
            matchedWarehouses.map((w) => (
              <div key={w.id} className="cm-card" style={{ padding: 14, display: 'grid', gap: 8 }}>
                <strong>{w.title}</strong>
                <div style={{ fontSize: '0.85rem', color: cfg.theme.muted }}>
                  {w.areaSqFt.toLocaleString('en-IN')} sq ft · {w.clearHeightFt} ft height · {w.powerKva} kVA · {w.loadingDock ? 'Dock Ready' : 'Ground Ramp'}
                </div>
                <button type="button" className="cm-btn cm-btn-primary" onClick={() => onOpenSpace(w)}>Inspect Spec Sheet</button>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  // Event / Showroom Hourly Calendar
  const activeHall = EVENT_HALLS.find((h) => h.name === evHall) ?? EVENT_HALLS[0];
  const hourlyTotal = activeHall.ratePerHour * Math.max(1, Math.min(10, Number(evHours) || 1));

  return (
    <div className="cm-card" style={{ padding: 20, display: 'grid', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Clock size={20} color={cfg.theme.primary} />
        <h3 style={{ margin: 0 }}>{cfg.uniqueFeature.title}</h3>
      </div>
      <form onSubmit={bookEventHall} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, alignItems: 'end' }}>
        <div>
          <label className="cm-label" htmlFor="cm-ev-hall">Showroom / Hall</label>
          <select id="cm-ev-hall" className="cm-select" value={evHall} onChange={(e) => setEvHall(e.target.value)}>
            {EVENT_HALLS.map((h) => (
              <option key={h.name} value={h.name}>{h.name} (₹{h.ratePerHour.toLocaleString('en-IN')}/hr)</option>
            ))}
          </select>
        </div>
        <div>
          <label className="cm-label" htmlFor="cm-ev-date">Event Date</label>
          <input id="cm-ev-date" type="date" className="cm-input" value={evDate} onChange={(e) => setEvDate(e.target.value)} required />
        </div>
        <div>
          <label className="cm-label" htmlFor="cm-ev-start">Start Hour (24h)</label>
          <select id="cm-ev-start" className="cm-select" value={evStart} onChange={(e) => setEvStart(e.target.value)}>
            {[8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map((hr) => (
              <option key={hr} value={String(hr)}>{hr}:00</option>
            ))}
          </select>
        </div>
        <div>
          <label className="cm-label" htmlFor="cm-ev-hours">Hours (1–10)</label>
          <input id="cm-ev-hours" type="number" min={1} max={10} className="cm-input" value={evHours} onChange={(e) => setEvHours(e.target.value)} />
        </div>
        <div>
          <label className="cm-label" htmlFor="cm-ev-host">Brand / Host Name</label>
          <input id="cm-ev-host" className="cm-input" value={evHost} onChange={(e) => setEvHost(e.target.value)} placeholder="e.g. Atelier Lux" required />
        </div>
        <button type="submit" className="cm-btn cm-btn-primary">Book ₹{hourlyTotal.toLocaleString('en-IN')}</button>
      </form>
      {evMsg && (
        <div className={`cm-alert ${evMsg.ok ? 'cm-alert-ok' : 'cm-alert-err'}`}>
          {evMsg.ok ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />} {evMsg.text}
        </div>
      )}
      <div>
        <strong style={{ fontSize: '0.9rem' }}>Booked Event Windows (Overlap Protected):</strong>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          {shared.eventSlots.map((s, idx) => (
            <span key={idx} className="cm-badge">{s.hall} · {s.date} · {s.startHour}:00–{s.startHour + s.hours}:00 ({s.hostName})</span>
          ))}
        </div>
      </div>
    </div>
  );
};
