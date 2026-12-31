import React, { useState } from 'react';
import { clampText, isValidEmail, isValidPhone } from '../shared/templateUtils';
import { buildEmiSchedule, calculateEmi, calculateGst, calculateSip, round2 } from './finMath';
import { FinPageId, FinProductItem, FinTemplateConfig } from './finTypes';

export function finCardStyle(
  variant: FinTemplateConfig['cardStyle'],
  theme: FinTemplateConfig['theme']
): React.CSSProperties {
  const base: React.CSSProperties = {
    background: theme.surface,
    color: theme.text,
    padding: 18,
    borderRadius: `${theme.radius}px`,
  };
  switch (variant) {
    case 'compact':
      return { ...base, padding: 14, border: `1px solid ${theme.border}`, boxShadow: '0 2px 8px rgba(15,23,42,0.05)' };
    case 'hairline':
      return { ...base, border: `1px solid ${theme.border}`, borderRadius: '4px' };
    case 'elevated':
      return { ...base, border: `1px solid ${theme.border}`, boxShadow: '0 14px 30px -10px rgba(15,23,42,0.14)' };
    case 'pill':
      return { ...base, borderRadius: '20px', border: `2px solid ${theme.border}`, background: theme.surfaceAlt };
    case 'classic':
    default:
      return { ...base, border: `1px solid ${theme.border}`, borderTop: `4px solid ${theme.primary}` };
  }
}

export const FinHero: React.FC<{
  cfg: FinTemplateConfig;
  largeText?: boolean;
  heroTitleOverride?: string;
  heroSubOverride?: string;
  onCta: () => void;
}> = ({ cfg, largeText, heroTitleOverride, heroSubOverride, onCta }) => {
  const title = heroTitleOverride || cfg.heroTitle;
  const sub = heroSubOverride || cfg.heroSubtitle;
  const btnStyle: React.CSSProperties = {
    padding: largeText ? '14px 24px' : '11px 20px',
    borderRadius: `${Math.min(12, cfg.theme.radius)}px`,
    border: 'none',
    background: cfg.theme.accent,
    color: '#0F172A',
    fontWeight: 800,
    fontSize: largeText ? '1.05rem' : '0.92rem',
    cursor: 'pointer',
    fontFamily: 'inherit',
  };

  if (cfg.heroLayout === 'editorial') {
    return (
      <section style={{ background: cfg.theme.heroBg, color: cfg.theme.heroText, padding: '40px 18px 34px' }}>
        <div style={{ maxWidth: 960, margin: '0 auto', textAlign: 'center' }}>
          <span style={{ display: 'inline-block', padding: '5px 12px', borderRadius: 999, background: 'rgba(255,255,255,0.14)', color: cfg.theme.heroText, fontSize: '0.74rem', fontWeight: 800, marginBottom: 12 }}>
            {cfg.trustBadge}
          </span>
          <h1 style={{ margin: '0 auto 12px', maxWidth: 780, fontFamily: cfg.theme.headingFont, fontSize: largeText ? 'clamp(2.1rem, 4vw, 3.1rem)' : 'clamp(1.8rem, 3.6vw, 2.75rem)', lineHeight: 1.14, color: cfg.theme.heroText }}>
            {title}
          </h1>
          <p style={{ margin: '0 auto 20px', maxWidth: 640, fontSize: largeText ? '1.12rem' : '0.98rem', lineHeight: 1.6, opacity: 0.92, color: cfg.theme.heroText }}>
            {sub}
          </p>
          <div style={{ marginBottom: 20 }}>
            <button type="button" onClick={onCta} style={btnStyle}>{cfg.heroCtaLabel}</button>
          </div>
          <img src={cfg.images.hero} alt={`${cfg.brandName} hero`} style={{ width: '100%', height: 245, objectFit: 'cover', borderRadius: `${cfg.theme.radius}px`, border: '2px solid rgba(255,255,255,0.2)' }} />
        </div>
      </section>
    );
  }

  return (
    <section style={{ background: cfg.theme.heroBg, color: cfg.theme.heroText, padding: '38px 18px' }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: 24, alignItems: 'center' }}>
        <div>
          <span style={{ display: 'inline-block', padding: '5px 12px', borderRadius: 999, background: 'rgba(255,255,255,0.14)', color: cfg.theme.heroText, fontSize: '0.74rem', fontWeight: 800, marginBottom: 12 }}>
            {cfg.trustBadge}
          </span>
          <h1 style={{ margin: '0 0 12px', fontFamily: cfg.theme.headingFont, fontSize: largeText ? 'clamp(2.1rem, 4vw, 3rem)' : 'clamp(1.8rem, 3.5vw, 2.7rem)', lineHeight: 1.14, color: cfg.theme.heroText }}>
            {title}
          </h1>
          <p style={{ margin: '0 0 18px', fontSize: largeText ? '1.12rem' : '0.96rem', lineHeight: 1.6, opacity: 0.92, color: cfg.theme.heroText }}>
            {sub}
          </p>
          <button type="button" onClick={onCta} style={btnStyle}>{cfg.heroCtaLabel}</button>
        </div>
        <img src={cfg.images.hero} alt={`${cfg.brandName} illustration`} style={{ width: '100%', height: 270, objectFit: 'cover', borderRadius: `${cfg.theme.radius}px`, border: '2px solid rgba(255,255,255,0.22)' }} />
      </div>
    </section>
  );
};

