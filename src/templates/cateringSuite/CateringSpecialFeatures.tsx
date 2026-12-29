import React, { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Gift, Package, Repeat, Sparkles } from 'lucide-react';
import { CateringDatabase, CateringThemeConfig } from './cateringTypes';

interface Props {
  cfg: CateringThemeConfig;
  db: CateringDatabase;
  onUpdateDb: (next: CateringDatabase) => void;
}

export const CateringSpecialFeatures: React.FC<Props> = ({ cfg, db, onUpdateDb }) => {
  // Flagship Tasting Request
  const [tstName, setTstName] = useState('');
  const [tstDate, setTstDate] = useState('2027-01-22');
  const [tstMsg, setTstMsg] = useState('');

  // Royal Multi-Day Wedding Planner
  const [mehendiPax, setMehendiPax] = useState('120');
  const [sangeetPax, setSangeetPax] = useState('200');
  const [receptionPax, setReceptionPax] = useState('350');
  const [multiMsg, setMultiMsg] = useState('');

  // Corporate Recurring Meals
  const [corpCompany, setCorpCompany] = useState('');
  const [corpCadence, setCorpCadence] = useState('Mon–Fri Daily Lunch');
  const [corpPax, setCorpPax] = useState('60');
  const [corpMsg, setCorpMsg] = useState('');

  // Birthday Theme Add-Ons
  const [addons, setAddons] = useState<string[]>(['Balloon Arch (+₹4,500)']);
  const [bdayMsg, setBdayMsg] = useState('');

  // Home Function Per-Plate Meal Boxes
  const [boxType, setBoxType] = useState('Eco Banana-Leaf Meal Box (₹240)');
  const [boxCount, setBoxCount] = useState('45');
  const [boxMsg, setBoxMsg] = useState('');

  const multiTotal = useMemo(() => {
    const m = Math.max(0, Number(mehendiPax) || 0) * 320;
    const s = Math.max(0, Number(sangeetPax) || 0) * 420;
    const r = Math.max(0, Number(receptionPax) || 0) * 520;
    return m + s + r;
  }, [mehendiPax, sangeetPax, receptionPax]);

  const bdayTotal = useMemo(() => {
    return addons.reduce((acc, a) => {
      const m = a.match(/₹([\d,]+)/);
      return acc + (m ? Number(m[1].replace(/,/g, '')) : 0);
    }, 0);
  }, [addons]);

  const boxRate = boxType.includes('240') ? 240 : boxType.includes('320') ? 320 : 190;
  const boxTotal = Math.max(10, Number(boxCount) || 10) * boxRate;

  if (cfg.specialMode === 'royal-multi-day') {
    return (
      <div className="ct-card" style={{ padding: 20, display: 'grid', gap: 14 }}>
        <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}><Calendar size={20} color={cfg.theme.primary} /> {cfg.specialTitle}</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
          <div><label className="ct-label" htmlFor="ct-md-1">Day 1 Mehendi (₹320/pax)</label><input id="ct-md-1" type="number" className="ct-input" value={mehendiPax} onChange={(e) => setMehendiPax(e.target.value)} /></div>
          <div><label className="ct-label" htmlFor="ct-md-2">Day 2 Sangeet (₹420/pax)</label><input id="ct-md-2" type="number" className="ct-input" value={sangeetPax} onChange={(e) => setSangeetPax(e.target.value)} /></div>
          <div><label className="ct-label" htmlFor="ct-md-3">Day 3 Reception (₹520/pax)</label><input id="ct-md-3" type="number" className="ct-input" value={receptionPax} onChange={(e) => setReceptionPax(e.target.value)} /></div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <strong style={{ fontSize: '1.2rem', color: cfg.theme.primary }}>Combined 3-Day Estimate: ₹{multiTotal.toLocaleString('en-IN')}</strong>
          <button type="button" className="ct-btn ct-btn-primary" onClick={() => setMultiMsg(`Saved 3-Day Royal Wedding plan (₹${multiTotal.toLocaleString('en-IN')}).`)}>Lock Multi-Day Plan</button>
        </div>
        {multiMsg && <div className="ct-alert ct-alert-ok"><CheckCircle2 size={16} /> {multiMsg}</div>}
      </div>
    );
  }

  if (cfg.specialMode === 'corporate-recurring') {
    return (
      <div className="ct-card" style={{ padding: 20, display: 'grid', gap: 14 }}>
        <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}><Repeat size={20} color={cfg.theme.primary} /> {cfg.specialTitle}</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12 }}>
          <div><label className="ct-label" htmlFor="ct-cr-co">Company Name</label><input id="ct-cr-co" className="ct-input" value={corpCompany} onChange={(e) => setCorpCompany(e.target.value)} placeholder="e.g. Acme Tech" /></div>
          <div><label className="ct-label" htmlFor="ct-cr-cad">Cadence</label><select id="ct-cr-cad" className="ct-select" value={corpCadence} onChange={(e) => setCorpCadence(e.target.value)}><option>Mon–Fri Daily Lunch</option><option>Twice Weekly Executive Meals</option><option>Friday Townhall Buffet</option></select></div>
          <div><label className="ct-label" htmlFor="ct-cr-pax">Daily Plates (₹240/plate)</label><input id="ct-cr-pax" type="number" className="ct-input" value={corpPax} onChange={(e) => setCorpPax(e.target.value)} /></div>
        </div>
        <button type="button" className="ct-btn ct-btn-primary" style={{ width: 'fit-content' }} onClick={() => setCorpMsg(`Recurring schedule queued for ${corpCompany || 'Team'} (${corpCadence}, ${corpPax} plates/day).`)}>Schedule Recurring Order (Demo)</button>
        {corpMsg && <div className="ct-alert ct-alert-ok"><CheckCircle2 size={16} /> {corpMsg}</div>}
      </div>
    );
  }

  if (cfg.specialMode === 'birthday-themes') {
    const opts = ['Balloon Arch (+₹4,500)', 'Live Waffle Bar (+₹5,500)', 'Candy & Macaron Cart (+₹6,000)', 'Return Gift Hampers (+₹3,500)'];
    return (
      <div className="ct-card" style={{ padding: 20, display: 'grid', gap: 14 }}>
        <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}><Gift size={20} color={cfg.theme.primary} /> {cfg.specialTitle}</h3>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {opts.map((o) => {
            const on = addons.includes(o);
            return <button key={o} type="button" className={`ct-btn ${on ? 'ct-btn-primary' : 'ct-btn-outline'}`} onClick={() => setAddons((p) => (on ? p.filter((x) => x !== o) : [...p, o]))}>{o}</button>;
          })}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <strong>Theme Add-Ons Total: ₹{bdayTotal.toLocaleString('en-IN')}</strong>
          <button type="button" className="ct-btn ct-btn-primary" onClick={() => setBdayMsg(`Saved ${addons.length} theme add-ons (₹${bdayTotal.toLocaleString('en-IN')}).`)}>Apply Theme Add-Ons</button>
        </div>
        {bdayMsg && <div className="ct-alert ct-alert-ok"><CheckCircle2 size={16} /> {bdayMsg}</div>}
      </div>
    );
  }

  if (cfg.specialMode === 'home-meal-boxes') {
    return (
      <div className="ct-card" style={{ padding: 20, display: 'grid', gap: 14 }}>
        <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}><Package size={20} color={cfg.theme.primary} /> {cfg.specialTitle}</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
          <div><label className="ct-label" htmlFor="ct-hb-type">Meal Box Type</label><select id="ct-hb-type" className="ct-select" value={boxType} onChange={(e) => setBoxType(e.target.value)}><option>Eco Banana-Leaf Meal Box (₹240)</option><option>Executive Thali Box (₹320)</option><option>Puja Sweet &amp; Farsan Box (₹190)</option></select></div>
          <div><label className="ct-label" htmlFor="ct-hb-cnt">Boxes (min 10)</label><input id="ct-hb-cnt" type="number" min={10} className="ct-input" value={boxCount} onChange={(e) => setBoxCount(e.target.value)} /></div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <strong>Meal Boxes Total: ₹{boxTotal.toLocaleString('en-IN')}</strong>
          <button type="button" className="ct-btn ct-btn-primary" onClick={() => setBoxMsg(`Reserved ${boxCount} × ${boxType.split(' (')[0]} (₹${boxTotal.toLocaleString('en-IN')}).`)}>Reserve Meal Boxes</button>
        </div>
        {boxMsg && <div className="ct-alert ct-alert-ok"><CheckCircle2 size={16} /> {boxMsg}</div>}
      </div>
    );
  }

  return (
    <div className="ct-card" style={{ padding: 20, display: 'grid', gap: 14 }}>
      <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}><Sparkles size={20} color={cfg.theme.primary} /> {cfg.specialTitle}</h3>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (tstName.trim().length < 2) return;
          onUpdateDb({ ...db, tastingRequests: [...db.tastingRequests, { id: `TST-${Date.now()}`, customerName: tstName.trim(), date: tstDate, guests: 4, notes: 'Menu Tasting', status: 'Scheduled (Demo)' }] });
          setTstMsg(`Tasting session scheduled for ${tstName.trim()} on ${tstDate} (Demo).`);
          setTstName('');
        }}
        style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'end' }}
      >
        <div><label className="ct-label" htmlFor="ct-t-name">Host Name</label><input id="ct-t-name" className="ct-input" value={tstName} onChange={(e) => setTstName(e.target.value)} required /></div>
        <div><label className="ct-label" htmlFor="ct-t-date">Tasting Date</label><input id="ct-t-date" type="date" className="ct-input" value={tstDate} onChange={(e) => setTstDate(e.target.value)} required /></div>
        <button type="submit" className="ct-btn ct-btn-primary">Request Tasting</button>
      </form>
      {tstMsg && <div className="ct-alert ct-alert-ok">{tstMsg}</div>}
      <div style={{ fontSize: '0.86rem', color: cfg.theme.muted }}>
        <strong>Change &amp; Cancellation Rules:</strong> Guest counts can be adjusted up to 72 hours prior. Quotations hold ₹0 received until accepted with a 30% advance.
      </div>
    </div>
  );
};
