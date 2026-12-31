import React, { useState } from 'react';
import { clampText, getTodayIso, isNotPastDate, isValidPhone } from '../shared/templateUtils';
import { calculateEmi, calculateGst, calculateSip, round2 } from './finMath';
import { finCardStyle, FinCalculatorPanel } from './FinSharedComponents';
import { FinTemplateConfig } from './finTypes';

/**
 * Implements all 25 interactive Domain Signature Features (5 Bank + 5 Insurance + 5 Investment + 5 Accounting + 5 Loan).
 * Every interactive mutation persists cleanly in localStorage under per-template keys.
 */
export const FinUniqueFeatureModule: React.FC<{
  cfg: FinTemplateConfig;
  previewMode?: boolean;
  onOpenFull?: () => void;
  seniorLang?: 'en' | 'ta' | 'hi';
  onSetSeniorLang?: (l: 'en' | 'ta' | 'hi') => void;
  seniorLargeText?: boolean;
  onToggleSeniorLarge?: () => void;
}> = ({
  cfg,
  previewMode = false,
  onOpenFull,
  seniorLang = 'en',
  onSetSeniorLang,
  seniorLargeText = false,
  onToggleSeniorLarge,
}) => {
  const { kind, data } = cfg.uniqueFeature;
  const cStyle = finCardStyle(cfg.cardStyle, cfg.theme);
  const storeKey = `th_fin_uniq_${cfg.id}`;

  const [saved, setSaved] = useState<any>(() => {
    try {
      const r = localStorage.getItem(storeKey);
      return r ? JSON.parse(r) : null;
    } catch {
      return null;
    }
  });

  const persist = (patch: any) => {
    setSaved((prev: any) => {
      const merged = { ...(prev || {}), ...patch };
      try { localStorage.setItem(storeKey, JSON.stringify(merged)); } catch {}
      return merged;
    });
  };

  // Shared minor UI inputs across modules
  const [textA, setTextA] = useState('');
  const [textB, setTextB] = useState('');
  const [numA, setNumA] = useState('5000');
  const [err, setErr] = useState<string | null>(null);
  const [citySearch, setCitySearch] = useState('');
  const [quoteIdx, setQuoteIdx] = useState(0);

  // Accounting GST Invoice (T1)
  const [invBase, setInvBase] = useState('1000');
  const [invGst, setInvGst] = useState('18');
  const [invInter, setInvInter] = useState(false);

  // Investment Virtual Trade (T5)
  const [tradeQty, setTradeQty] = useState('10');

  // Loan Eligibility / Prepay (T2 / T5)
  const [income, setIncome] = useState(85000);
  const [existingEmi, setExistingEmi] = useState(12000);
  const [prepayAmt, setPrepayAmt] = useState(15000);

  const Header = (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
      <div>
        <span style={{ fontSize: '0.73rem', fontWeight: 800, textTransform: 'uppercase', color: cfg.theme.primary }}>
          Signature Tool · Sample Data Only
        </span>
        <h3 style={{ margin: '2px 0 0', fontFamily: cfg.theme.headingFont, fontSize: '1.3rem' }}>{cfg.uniqueFeature.title}</h3>
        <p style={{ margin: '4px 0 0', fontSize: '0.84rem', color: cfg.theme.muted }}>{cfg.uniqueFeature.subtitle}</p>
      </div>
      {previewMode && onOpenFull ? (
        <button type="button" onClick={onOpenFull} style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
          Open {cfg.uniqueFeature.navLabel} →
        </button>
      ) : (
        <img src={cfg.images.feature} alt={cfg.uniqueFeature.title} loading="lazy" decoding="async" style={{ width: 150, height: 90, objectFit: 'cover', borderRadius: 10 }} />
      )}
    </div>
  );

  // ==================== BANK (5) ====================
  if (kind === 'bank-spending-insights') {
    const cats: { name: string; spent: number; budget: number }[] = data.categories || [];
    return (
      <div style={cStyle}>
        {Header}
        <div style={{ display: 'grid', gap: 10 }}>
          {cats.map((c) => {
            const pct = Math.min(100, Math.round((c.spent / c.budget) * 100));
            return (
              <div key={c.name} style={{ padding: 10, borderRadius: 8, background: cfg.theme.surfaceAlt }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 700, marginBottom: 4 }}>
                  <span>{c.name}</span><span>₹{c.spent.toLocaleString('en-IN')} / ₹{c.budget.toLocaleString('en-IN')} ({pct}%)</span>
                </div>
                <div style={{ height: 10, borderRadius: 999, background: '#E2E8F0', overflow: 'hidden' }}>
                  <div style={{ width: `${pct}%`, height: '100%', background: pct > 85 ? '#DC2626' : cfg.theme.primary }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (kind === 'bank-savings-goals') {
    const goals: { id: string; title: string; savedAmt: number; target: number }[] = saved?.goals || data.goals || [];
    const boostGoal = (id: string) => {
      const add = Math.max(0, Number(numA) || 0);
      if (add <= 0) return setErr('Enter a positive sample deposit.');
      setErr(null);
      persist({ goals: goals.map((g) => (g.id === id ? { ...g, savedAmt: g.savedAmt + add } : g)) });
    };
    return (
      <div style={cStyle}>
        {Header}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12 }}>
          <label style={{ fontSize: '0.82rem', fontWeight: 700 }}>Top-Up Amount (₹):</label>
          <input type="number" min="1" value={numA} onChange={(e) => setNumA(e.target.value)} style={{ width: 120, padding: 7, borderRadius: 8, border: `1px solid ${cfg.theme.border}` }} />
        </div>
        {err && <div role="alert" style={{ color: '#B91C1C', fontSize: '0.8rem', marginBottom: 8 }}>{err}</div>}
        <div style={{ display: 'grid', gap: 10 }}>
          {goals.map((g) => {
            const pct = Math.min(100, Math.round((g.savedAmt / g.target) * 100));
            return (
              <div key={g.id} style={{ padding: 12, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
                  <strong>{g.title} — ₹{g.savedAmt.toLocaleString('en-IN')} / ₹{g.target.toLocaleString('en-IN')} ({pct}%)</strong>
                  <button type="button" onClick={() => boostGoal(g.id)} style={{ padding: '5px 12px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>+ Add Sample Funds</button>
                </div>
                <div style={{ height: 8, borderRadius: 999, background: '#E2E8F0' }}><div style={{ width: `${pct}%`, height: '100%', background: cfg.theme.primary, borderRadius: 999 }} /></div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (kind === 'bank-card-freeze') {
    const frozen = !!saved?.frozen;
    const dailyLimit = saved?.dailyLimit ?? 50000;
    return (
      <div style={cStyle}>
        {Header}
        <div style={{ padding: 16, borderRadius: 12, background: cfg.theme.surfaceAlt, display: 'grid', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div><strong>Virtual Card •••• 4082 (Sample)</strong><div style={{ fontSize: '0.82rem', color: frozen ? '#B91C1C' : '#065F46', fontWeight: 700 }}>Status: {frozen ? 'FROZEN (Blocked)' : 'ACTIVE'}</div></div>
            <button type="button" onClick={() => persist({ frozen: !frozen })} style={{ padding: '8px 16px', borderRadius: 8, border: 'none', background: frozen ? '#059669' : '#B91C1C', color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
              {frozen ? 'Unfreeze Card' : 'Freeze Card Instantly'}
            </button>
          </div>
          <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
            Daily Spend Limit: <strong>₹{dailyLimit.toLocaleString('en-IN')}</strong>
            <input type="range" min="5000" max="200000" step="5000" value={dailyLimit} onChange={(e) => persist({ dailyLimit: Number(e.target.value) })} style={{ width: '100%', accentColor: cfg.theme.primary }} />
          </label>
        </div>
      </div>
    );
  }

  if (kind === 'bank-bill-scheduler') {
    const bills: { id: string; biller: string; due: string; amt: number; auto: boolean }[] = saved?.bills || data.bills || [];
    const addBill = (e: React.FormEvent) => {
      e.preventDefault();
      if (textA.trim().length < 2) return setErr('Enter biller name.');
      const amt = Number(numA);
      if (!Number.isFinite(amt) || amt <= 0) return setErr('Enter positive bill amount.');
      setErr(null);
      persist({ bills: [{ id: `BL-${Date.now()}`, biller: clampText(textA, 40), due: getTodayIso(), amt, auto: true }, ...bills] });
      setTextA('');
    };
    return (
      <div style={cStyle}>
        {Header}
        <form onSubmit={addBill} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
          <input type="text" placeholder="Utility Biller (e.g. Metro Fiber) *" value={textA} onChange={(e) => setTextA(e.target.value)} style={{ flex: '1 1 160px', padding: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}` }} />
          <input type="number" min="1" placeholder="Amount ₹" value={numA} onChange={(e) => setNumA(e.target.value)} style={{ width: 110, padding: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}` }} />
          <button type="submit" style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>Schedule Auto-Pay</button>
        </form>
        {err && <div role="alert" style={{ color: '#B91C1C', fontSize: '0.8rem', marginBottom: 8 }}>{err}</div>}
        <div style={{ display: 'grid', gap: 8 }}>
          {bills.map((b) => (
            <div key={b.id} style={{ padding: 10, borderRadius: 8, background: cfg.theme.surfaceAlt, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span><strong>{b.biller}</strong> · ₹{b.amt.toLocaleString('en-IN')} (Due {b.due})</span>
              <button type="button" onClick={() => persist({ bills: bills.map((x) => (x.id === b.id ? { ...x, auto: !x.auto } : x)) })} style={{ padding: '5px 10px', borderRadius: 8, border: 'none', background: b.auto ? '#065F46' : '#64748B', color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
                {b.auto ? 'Auto-Pay ON' : 'Paused'}
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'bank-senior-multilang') {
    const labels: Record<'en' | 'ta' | 'hi', { title: string; tip: string; toggle: string }> = {
      en: { title: 'Senior Citizen Accessible Banking Controls', tip: 'Large readable text + dedicated doorstep banking helpline.', toggle: 'Large Text Mode' },
      ta: { title: 'மூத்த குடிமக்கள் எளிய வங்கி சேவை', tip: 'பெரிய எழுத்து வசதி மற்றும் எளிய ஓய்வூதிய விவரம்.', toggle: 'பெரிய எழுத்து முறை' },
      hi: { title: 'वरिष्ठ नागरिक सरल बैंकिंग सुविधा', tip: 'बड़े अक्षर मोड और समर्पित पेंशन सहायता डेस्क।', toggle: 'बड़े अक्षर मोड' },
    };
    const l = labels[seniorLang];
    return (
      <div style={cStyle}>
        {Header}
        <div style={{ padding: 16, borderRadius: 12, background: cfg.theme.surfaceAlt, display: 'grid', gap: 12 }}>
          <strong style={{ fontSize: seniorLargeText ? '1.25rem' : '1rem' }}>{l.title}</strong>
          <p style={{ margin: 0, fontSize: seniorLargeText ? '1.08rem' : '0.88rem', color: cfg.theme.muted }}>{l.tip}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {(['en', 'ta', 'hi'] as const).map((code) => (
              <button key={code} type="button" onClick={() => onSetSeniorLang?.(code)} style={{ padding: '8px 14px', borderRadius: 999, border: `1px solid ${cfg.theme.primary}`, background: seniorLang === code ? cfg.theme.primary : '#FFFFFF', color: seniorLang === code ? '#FFFFFF' : cfg.theme.text, fontWeight: 700, cursor: 'pointer' }}>
                {code === 'en' ? 'English' : code === 'ta' ? 'தமிழ்' : 'हिन्दी'}
              </button>
            ))}
            <button type="button" onClick={onToggleSeniorLarge} style={{ padding: '8px 14px', borderRadius: 999, border: 'none', background: seniorLargeText ? '#065F46' : '#0F172A', color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
              {l.toggle}: {seniorLargeText ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== INSURANCE (5) ====================
  if (kind === 'ins-premium-estimator') {
    return <FinCalculatorPanel cfg={{ ...cfg, calculatorMode: 'premium' }} />;
  }

  if (kind === 'ins-plan-compare') {
    const plans: { name: string; cover: string; premYr: string; perks: string }[] = data.plans || [];
    const chosen = saved?.chosenPlan || plans[0]?.name;
    return (
      <div style={cStyle}>
        {Header}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))', gap: 12 }}>
          {plans.map((pl) => (
            <div key={pl.name} style={{ padding: 14, borderRadius: 10, border: `2px solid ${chosen === pl.name ? cfg.theme.primary : cfg.theme.border}`, background: cfg.theme.surfaceAlt }}>
              <div style={{ fontWeight: 800, color: cfg.theme.primary }}>{pl.name}</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 800, margin: '4px 0' }}>{pl.premYr}</div>
              <div style={{ fontSize: '0.82rem', color: cfg.theme.muted, marginBottom: 10 }}>Cover {pl.cover} · {pl.perks}</div>
              <button type="button" onClick={() => persist({ chosenPlan: pl.name })} style={{ width: '100%', padding: 8, borderRadius: 8, border: 'none', background: chosen === pl.name ? '#065F46' : cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
                {chosen === pl.name ? '✓ Selected Plan' : 'Select Plan'}
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'ins-claim-tracker') {
    const claims: { id: string; policy: string; doc: string; status: string }[] = saved?.claims || data.claims || [];
    const fileClaim = (e: React.FormEvent) => {
      e.preventDefault();
      if (textA.trim().length < 4) return setErr('Describe claim incident (min 4 chars).');
      setErr(null);
      persist({ claims: [{ id: `CLM-${Math.floor(100 + Math.random() * 899)}`, policy: clampText(textA, 60), doc: textB || 'sample_bill.pdf', status: 'Document Uploaded · Adjuster Review (Demo)' }, ...claims] });
      setTextA('');
    };
    return (
      <div style={cStyle}>
        {Header}
        <form onSubmit={fileClaim} style={{ display: 'grid', gap: 8, marginBottom: 12 }}>
          <input type="text" placeholder="Claim Reason (e.g. Windshield Repair) *" value={textA} onChange={(e) => setTextA(e.target.value)} style={{ padding: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}` }} />
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <input type="file" onChange={(e) => setTextB(e.target.files?.[0]?.name || 'claim_doc.pdf')} />
            <button type="submit" style={{ marginLeft: 'auto', padding: '8px 14px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>Submit Claim (Demo)</button>
          </div>
          {err && <div role="alert" style={{ color: '#B91C1C', fontSize: '0.8rem' }}>{err}</div>}
        </form>
        <div style={{ display: 'grid', gap: 8 }}>
          {claims.map((c) => (
            <div key={c.id} style={{ padding: 10, borderRadius: 8, background: cfg.theme.surfaceAlt, fontSize: '0.84rem' }}>
              <strong>{c.id}:</strong> {c.policy} ({c.doc}) — <strong style={{ color: '#065F46' }}>{c.status}</strong>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'ins-family-planner') {
    const members: string[] = saved?.members || ['Self (Primary)', 'Spouse'];
    const toggleM = (m: string) => {
      const next = members.includes(m) ? members.filter((x) => x !== m) : [...members, m];
      persist({ members: next });
    };
    const estCover = members.length * 10;
    return (
      <div style={cStyle}>
        {Header}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
          {['Self (Primary)', 'Spouse', 'Child 1', 'Senior Parent 1', 'Senior Parent 2'].map((m) => (
            <button key={m} type="button" onClick={() => toggleM(m)} style={{ padding: '7px 12px', borderRadius: 999, border: `1px solid ${cfg.theme.primary}`, background: members.includes(m) ? cfg.theme.primary : '#FFFFFF', color: members.includes(m) ? '#FFFFFF' : cfg.theme.text, fontWeight: 700, cursor: 'pointer' }}>
              {members.includes(m) ? '✓ ' : '+ '}{m}
            </button>
          ))}
        </div>
        <div style={{ padding: 12, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
          Recommended Family Floater Cover (Sample): <strong>₹{estCover} Lakhs</strong> ({members.length} members)
        </div>
      </div>
    );
  }

  if (kind === 'ins-cashless-finder') {
    const spots: { name: string; city: string; type: string }[] = data.network || [];
    const filtered = spots.filter((s) => !citySearch.trim() || s.city.toLowerCase().includes(citySearch.toLowerCase()) || s.name.toLowerCase().includes(citySearch.toLowerCase()));
    return (
      <div style={cStyle}>
        {Header}
        <input type="text" placeholder="Search city or hospital/garage..." value={citySearch} onChange={(e) => setCitySearch(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, marginBottom: 12 }} />
        <div style={{ display: 'grid', gap: 8 }}>
          {filtered.map((s) => (
            <div key={s.name} style={{ padding: 10, borderRadius: 8, background: cfg.theme.surfaceAlt, fontSize: '0.84rem' }}>
              <strong>{s.name}</strong> ({s.city}) · <span style={{ color: cfg.theme.primary }}>{s.type}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ==================== INVESTMENT (5) ====================
  if (kind === 'inv-sip-calc') {
    return <FinCalculatorPanel cfg={{ ...cfg, calculatorMode: 'sip' }} />;
  }

  if (kind === 'inv-goal-planner') {
    const targetAmt = Math.max(10000, Number(numA) || 500000);
    const months = 36;
    const reqMonthly = round2(targetAmt / (((Math.pow(1.01, months) - 1) / 0.01) * 1.01));
    return (
      <div style={cStyle}>
        {Header}
        <div style={{ display: 'grid', gap: 10 }}>
          <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>Target Goal Corpus in 36 Months (₹ @ 12% Sample):
            <input type="number" min="10000" value={numA} onChange={(e) => setNumA(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, marginTop: 4 }} />
          </label>
          <div style={{ padding: 12, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
            Required Monthly Sample SIP: <strong style={{ fontSize: '1.2rem', color: cfg.theme.primary }}>₹{reqMonthly.toLocaleString('en-IN')} / mo</strong>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'inv-portfolio-chart') {
    const slices: { asset: string; pct: number; color: string }[] = data.allocation || [];
    return (
      <div style={cStyle}>
        {Header}
        <div style={{ display: 'grid', gap: 10 }}>
          {slices.map((s) => (
            <div key={s.asset}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 700 }}><span>{s.asset}</span><span>{s.pct}%</span></div>
              <div style={{ height: 12, borderRadius: 999, background: '#E2E8F0', overflow: 'hidden' }}><div style={{ width: `${s.pct}%`, height: '100%', background: s.color }} /></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'inv-fund-compare') {
    const funds: { name: string; cagr3y: string; expense: string; risk: string }[] = data.funds || [];
    return (
      <div style={{ ...cStyle, overflowX: 'auto' }}>
        {Header}
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem', minWidth: 420 }}>
          <thead><tr style={{ borderBottom: `2px solid ${cfg.theme.border}`, textAlign: 'left', color: cfg.theme.muted }}><th style={{ padding: 8 }}>Sample Fund</th><th style={{ padding: 8 }}>3Y Return (Sample)</th><th style={{ padding: 8 }}>Expense Ratio</th><th style={{ padding: 8 }}>Risk</th></tr></thead>
          <tbody>
            {funds.map((f) => (
              <tr key={f.name} style={{ borderBottom: `1px solid ${cfg.theme.border}` }}>
                <td style={{ padding: 8, fontWeight: 700 }}>{f.name}</td><td style={{ padding: 8, color: '#065F46', fontWeight: 700 }}>{f.cagr3y}</td><td style={{ padding: 8 }}>{f.expense}</td><td style={{ padding: 8 }}>{f.risk}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (kind === 'inv-virtual-trading') {
    const cash = saved?.cash ?? 100000;
    const holdings: Record<string, number> = saved?.holdings || { 'NIFTY-DEMO': 10 };
    const price = 240;
    const placeTrade = (side: 'BUY' | 'SELL') => {
      const q = Math.round(Number(tradeQty) || 0);
      if (q <= 0) return setErr('Enter positive quantity.');
      const cost = q * price;
      if (side === 'BUY' && cost > cash) return setErr('Insufficient virtual demo cash.');
      if (side === 'SELL' && q > (holdings['NIFTY-DEMO'] || 0)) return setErr('Insufficient demo units to sell.');
      setErr(null);
      persist({
        cash: side === 'BUY' ? cash - cost : cash + cost,
        holdings: { 'NIFTY-DEMO': (holdings['NIFTY-DEMO'] || 0) + (side === 'BUY' ? q : -q) },
      });
    };
    return (
      <div style={cStyle}>
        {Header}
        <div style={{ padding: 12, borderRadius: 10, background: cfg.theme.surfaceAlt, marginBottom: 12 }}>
          Virtual Balance: <strong>₹{cash.toLocaleString('en-IN')}</strong> · Holding NIFTY-DEMO: <strong>{holdings['NIFTY-DEMO'] || 0} units</strong> (@ ₹{price} Sample)
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <input type="number" min="1" value={tradeQty} onChange={(e) => setTradeQty(e.target.value)} style={{ width: 90, padding: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}` }} />
          <button type="button" onClick={() => placeTrade('BUY')} style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: '#059669', color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>Buy (Virtual)</button>
          <button type="button" onClick={() => placeTrade('SELL')} style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: '#B91C1C', color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>Sell (Virtual)</button>
        </div>
        {err && <div role="alert" style={{ color: '#B91C1C', fontSize: '0.8rem', marginTop: 8 }}>{err}</div>}
      </div>
    );
  }

  // ==================== ACCOUNTING (5) ====================
  if (kind === 'acc-gst-invoice') {
    const b = Math.max(0, Number(invBase) || 0);
    const r = Math.max(0, Number(invGst) || 0);
    const res = calculateGst(b, r, invInter);
    return (
      <div style={cStyle}>
        {Header}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10, marginBottom: 12 }}>
          <label style={{ fontSize: '0.8rem', fontWeight: 700 }}>Taxable Value (₹)
            <input type="number" min="0" value={invBase} onChange={(e) => setInvBase(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, marginTop: 4 }} />
          </label>
          <label style={{ fontSize: '0.8rem', fontWeight: 700 }}>GST %
            <select value={invGst} onChange={(e) => setInvGst(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, marginTop: 4 }}>
              <option value="5">5%</option><option value="12">12%</option><option value="18">18%</option><option value="28">28%</option>
            </select>
          </label>
          <label style={{ fontSize: '0.8rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6, marginTop: 18 }}>
            <input type="checkbox" checked={invInter} onChange={(e) => setInvInter(e.target.checked)} /> Inter-State (IGST)
          </label>
        </div>
        <div style={{ padding: 12, borderRadius: 10, background: cfg.theme.surfaceAlt, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <span>CGST: <strong>₹{res.cgst}</strong></span>
          <span>SGST: <strong>₹{res.sgst}</strong></span>
          <span>IGST: <strong>₹{res.igst}</strong></span>
          <span style={{ color: cfg.theme.primary }}>Invoice Total: <strong>₹{res.total}</strong></span>
        </div>
      </div>
    );
  }

  if (kind === 'acc-quote-to-sales') {
    const quotes: { id: string; customer: string; total: number; converted: boolean }[] = saved?.quotes || [
      { id: 'QT-101', customer: 'Apex Retail Traders (Sample)', total: 28500, converted: false },
      { id: 'QT-102', customer: 'NorthStar Foods (Sample)', total: 14200, converted: false },
    ];
    const q = quotes[quoteIdx] || quotes[0];
    const convert = (id: string) => {
      persist({ quotes: quotes.map((x) => (x.id === id ? { ...x, converted: true } : x)) });
    };
    return (
      <div style={cStyle}>
        {Header}
        <p style={{ fontSize: '0.8rem', color: cfg.theme.muted, marginTop: 0 }}>Note: Quotations never display a Received Amount until converted into a Sales Invoice.</p>
        <div style={{ display: 'grid', gap: 8 }}>
          {quotes.map((qt, idx) => (
            <div key={qt.id} onClick={() => setQuoteIdx(idx)} style={{ padding: 12, borderRadius: 10, background: cfg.theme.surfaceAlt, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <div>
                <strong>{qt.id} · {qt.customer}</strong> — Quoted ₹{qt.total.toLocaleString('en-IN')}<br />
                <span style={{ fontSize: '0.78rem', color: qt.converted ? '#065F46' : cfg.theme.muted }}>
                  {qt.converted ? `Converted to Sales Invoice INV-${qt.id} · Received: ₹0 (Unpaid Invoice)` : 'Status: Quotation Draft (No received amount)'}
                </span>
              </div>
              {!qt.converted && (
                <button type="button" onClick={() => convert(qt.id)} style={{ padding: '7px 12px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
                  Convert to Sales Invoice
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'acc-stock-alerts') {
    const stock: { sku: string; qty: number; min: number }[] = saved?.stock || data.stock || [];
    const restock = (sku: string) => {
      persist({ stock: stock.map((s) => (s.sku === sku ? { ...s, qty: s.qty + 25 } : s)) });
    };
    return (
      <div style={cStyle}>
        {Header}
        <div style={{ display: 'grid', gap: 8 }}>
          {stock.map((s) => {
            const low = s.qty < s.min;
            return (
              <div key={s.sku} style={{ padding: 10, borderRadius: 8, border: `1px solid ${low ? '#DC2626' : cfg.theme.border}`, background: low ? '#FEF2F2' : cfg.theme.surfaceAlt, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <span><strong>{s.sku}</strong> — Stock: <strong>{s.qty}</strong> (Min {s.min}) {low ? '⚠ LOW STOCK' : '✓ Healthy'}</span>
                <button type="button" onClick={() => restock(s.sku)} style={{ padding: '6px 12px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>+25 Restock (Demo)</button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (kind === 'acc-pnl-dashboard') {
    const rev = 485000;
    const exp = 294000;
    const net = rev - exp;
    return (
      <div style={cStyle}>
        {Header}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12 }}>
          <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt }}><div style={{ fontSize: '0.76rem', color: cfg.theme.muted }}>Sample Revenue</div><strong style={{ fontSize: '1.3rem' }}>₹{rev.toLocaleString('en-IN')}</strong></div>
          <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt }}><div style={{ fontSize: '0.76rem', color: cfg.theme.muted }}>Operating Expenses</div><strong style={{ fontSize: '1.3rem', color: '#B91C1C' }}>₹{exp.toLocaleString('en-IN')}</strong></div>
          <div style={{ padding: 14, borderRadius: 10, background: '#DCFCE7' }}><div style={{ fontSize: '0.76rem', color: '#14532D' }}>Net Profit (Sample)</div><strong style={{ fontSize: '1.3rem', color: '#14532D' }}>₹{net.toLocaleString('en-IN')}</strong></div>
        </div>
      </div>
    );
  }

  if (kind === 'acc-due-reminders') {
    const dues: { id: string; client: string; amt: number; pinged: boolean }[] = saved?.dues || [
      { id: 'INV-881', client: 'Metro Traders (Sample)', amt: 18500, pinged: false },
      { id: 'INV-884', client: 'Orion Packaging (Sample)', amt: 9400, pinged: false },
    ];
    return (
      <div style={cStyle}>
        {Header}
        <div style={{ display: 'grid', gap: 8 }}>
          {dues.map((d) => (
            <div key={d.id} style={{ padding: 10, borderRadius: 8, background: cfg.theme.surfaceAlt, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <span><strong>{d.id} · {d.client}</strong> — Overdue ₹{d.amt.toLocaleString('en-IN')}</span>
              <button type="button" onClick={() => persist({ dues: dues.map((x) => (x.id === d.id ? { ...x, pinged: true } : x)) })} style={{ padding: '6px 12px', borderRadius: 8, border: 'none', background: d.pinged ? '#065F46' : cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
                {d.pinged ? '✓ Reminder Sent (Demo)' : 'Send Due Reminder'}
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ==================== LOAN (5) ====================
  if (kind === 'loan-emi-schedule') {
    return <FinCalculatorPanel cfg={{ ...cfg, calculatorMode: 'emi' }} />;
  }

  if (kind === 'loan-eligibility') {
    const netCap = Math.max(0, income * 0.5 - existingEmi);
    const estLoan = Math.round(netCap * 100); // simple sample multiplier
    return (
      <div style={cStyle}>
        {Header}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 12 }}>
          <label style={{ fontSize: '0.82rem', fontWeight: 700 }}>Monthly Net Income (₹)
            <input type="number" min="0" value={income} onChange={(e) => setIncome(Math.max(0, Number(e.target.value)))} style={{ width: '100%', padding: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, marginTop: 4 }} />
          </label>
          <label style={{ fontSize: '0.82rem', fontWeight: 700 }}>Existing Monthly EMIs (₹)
            <input type="number" min="0" value={existingEmi} onChange={(e) => setExistingEmi(Math.max(0, Number(e.target.value)))} style={{ width: '100%', padding: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, marginTop: 4 }} />
          </label>
        </div>
        <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
          Estimated Sample Loan Eligibility: <strong style={{ fontSize: '1.25rem', color: cfg.theme.primary }}>₹{estLoan.toLocaleString('en-IN')}</strong> (Not a binding sanction)
        </div>
      </div>
    );
  }

  if (kind === 'loan-compare') {
    const loans: { type: string; rate: string; tenure: string; fee: string }[] = data.loans || [];
    return (
      <div style={{ ...cStyle, overflowX: 'auto' }}>
        {Header}
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem', minWidth: 420 }}>
          <thead><tr style={{ borderBottom: `2px solid ${cfg.theme.border}`, textAlign: 'left', color: cfg.theme.muted }}><th style={{ padding: 8 }}>Loan Type</th><th style={{ padding: 8 }}>Sample Rate</th><th style={{ padding: 8 }}>Max Tenure</th><th style={{ padding: 8 }}>Processing Fee</th></tr></thead>
          <tbody>
            {loans.map((l) => (
              <tr key={l.type} style={{ borderBottom: `1px solid ${cfg.theme.border}` }}>
                <td style={{ padding: 8, fontWeight: 700 }}>{l.type}</td><td style={{ padding: 8, color: cfg.theme.primary, fontWeight: 700 }}>{l.rate}</td><td style={{ padding: 8 }}>{l.tenure}</td><td style={{ padding: 8 }}>{l.fee}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (kind === 'loan-doc-upload') {
    const docs: { id: string; label: string; file: string | null }[] = saved?.docs || [
      { id: 'd1', label: 'Sample Identity Proof (Placeholder Only)', file: null },
      { id: 'd2', label: 'Sample Income Statement PDF', file: null },
    ];
    return (
      <div style={cStyle}>
        {Header}
        <p style={{ fontSize: '0.78rem', color: '#92400E', background: '#FEF3C7', padding: 8, borderRadius: 8 }}>Demo Only: Do NOT upload real Aadhaar, PAN, or confidential bank files.</p>
        <div style={{ display: 'grid', gap: 8 }}>
          {docs.map((d) => (
            <div key={d.id} style={{ padding: 10, borderRadius: 8, background: cfg.theme.surfaceAlt, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <span><strong>{d.label}</strong> {d.file ? `— ✓ ${d.file}` : '(Pending)'}</span>
              <input type="file" onChange={(e) => persist({ docs: docs.map((x) => (x.id === d.id ? { ...x, file: e.target.files?.[0]?.name || 'sample_doc.pdf' } : x)) })} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Loan T5: Prepayment Savings Calculator
  const baseRes = calculateEmi(500000, 10.5, 60);
  const reducedPrincipal = Math.max(0, 500000 - prepayAmt);
  const prepayRes = calculateEmi(reducedPrincipal, 10.5, 60);
  const interestSaved = round2(Math.max(0, baseRes.totalInterest - prepayRes.totalInterest));

  return (
    <div style={cStyle}>
      {Header}
      <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, marginBottom: 10 }}>
        Lump-Sum Prepayment on ₹5,00,000 Sample Loan (10.5% · 60 mo): <strong>₹{prepayAmt.toLocaleString('en-IN')}</strong>
        <input type="range" min="0" max="200000" step="5000" value={prepayAmt} onChange={(e) => setPrepayAmt(Number(e.target.value))} style={{ width: '100%', accentColor: cfg.theme.primary }} />
      </label>
      <div style={{ padding: 12, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
        Estimated Sample Interest Saved: <strong style={{ fontSize: '1.25rem', color: '#065F46' }}>₹{interestSaved.toLocaleString('en-IN')}</strong>
      </div>
    </div>
  );
};