export const FinCalculatorPanel: React.FC<{
  cfg: FinTemplateConfig;
  compact?: boolean;
  onOpenFull?: () => void;
}> = ({ cfg, compact = false, onOpenFull }) => {
  const cStyle = finCardStyle(cfg.cardStyle, cfg.theme);
  const mode = cfg.calculatorMode;

  // EMI state (default 100000 @ 12% / 12m => 8884.88)
  const [principalStr, setPrincipalStr] = useState('100000');
  const [rateStr, setRateStr] = useState('12');
  const [monthsStr, setMonthsStr] = useState('12');

  // SIP state (default 5000 @ 12% / 12m startOfMonth => 64046.64)
  const [sipAmtStr, setSipAmtStr] = useState('5000');
  const [sipRateStr, setSipRateStr] = useState('12');
  const [sipMonthsStr, setSipMonthsStr] = useState('12');
  const [startOfMonth, setStartOfMonth] = useState(true);

  // GST state (default 1000 @ 18% => CGST 90 + SGST 90, total 1180)
  const [gstBaseStr, setGstBaseStr] = useState('1000');
  const [gstRateStr, setGstRateStr] = useState('18');
  const [interState, setInterState] = useState(false);

  // Premium Estimator state
  const [coverLakhs, setCoverLakhs] = useState(25);
  const [ageGroup, setAgeGroup] = useState<'18-30' | '31-45' | '46-60'>('31-45');

  const parseSafe = (v: string, max = 100_000_000): { val: number; err: string | null } => {
    if (v.trim() === '') return { val: 0, err: 'Enter a numeric value (empty defaulted to 0).' };
    const n = Number(v);
    if (!Number.isFinite(n) || n < 0) return { val: 0, err: 'Negative or invalid numbers are not allowed.' };
    if (n > max) return { val: max, err: `Capped at sample limit ₹${max.toLocaleString('en-IN')}.` };
    return { val: n, err: null };
  };

  if (mode === 'sip') {
    const a = parseSafe(sipAmtStr, 10_000_000);
    const r = parseSafe(sipRateStr, 50);
    const m = parseSafe(sipMonthsStr, 480);
    const res = calculateSip(a.val, r.val, Math.max(1, m.val), startOfMonth);
    const warn = a.err || r.err || m.err;

    return (
      <div style={cStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
          <div>
            <span style={{ fontSize: '0.73rem', fontWeight: 800, color: cfg.theme.primary }}>SAMPLE SIP ESTIMATOR · NOT FINANCIAL ADVICE</span>
            <h3 style={{ margin: '2px 0 0', fontFamily: cfg.theme.headingFont }}>{cfg.calculatorTitle}</h3>
          </div>
          {compact && onOpenFull && (
            <button type="button" onClick={onOpenFull} style={{ padding: '7px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.primary}`, background: 'transparent', color: cfg.theme.primary, fontWeight: 700, cursor: 'pointer' }}>
              Full Calculator →
            </button>
          )}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 170px), 1fr))', gap: 10, marginBottom: 12 }}>
          <label style={{ fontSize: '0.8rem', fontWeight: 700 }}>Monthly SIP (₹)
            <input type="number" min="0" value={sipAmtStr} onChange={(e) => setSipAmtStr(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text, marginTop: 4 }} />
          </label>
          <label style={{ fontSize: '0.8rem', fontWeight: 700 }}>Expected Annual %
            <input type="number" min="0" max="50" step="0.5" value={sipRateStr} onChange={(e) => setSipRateStr(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text, marginTop: 4 }} />
          </label>
          <label style={{ fontSize: '0.8rem', fontWeight: 700 }}>Months
            <input type="number" min="1" max="480" value={sipMonthsStr} onChange={(e) => setSipMonthsStr(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text, marginTop: 4 }} />
          </label>
          <label style={{ fontSize: '0.8rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6, marginTop: 18 }}>
            <input type="checkbox" checked={startOfMonth} onChange={(e) => setStartOfMonth(e.target.checked)} />
            Start of Month Deposit
          </label>
        </div>
        {warn && <div role="alert" style={{ padding: 8, marginBottom: 10, borderRadius: 8, background: '#FEF3C7', color: '#92400E', fontSize: '0.8rem', fontWeight: 600 }}>{warn}</div>}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10, padding: 12, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
          <div><div style={{ fontSize: '0.75rem', color: cfg.theme.muted }}>Total Invested</div><strong style={{ fontSize: '1.1rem' }}>₹{res.invested.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong></div>
          <div><div style={{ fontSize: '0.75rem', color: cfg.theme.muted }}>Sample Gain</div><strong style={{ fontSize: '1.1rem', color: '#065F46' }}>₹{res.estimatedGain.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong></div>
          <div><div style={{ fontSize: '0.75rem', color: cfg.theme.muted }}>Estimated Maturity</div><strong data-testid="sip-fv" style={{ fontSize: '1.2rem', color: cfg.theme.primary }}>₹{res.futureValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong></div>
        </div>
      </div>
    );
  }

  if (mode === 'gst') {
    const b = parseSafe(gstBaseStr, 100_000_000);
    const r = parseSafe(gstRateStr, 40);
    const res = calculateGst(b.val, r.val, interState);
    const warn = b.err || r.err;

    return (
      <div style={cStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
          <div>
            <span style={{ fontSize: '0.73rem', fontWeight: 800, color: cfg.theme.primary }}>SAMPLE GST TAX ENGINE</span>
            <h3 style={{ margin: '2px 0 0', fontFamily: cfg.theme.headingFont }}>{cfg.calculatorTitle}</h3>
          </div>
          {compact && onOpenFull && (
            <button type="button" onClick={onOpenFull} style={{ padding: '7px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.primary}`, background: 'transparent', color: cfg.theme.primary, fontWeight: 700, cursor: 'pointer' }}>
              Full Tool →
            </button>
          )}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 170px), 1fr))', gap: 10, marginBottom: 12 }}>
          <label style={{ fontSize: '0.8rem', fontWeight: 700 }}>Taxable Base (₹)
            <input type="number" min="0" value={gstBaseStr} onChange={(e) => setGstBaseStr(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text, marginTop: 4 }} />
          </label>
          <label style={{ fontSize: '0.8rem', fontWeight: 700 }}>GST Slab %
            <select value={gstRateStr} onChange={(e) => setGstRateStr(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text, marginTop: 4 }}>
              <option value="0">0% Exempt</option><option value="5">5% GST</option><option value="12">12% GST</option><option value="18">18% GST</option><option value="28">28% GST</option>
            </select>
          </label>
          <label style={{ fontSize: '0.8rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6, marginTop: 18 }}>
            <input type="checkbox" checked={interState} onChange={(e) => setInterState(e.target.checked)} />
            Inter-State (IGST)
          </label>
        </div>
        {warn && <div role="alert" style={{ padding: 8, marginBottom: 10, borderRadius: 8, background: '#FEF3C7', color: '#92400E', fontSize: '0.8rem', fontWeight: 600 }}>{warn}</div>}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 10, padding: 12, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
          <div><div style={{ fontSize: '0.75rem', color: cfg.theme.muted }}>CGST</div><strong data-testid="gst-cgst">₹{res.cgst.toLocaleString('en-IN')}</strong></div>
          <div><div style={{ fontSize: '0.75rem', color: cfg.theme.muted }}>SGST</div><strong data-testid="gst-sgst">₹{res.sgst.toLocaleString('en-IN')}</strong></div>
          <div><div style={{ fontSize: '0.75rem', color: cfg.theme.muted }}>IGST</div><strong>₹{res.igst.toLocaleString('en-IN')}</strong></div>
          <div><div style={{ fontSize: '0.75rem', color: cfg.theme.muted }}>Invoice Total</div><strong data-testid="gst-total" style={{ fontSize: '1.15rem', color: cfg.theme.primary }}>₹{res.total.toLocaleString('en-IN')}</strong></div>
        </div>
      </div>
    );
  }

  if (mode === 'premium') {
    const mult = ageGroup === '18-30' ? 320 : ageGroup === '31-45' ? 490 : 810;
    const annualPrem = round2(coverLakhs * mult);
    return (
      <div style={cStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
          <div>
            <span style={{ fontSize: '0.73rem', fontWeight: 800, color: cfg.theme.primary }}>SAMPLE PREMIUM QUOTE (ILLUSTRATIVE ONLY)</span>
            <h3 style={{ margin: '2px 0 0', fontFamily: cfg.theme.headingFont }}>{cfg.calculatorTitle}</h3>
          </div>
          {compact && onOpenFull && (
            <button type="button" onClick={onOpenFull} style={{ padding: '7px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.primary}`, background: 'transparent', color: cfg.theme.primary, fontWeight: 700, cursor: 'pointer' }}>
              Full Estimator →
            </button>
          )}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))', gap: 10, marginBottom: 12 }}>
          <label style={{ fontSize: '0.8rem', fontWeight: 700 }}>Cover Amount: <strong>₹{coverLakhs} Lakhs</strong>
            <input type="range" min="5" max="100" step="5" value={coverLakhs} onChange={(e) => setCoverLakhs(Number(e.target.value))} style={{ width: '100%', accentColor: cfg.theme.primary }} />
          </label>
          <label style={{ fontSize: '0.8rem', fontWeight: 700 }}>Age Band
            <select value={ageGroup} onChange={(e) => setAgeGroup(e.target.value as any)} style={{ width: '100%', padding: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text, marginTop: 4 }}>
              <option value="18-30">18 – 30 Years</option><option value="31-45">31 – 45 Years</option><option value="46-60">46 – 60 Years</option>
            </select>
          </label>
        </div>
        <div style={{ padding: 12, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
          <span style={{ fontSize: '0.78rem', color: cfg.theme.muted }}>Estimated Sample Annual Premium:</span>{' '}
          <strong style={{ fontSize: '1.25rem', color: cfg.theme.primary }}>₹{annualPrem.toLocaleString('en-IN')} / yr</strong>
        </div>
      </div>
    );
  }

  // Default: EMI Calculator (Bank & Loan)
  const p = parseSafe(principalStr, 100_000_000);
  const r = parseSafe(rateStr, 50);
  const m = parseSafe(monthsStr, 360);
  const res = calculateEmi(p.val, r.val, Math.max(1, m.val));
  const warn = p.err || r.err || m.err;
  const schedule = !compact ? buildEmiSchedule(p.val, r.val, Math.max(1, m.val), 6) : [];

  return (
    <div style={cStyle}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
        <div>
          <span style={{ fontSize: '0.73rem', fontWeight: 800, color: cfg.theme.primary }}>SAMPLE EMI / YIELD CALCULATOR · NOT FINANCIAL ADVICE</span>
          <h3 style={{ margin: '2px 0 0', fontFamily: cfg.theme.headingFont }}>{cfg.calculatorTitle}</h3>
        </div>
        {compact && onOpenFull && (
          <button type="button" onClick={onOpenFull} style={{ padding: '7px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.primary}`, background: 'transparent', color: cfg.theme.primary, fontWeight: 700, cursor: 'pointer' }}>
            Full Schedule →
          </button>
        )}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 170px), 1fr))', gap: 10, marginBottom: 12 }}>
        <label style={{ fontSize: '0.8rem', fontWeight: 700 }}>Principal / Amount (₹)
          <input type="number" min="0" value={principalStr} onChange={(e) => setPrincipalStr(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text, marginTop: 4 }} />
        </label>
        <label style={{ fontSize: '0.8rem', fontWeight: 700 }}>Annual Rate %
          <input type="number" min="0" max="50" step="0.1" value={rateStr} onChange={(e) => setRateStr(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text, marginTop: 4 }} />
        </label>
        <label style={{ fontSize: '0.8rem', fontWeight: 700 }}>Tenure (Months)
          <input type="number" min="1" max="360" value={monthsStr} onChange={(e) => setMonthsStr(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text, marginTop: 4 }} />
        </label>
      </div>
      {warn && <div role="alert" style={{ padding: 8, marginBottom: 10, borderRadius: 8, background: '#FEF3C7', color: '#92400E', fontSize: '0.8rem', fontWeight: 600 }}>{warn}</div>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10, padding: 12, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
        <div><div style={{ fontSize: '0.75rem', color: cfg.theme.muted }}>Monthly EMI</div><strong data-testid="emi-val" style={{ fontSize: '1.2rem', color: cfg.theme.primary }}>₹{res.emi.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong></div>
        <div><div style={{ fontSize: '0.75rem', color: cfg.theme.muted }}>Total Interest</div><strong>₹{res.totalInterest.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong></div>
        <div><div style={{ fontSize: '0.75rem', color: cfg.theme.muted }}>Total Payable</div><strong>₹{res.totalPayment.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong></div>
      </div>

      {schedule.length > 0 && (
        <div style={{ marginTop: 14, overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem', minWidth: 440 }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${cfg.theme.border}`, textAlign: 'left', color: cfg.theme.muted }}>
                <th style={{ padding: 6 }}>Mo</th><th style={{ padding: 6 }}>EMI</th><th style={{ padding: 6 }}>Principal</th><th style={{ padding: 6 }}>Interest</th><th style={{ padding: 6 }}>Balance</th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((row) => (
                <tr key={row.month} style={{ borderBottom: `1px solid ${cfg.theme.border}` }}>
                  <td style={{ padding: 6 }}>{row.month}</td><td style={{ padding: 6 }}>₹{row.emi.toFixed(2)}</td><td style={{ padding: 6 }}>₹{row.principalPaid.toFixed(2)}</td><td style={{ padding: 6 }}>₹{row.interestPaid.toFixed(2)}</td><td style={{ padding: 6 }}>₹{row.balance.toLocaleString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export const FinApplyPanel: React.FC<{ cfg: FinTemplateConfig; defaultProduct: FinProductItem }> = ({ cfg, defaultProduct }) => {
  const key = `th_fin_apply_${cfg.id}`;
  const [apps, setApps] = useState<{ ref: string; name: string; product: string; status: string }[]>(() => {
    try {
      const r = localStorage.getItem(key);
      if (r) return JSON.parse(r);
    } catch {}
    return [{ ref: `FIN-2026-101`, name: 'Sample Applicant #01', product: defaultProduct.title, status: 'Approved (Demo Sample)' }];
  });
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [prod, setProd] = useState(defaultProduct.title);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [trackRef, setTrackRef] = useState(apps[0]?.ref || '');

  const cStyle = finCardStyle(cfg.cardStyle, cfg.theme);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (name.trim().length < 2) return setErr('Enter a sample applicant name (min 2 chars).');
    if (phone.trim().startsWith('-') || !/^[+\d\s()-]{8,20}$/.test(phone.trim()) || !isValidPhone(phone)) {
      return setErr('Enter a valid 8–15 digit phone number.');
    }
    if (!email.trim() || !isValidEmail(email)) return setErr('Enter a valid email address.');
    setErr(null);
    setBusy(true);
    setTimeout(() => {
      const ref = `FIN-2027-${Math.floor(100 + Math.random() * 899)}`;
      const next = [{ ref, name: clampText(name.trim(), 60), product: prod, status: 'Submitted · Demo Review Pending' }, ...apps];
      setApps(next);
      setTrackRef(ref);
      try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
      setBusy(false);
    }, 180);
  };

  const matched = apps.find((a) => a.ref.toLowerCase() === trackRef.trim().toLowerCase());

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 18 }}>
      <form noValidate onSubmit={onSubmit} style={cStyle}>
        <h3 style={{ margin: '0 0 6px', fontFamily: cfg.theme.headingFont }}>Apply / Sign Up (Sample Demo)</h3>
        <div style={{ padding: 9, borderRadius: 8, background: '#FEF3C7', color: '#92400E', fontSize: '0.78rem', fontWeight: 700, marginBottom: 12 }}>
          Safety Notice: Never enter real Aadhaar, PAN, card, OTP, or bank passwords.
        </div>
        <div style={{ display: 'grid', gap: 10 }}>
          <input type="text" aria-label="Applicant Sample Name" placeholder="Sample Name *" value={name} maxLength={60} onChange={(e) => setName(e.target.value)} style={{ padding: '9px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
          <select aria-label="Select Financial Product" value={prod} onChange={(e) => setProd(e.target.value)} style={{ padding: '9px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }}>
            {cfg.products.map((p) => <option key={p.id} value={p.title}>{p.title} ({p.rateOrFeeLabel})</option>)}
          </select>
          <input type="tel" aria-label="Phone Number" placeholder="Phone (8–15 digits) *" value={phone} maxLength={18} onChange={(e) => setPhone(e.target.value)} style={{ padding: '9px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
          <input type="email" aria-label="Email Address" placeholder="Email *" value={email} maxLength={80} onChange={(e) => setEmail(e.target.value)} style={{ padding: '9px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
          {err && <div role="alert" style={{ padding: 9, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontSize: '0.82rem', fontWeight: 600 }}>{err}</div>}
          <button type="submit" disabled={busy} style={{ padding: '10px 14px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
            {busy ? 'Submitting...' : 'Submit Demo Application'}
          </button>
        </div>
      </form>

      <div style={cStyle}>
        <h3 style={{ margin: '0 0 8px', fontFamily: cfg.theme.headingFont }}>Application Status Tracker</h3>
        <input type="text" aria-label="Track Reference ID" value={trackRef} onChange={(e) => setTrackRef(e.target.value)} placeholder="FIN-2026-101" style={{ width: '100%', padding: '9px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text, marginBottom: 12 }} />
        {matched ? (
          <div style={{ padding: 12, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
            <div style={{ fontWeight: 800, color: cfg.theme.primary }}>{matched.ref}</div>
            <div style={{ fontWeight: 700, margin: '4px 0' }}>{matched.name} — {matched.product}</div>
            <div style={{ fontSize: '0.84rem', color: '#065F46', fontWeight: 700 }}>{matched.status}</div>
          </div>
        ) : (
          <div style={{ fontSize: '0.84rem', color: cfg.theme.muted }}>No application matched "{trackRef}".</div>
        )}
      </div>
    </div>
  );
};

export const FinDashboardPanel: React.FC<{ cfg: FinTemplateConfig; onToast: (msg: string) => void }> = ({ cfg, onToast }) => {
  const seed = cfg.dashboardSeed;
  const authKey = `th_fin_login_${cfg.id}`;
  const [loggedIn, setLoggedIn] = useState<boolean>(() => {
    try { return localStorage.getItem(authKey) !== '0'; } catch { return true; }
  });
  const [idInput, setIdInput] = useState(seed.demoId);
  const [err, setErr] = useState<string | null>(null);
  const txnKey = `th_fin_txns_${cfg.id}`;
  const [txns, setTxns] = useState<typeof seed.transactionsOrItems>(() => {
    try {
      const saved = localStorage.getItem(txnKey);
      return saved ? JSON.parse(saved) : seed.transactionsOrItems;
    } catch {
      return seed.transactionsOrItems;
    }
  });
  const [simAmt, setSimAmt] = useState('2500');

  const cStyle = finCardStyle(cfg.cardStyle, cfg.theme);

  const doLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (idInput.trim().toUpperCase() !== seed.demoId.toUpperCase()) {
      setErr(`Demo Isolation: Use assigned Demo ID "${seed.demoId}" (no real passwords).`);
      return;
    }
    setErr(null);
    setLoggedIn(true);
    try { localStorage.setItem(authKey, '1'); } catch {}
  };

  const doLogout = () => {
    setLoggedIn(false);
    try { localStorage.setItem(authKey, '0'); } catch {}
  };

  const simulateTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(simAmt);
    if (!Number.isFinite(amt) || amt <= 0) return onToast('Enter a positive sample amount.');
    const nextTxns = [{ id: `SIM-${Date.now()}`, date: 'Today', label: 'Simulated Demo Action', amount: `₹${amt.toLocaleString('en-IN')}`, status: 'Demo Settled' }, ...txns];
    setTxns(nextTxns);
    try { localStorage.setItem(txnKey, JSON.stringify(nextTxns)); } catch {}
    onToast(`Simulated demo transaction ₹${amt.toLocaleString('en-IN')} recorded.`);
  };

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={cStyle}>
        {loggedIn ? (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <span style={{ fontSize: '0.73rem', fontWeight: 800, color: cfg.theme.primary }}>DEMO SESSION ACTIVE · {seed.demoId}</span>
              <h3 style={{ margin: '2px 0 0', fontFamily: cfg.theme.headingFont }}>{seed.userName}</h3>
              <div style={{ fontSize: '0.84rem', color: cfg.theme.muted }}>{seed.accountLabel} · <strong>{seed.balanceOrSummary}</strong></div>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="button" onClick={() => onToast(`Downloaded sample statement: ${cfg.shortName}_Demo_Statement.txt`)} style={{ padding: '8px 14px', borderRadius: 8, border: `1px solid ${cfg.theme.primary}`, background: 'transparent', color: cfg.theme.primary, fontWeight: 700, cursor: 'pointer' }}>
                Download Sample Statement
              </button>
              <button type="button" onClick={doLogout} style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: '#0F172A', color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
                Log Out
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={doLogin} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>Demo ID ({seed.demoId}):</label>
            <input type="text" value={idInput} onChange={(e) => setIdInput(e.target.value)} style={{ padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
            <button type="submit" style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>Demo Login</button>
            {err && <div role="alert" style={{ flexBasis: '100%', color: '#B91C1C', fontSize: '0.8rem', fontWeight: 600 }}>{err}</div>}
          </form>
        )}
      </div>

      {loggedIn && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 16 }}>
            <div style={cStyle}>
              <h4 style={{ margin: '0 0 8px' }}>Notifications &amp; Security Tips</h4>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.82rem', color: cfg.theme.muted, display: 'grid', gap: 6 }}>
                {seed.notifications.map((n) => <li key={n}>{n}</li>)}
                {cfg.securityPillars.slice(0, 2).map((s) => <li key={s}><strong>Tip:</strong> {s}</li>)}
              </ul>
            </div>

            <form onSubmit={simulateTransfer} style={cStyle}>
              <h4 style={{ margin: '0 0 8px' }}>Simulated Money Action (Demo)</h4>
              <p style={{ margin: '0 0 10px', fontSize: '0.8rem', color: cfg.theme.muted }}>Test adding a sample entry below without real funds.</p>
              <div style={{ display: 'flex', gap: 8 }}>
                <input type="number" min="1" value={simAmt} onChange={(e) => setSimAmt(e.target.value)} style={{ flex: 1, padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
                <button type="submit" style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>Simulate</button>
              </div>
            </form>
          </div>

          <div style={{ ...cStyle, overflowX: 'auto' }}>
            <h4 style={{ margin: '0 0 10px' }}>Recent Sample History</h4>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem', minWidth: 440 }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${cfg.theme.border}`, textAlign: 'left', color: cfg.theme.muted }}>
                  <th style={{ padding: 8 }}>Date</th><th style={{ padding: 8 }}>Description</th><th style={{ padding: 8 }}>Amount</th><th style={{ padding: 8 }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {txns.map((t) => (
                  <tr key={t.id} style={{ borderBottom: `1px solid ${cfg.theme.border}` }}>
                    <td style={{ padding: 8 }}>{t.date}</td><td style={{ padding: 8, fontWeight: 600 }}>{t.label}</td><td style={{ padding: 8, fontWeight: 700 }}>{t.amount}</td><td style={{ padding: 8, color: '#065F46' }}>{t.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};
