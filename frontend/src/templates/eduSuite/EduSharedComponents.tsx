import React, { useState } from 'react';
import {
  clampText,
  getTodayIso,
  isNotPastDate,
  isValidEmail,
  isValidPhone,
} from '../shared/templateUtils';
import {
  EduCardStyle,
  EduHeroLayout,
  EduPageId,
  EduProgramItem,
  EduTemplateConfig,
} from './eduTypes';

export function cardStylesForVariant(
  variant: EduCardStyle,
  theme: EduTemplateConfig['theme']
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
      return { ...base, borderRadius: '22px', border: `2px solid ${theme.border}`, background: theme.surfaceAlt };
    case 'classic':
    default:
      return { ...base, border: `1px solid ${theme.border}`, borderTop: `4px solid ${theme.primary}` };
  }
}

export const EduHero: React.FC<{
  cfg: EduTemplateConfig;
  layout: EduHeroLayout;
  onMainCta: () => void;
}> = ({ cfg, layout, onMainCta }) => {
  const mainBtn: React.CSSProperties = {
    padding: '12px 22px',
    borderRadius: `${Math.min(14, cfg.theme.radius)}px`,
    border: 'none',
    background: cfg.theme.accent,
    color: '#0F172A',
    fontWeight: 800,
    fontSize: '0.92rem',
    cursor: 'pointer',
    fontFamily: 'inherit',
  };

  if (layout === 'visual') {
    return (
      <section
        style={{
          minHeight: 410,
          display: 'flex',
          alignItems: 'center',
          color: '#FFFFFF',
          padding: '48px 18px',
          background: `linear-gradient(100deg, rgba(9,9,11,0.9) 0%, rgba(9,9,11,0.72) 55%, rgba(15,23,42,0.45) 100%), url(${cfg.images.hero}) center/cover no-repeat`,
        }}
      >
        <div style={{ maxWidth: 1160, margin: '0 auto', width: '100%' }}>
          <span style={{ display: 'inline-block', padding: '5px 12px', borderRadius: 999, background: cfg.theme.primary, color: '#FFFFFF', fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.06em', marginBottom: 12 }}>
            {cfg.establishedOrBadge}
          </span>
          <h1 style={{ margin: '0 0 12px', maxWidth: 700, fontFamily: cfg.theme.headingFont, fontSize: 'clamp(1.9rem, 4.2vw, 3.1rem)', lineHeight: 1.1, fontWeight: 800, color: '#FFFFFF' }}>
            {cfg.heroTitle}
          </h1>
          <p style={{ margin: '0 0 22px', maxWidth: 600, fontSize: '1rem', lineHeight: 1.6, color: '#E2E8F0' }}>
            {cfg.heroSubtitle}
          </p>
          <button type="button" onClick={onMainCta} style={{ ...mainBtn, background: cfg.theme.primary, color: '#FFFFFF' }}>
            {cfg.heroMainCtaLabel}
          </button>
        </div>
      </section>
    );
  }

  if (layout === 'editorial') {
    return (
      <section style={{ background: cfg.theme.heroBg, color: cfg.theme.heroText, padding: '40px 18px 34px' }}>
        <div style={{ maxWidth: 980, margin: '0 auto', textAlign: 'center' }}>
          <span style={{ display: 'inline-block', padding: '5px 12px', borderRadius: 999, background: 'rgba(255,255,255,0.14)', color: cfg.theme.heroText, fontSize: '0.74rem', fontWeight: 800, marginBottom: 12 }}>
            {cfg.establishedOrBadge}
          </span>
          <h1 style={{ margin: '0 auto 12px', maxWidth: 780, fontFamily: cfg.theme.headingFont, fontSize: 'clamp(1.85rem, 3.8vw, 2.85rem)', lineHeight: 1.14, color: cfg.theme.heroText }}>
            {cfg.heroTitle}
          </h1>
          <p style={{ margin: '0 auto 20px', maxWidth: 640, fontSize: '0.98rem', lineHeight: 1.6, opacity: 0.92, color: cfg.theme.heroText }}>
            {cfg.heroSubtitle}
          </p>
          <div style={{ marginBottom: 22 }}>
            <button type="button" onClick={onMainCta} style={mainBtn}>{cfg.heroMainCtaLabel}</button>
          </div>
          <img
            src={cfg.images.hero}
            alt={`${cfg.brandName} visual`}
            style={{ width: '100%', height: 260, objectFit: 'cover', borderRadius: `${cfg.theme.radius}px`, border: '2px solid rgba(255,255,255,0.2)' }}
          />
        </div>
      </section>
    );
  }

  if (layout === 'dashboard') {
    return (
      <section style={{ background: cfg.theme.heroBg, color: cfg.theme.heroText, padding: '32px 18px' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: 20, alignItems: 'center' }}>
          <div style={{ background: cfg.theme.surface, color: cfg.theme.text, padding: 22, borderRadius: `${cfg.theme.radius}px`, border: `2px solid ${cfg.theme.border}` }}>
            <span style={{ display: 'inline-block', padding: '4px 10px', borderRadius: 999, background: cfg.theme.surfaceAlt, color: cfg.theme.primary, fontSize: '0.73rem', fontWeight: 800, marginBottom: 10 }}>
              {cfg.establishedOrBadge}
            </span>
            <h1 style={{ margin: '0 0 10px', fontFamily: cfg.theme.headingFont, fontSize: 'clamp(1.65rem, 3.2vw, 2.35rem)', lineHeight: 1.15, color: cfg.theme.text }}>
              {cfg.heroTitle}
            </h1>
            <p style={{ margin: '0 0 16px', fontSize: '0.92rem', lineHeight: 1.55, color: cfg.theme.muted }}>
              {cfg.heroSubtitle}
            </p>
            <button type="button" onClick={onMainCta} style={{ ...mainBtn, background: cfg.theme.primary, color: '#FFFFFF' }}>
              {cfg.heroMainCtaLabel}
            </button>
          </div>
          <img
            src={cfg.images.hero}
            alt={`${cfg.brandName} workspace`}
            style={{ width: '100%', height: 280, objectFit: 'cover', borderRadius: `${cfg.theme.radius}px`, border: '3px solid rgba(255,255,255,0.25)' }}
          />
        </div>
      </section>
    );
  }

  if (layout === 'app') {
    return (
      <section style={{ background: cfg.theme.surfaceAlt, color: cfg.theme.text, padding: '28px 18px 34px', borderBottom: `1px solid ${cfg.theme.border}` }}>
        <div style={{ maxWidth: 1160, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: 20, alignItems: 'center' }}>
          <div>
            <span style={{ display: 'inline-block', padding: '5px 12px', borderRadius: 999, background: cfg.theme.primary, color: '#FFFFFF', fontSize: '0.73rem', fontWeight: 800, marginBottom: 10 }}>
              {cfg.establishedOrBadge}
            </span>
            <h1 style={{ margin: '0 0 10px', fontFamily: cfg.theme.headingFont, fontSize: 'clamp(1.75rem, 3.4vw, 2.55rem)', lineHeight: 1.15, color: cfg.theme.text }}>
              {cfg.heroTitle}
            </h1>
            <p style={{ margin: '0 0 16px', fontSize: '0.95rem', lineHeight: 1.6, color: cfg.theme.muted }}>
              {cfg.heroSubtitle}
            </p>
            <button type="button" onClick={onMainCta} style={{ ...mainBtn, background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 999 }}>
              {cfg.heroMainCtaLabel}
            </button>
          </div>
          <img
            src={cfg.images.hero}
            alt={`${cfg.brandName} mobile showcase`}
            style={{ width: '100%', height: 270, objectFit: 'cover', borderRadius: 22, border: `2px solid ${cfg.theme.border}` }}
          />
        </div>
      </section>
    );
  }

  // Default: 'split' corporate
  return (
    <section style={{ background: cfg.theme.heroBg, color: cfg.theme.heroText, padding: '42px 18px' }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: 24, alignItems: 'center' }}>
        <div>
          <span style={{ display: 'inline-block', padding: '5px 12px', borderRadius: 999, background: 'rgba(255,255,255,0.14)', color: cfg.theme.heroText, fontSize: '0.74rem', fontWeight: 800, marginBottom: 12 }}>
            {cfg.establishedOrBadge}
          </span>
          <h1 style={{ margin: '0 0 12px', fontFamily: cfg.theme.headingFont, fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)', lineHeight: 1.14, color: cfg.theme.heroText }}>
            {cfg.heroTitle}
          </h1>
          <p style={{ margin: '0 0 20px', fontSize: '0.98rem', lineHeight: 1.62, opacity: 0.92, color: cfg.theme.heroText }}>
            {cfg.heroSubtitle}
          </p>
          <button type="button" onClick={onMainCta} style={mainBtn}>
            {cfg.heroMainCtaLabel}
          </button>
        </div>
        <img
          src={cfg.images.hero}
          alt={`${cfg.brandName} showcase`}
          style={{ width: '100%', height: 295, objectFit: 'cover', borderRadius: `${cfg.theme.radius}px`, border: '3px solid rgba(255,255,255,0.22)' }}
        />
      </div>
    </section>
  );
};

export const EduProgramCard: React.FC<{
  cfg: EduTemplateConfig;
  prog: EduProgramItem;
  imgSrc?: string;
  onSelect: () => void;
}> = ({ cfg, prog, imgSrc, onSelect }) => {
  const cStyle = cardStylesForVariant(cfg.cardStyle, cfg.theme);
  return (
    <div style={{ ...cStyle, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 10 }}>
      <div>
        {imgSrc && (
          <img
            src={imgSrc}
            alt={prog.title}
            loading="lazy"
            decoding="async"
            style={{ width: '100%', height: 170, objectFit: 'cover', borderRadius: `${Math.max(4, cfg.theme.radius - 4)}px`, marginBottom: 10 }}
          />
        )}
        <div style={{ fontSize: '0.74rem', fontWeight: 800, color: cfg.theme.primary }}>
          {prog.category} · {prog.seatsOrMetric}
        </div>
        <h3 style={{ margin: '4px 0 6px', fontFamily: cfg.theme.headingFont, fontSize: '1.1rem', color: cfg.theme.text }}>
          {prog.title}
        </h3>
        <p style={{ margin: '0 0 8px', fontSize: '0.84rem', color: cfg.theme.muted, lineHeight: 1.5 }}>{prog.summary}</p>
        <div style={{ fontSize: '0.8rem', color: cfg.theme.text }}>
          <strong>Fee:</strong> ₹{prog.feeInr.toLocaleString('en-IN')} · {prog.durationOrTiming}
        </div>
      </div>
      <button
        type="button"
        onClick={onSelect}
        style={{
          width: '100%',
          padding: '9px 12px',
          borderRadius: `${Math.min(12, cfg.theme.radius)}px`,
          border: 'none',
          background: cfg.theme.primary,
          color: '#FFFFFF',
          fontWeight: 700,
          cursor: 'pointer',
        }}
      >
        View Details &amp; Apply
      </button>
    </div>
  );
};

export const EduApplyAndPayPanel: React.FC<{
  cfg: EduTemplateConfig;
  selectedProg: EduProgramItem;
  cartIds: string[];
  onRemoveCart: (id: string) => void;
}> = ({ cfg, selectedProg, cartIds, onRemoveCart }) => {
  const storageKey = `th_edu_apply_${cfg.id}`;
  const [applications, setApplications] = useState<
    { ref: string; name: string; program: string; date: string; status: string }[]
  >(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return [
      {
        ref: `${cfg.shortName.slice(0, 3).toUpperCase()}-2026-101`,
        name: 'Sample Applicant #01',
        program: selectedProg.title,
        date: '2026-12-20',
        status: 'Reviewed · Shortlisted (Sample)',
      },
    ];
  });

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [prefDate, setPrefDate] = useState(getTodayIso());
  const [progChoice, setProgChoice] = useState(selectedProg.title);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [trackRef, setTrackRef] = useState(applications[0]?.ref || '');

  // Simulated payment state persisted to localStorage
  const payKey = `th_edu_receipts_${cfg.id}`;
  const [payerName, setPayerName] = useState('');
  const [payErr, setPayErr] = useState<string | null>(null);
  const [payBusy, setPayBusy] = useState(false);
  const [receipt, setReceipt] = useState<{ id: string; amount: number; payer: string } | null>(() => {
    try {
      const raw = localStorage.getItem(payKey);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const cStyle = cardStylesForVariant(cfg.cardStyle, cfg.theme);
  const cartProgs = cfg.programs.filter((p) => cartIds.includes(p.id));
  const totalFee =
    cartProgs.length > 0
      ? cartProgs.reduce((sum, p) => sum + p.feeInr, 0)
      : selectedProg.feeInr;

  const submitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (name.trim().length < 2) {
      setErr('Please enter a sample applicant name (at least 2 characters).');
      return;
    }
    if (!isValidPhone(phone)) {
      setErr('Enter a valid 8–15 digit phone number.');
      return;
    }
    if (!email.trim() || !isValidEmail(email)) {
      setErr('Enter a valid email address.');
      return;
    }
    if (!isNotPastDate(prefDate)) {
      setErr('Date cannot be in the past.');
      return;
    }
    setErr(null);
    setBusy(true);
    setTimeout(() => {
      const ref = `${cfg.shortName.slice(0, 3).toUpperCase()}-2027-${Math.floor(100 + Math.random() * 899)}`;
      const next = [
        { ref, name: clampText(name.trim(), 70), program: progChoice, date: prefDate, status: 'Submitted · Coordinator Review Pending (Demo)' },
        ...applications,
      ];
      setApplications(next);
      setTrackRef(ref);
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignore
      }
      setBusy(false);
    }, 180);
  };

  const simulatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (payBusy) return;
    if (payerName.trim().length < 2) {
      setPayErr('Enter a sample payer name before confirming payment.');
      return;
    }
    setPayErr(null);
    setPayBusy(true);
    setTimeout(() => {
      const rec = {
        id: `RCP-${Math.floor(10000 + Math.random() * 89999)}`,
        amount: totalFee,
        payer: clampText(payerName.trim(), 70),
      };
      setReceipt(rec);
      try {
        localStorage.setItem(payKey, JSON.stringify(rec));
      } catch {
        // ignore
      }
      setPayBusy(false);
    }, 180);
  };

  const matched = applications.find((a) => a.ref.toLowerCase() === trackRef.trim().toLowerCase());

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 18, alignItems: 'start' }}>
      {/* Application / Enrolment Form */}
      <form noValidate onSubmit={submitForm} style={cStyle}>
        <h3 style={{ margin: '0 0 8px', fontFamily: cfg.theme.headingFont, color: cfg.theme.text }}>{cfg.domainExtras.applyTitle}</h3>
        <div style={{ display: 'grid', gap: 10 }}>
          <input type="text" aria-label="Sample Applicant Name" placeholder="Full Name (Sample) *" maxLength={70} value={name} onChange={(e) => setName(e.target.value)} style={{ padding: '9px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
          <select aria-label="Program Selection" value={progChoice} onChange={(e) => setProgChoice(e.target.value)} style={{ padding: '9px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }}>
            {cfg.programs.map((p) => (
              <option key={p.id} value={p.title}>{p.title} (₹{p.feeInr.toLocaleString('en-IN')})</option>
            ))}
          </select>
          <input type="tel" aria-label="Phone Number" placeholder="Phone (8–15 digits) *" maxLength={18} value={phone} onChange={(e) => setPhone(e.target.value)} style={{ padding: '9px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
          <input type="email" aria-label="Email Address" placeholder="Email *" maxLength={80} value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: '9px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
          <label style={{ fontSize: '0.8rem', color: cfg.theme.muted }}>
            Preferred Date:
            <input type="date" min={getTodayIso()} value={prefDate} onChange={(e) => setPrefDate(e.target.value)} style={{ display: 'block', width: '100%', marginTop: 4, padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
          </label>
          {err && <div role="alert" style={{ padding: 9, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontSize: '0.82rem', fontWeight: 600 }}>{err}</div>}
          <button type="submit" disabled={busy} style={{ padding: '10px 14px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
            {busy ? 'Submitting...' : 'Submit Application (Demo)'}
          </button>
        </div>

        <div style={{ marginTop: 16, paddingTop: 14, borderTop: `1px solid ${cfg.theme.border}` }}>
          <div style={{ fontSize: '0.84rem', fontWeight: 700, color: cfg.theme.text, marginBottom: 6 }}>Track Application Status (Persisted)</div>
          <input type="text" aria-label="Application Reference ID" value={trackRef} onChange={(e) => setTrackRef(e.target.value)} style={{ width: '100%', padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text, marginBottom: 8 }} />
          {matched ? (
            <div style={{ padding: 10, borderRadius: 8, background: cfg.theme.surfaceAlt, fontSize: '0.82rem', color: cfg.theme.text }}>
              <strong>{matched.ref}</strong> · {matched.name} ({matched.program})<br />
              <span style={{ color: '#065F46', fontWeight: 700 }}>{matched.status}</span>
            </div>
          ) : (
            <div style={{ fontSize: '0.8rem', color: cfg.theme.muted }}>No application found for "{trackRef}".</div>
          )}
        </div>
      </form>

      {/* Cart & Simulated Payment */}
      <form onSubmit={simulatePayment} style={cStyle}>
        <h3 style={{ margin: '0 0 6px', fontFamily: cfg.theme.headingFont, color: cfg.theme.text }}>{cfg.domainExtras.paymentTitle}</h3>
        <p style={{ margin: '0 0 12px', fontSize: '0.8rem', color: cfg.theme.muted }}>
          Simulated demo checkout only. Never collects real card numbers or PINs.
        </p>

        {cartProgs.length > 0 && (
          <div style={{ display: 'grid', gap: 6, marginBottom: 12 }}>
            {cartProgs.map((cp) => (
              <div key={cp.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 8, borderRadius: 8, background: cfg.theme.surfaceAlt, fontSize: '0.82rem' }}>
                <span>{cp.title} — ₹{cp.feeInr.toLocaleString('en-IN')}</span>
                <button type="button" onClick={() => onRemoveCart(cp.id)} style={{ border: 'none', background: 'transparent', color: '#B91C1C', fontWeight: 700, cursor: 'pointer' }}>Remove</button>
              </div>
            ))}
          </div>
        )}

        <div style={{ padding: 10, borderRadius: 8, background: cfg.theme.surfaceAlt, fontWeight: 800, color: cfg.theme.primary, marginBottom: 10 }}>
          Total Sample Payable: ₹{totalFee.toLocaleString('en-IN')}
        </div>
        <input type="text" aria-label="Sample Payer Name" placeholder="Demo Payer Name *" maxLength={70} value={payerName} onChange={(e) => setPayerName(e.target.value)} style={{ width: '100%', padding: '9px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text, marginBottom: 10 }} />
        {payErr && <div role="alert" style={{ padding: 9, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontSize: '0.82rem', fontWeight: 600, marginBottom: 10 }}>{payErr}</div>}
        <button type="submit" disabled={payBusy} style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
          {payBusy ? 'Processing Demo Payment...' : 'Pay & Generate Receipt (Demo)'}
        </button>

        {receipt && (
          <div role="status" style={{ marginTop: 12, padding: 10, borderRadius: 8, background: '#D1FAE5', color: '#065F46', fontSize: '0.82rem', fontWeight: 700 }}>
            ✓ Receipt {receipt.id} · Paid ₹{receipt.amount.toLocaleString('en-IN')} by {receipt.payer} (Saved in localStorage)
          </div>
        )}
      </form>
    </div>
  );
};

export const EduDashboardPanel: React.FC<{ cfg: EduTemplateConfig }> = ({ cfg }) => {
  const { primaryRole, secondaryRole } = cfg.dashboard;
  const authKey = `th_edu_auth_${cfg.id}`;
  const checkKey = `th_edu_checks_${cfg.id}`;

  const [roleIdx, setRoleIdx] = useState<0 | 1>(() => {
    try {
      return localStorage.getItem(authKey) === '1' ? 1 : 0;
    } catch {
      return 0;
    }
  });
  const activeSeed = roleIdx === 1 && secondaryRole ? secondaryRole : primaryRole;
  const [idInput, setIdInput] = useState(activeSeed.demoId);
  const [loggedIn, setLoggedIn] = useState<boolean>(true);
  const [authErr, setAuthErr] = useState<string | null>(null);

  const [doneMap, setDoneMap] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(checkKey);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    const init: Record<string, boolean> = {};
    primaryRole.items.forEach((i) => { init[i.id] = i.done; });
    secondaryRole?.items.forEach((i) => { init[i.id] = i.done; });
    return init;
  });

  const switchRole = (idx: 0 | 1) => {
    setRoleIdx(idx);
    const seed = idx === 1 && secondaryRole ? secondaryRole : primaryRole;
    setIdInput(seed.demoId);
    setLoggedIn(true);
    setAuthErr(null);
    try {
      localStorage.setItem(authKey, String(idx));
    } catch {
      // ignore
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = idInput.trim().toUpperCase();
    if (!cleaned) {
      setAuthErr(`Enter sample ID ${activeSeed.demoId}.`);
      setLoggedIn(false);
      return;
    }
    if (cleaned !== activeSeed.demoId.toUpperCase()) {
      setAuthErr(`Isolated Demo Security: ID "${cleaned}" cannot view ${activeSeed.roleLabel}'s records. Use "${activeSeed.demoId}".`);
      setLoggedIn(false);
      return;
    }
    setAuthErr(null);
    setLoggedIn(true);
  };

  const toggleItem = (id: string) => {
    const next = { ...doneMap, [id]: !doneMap[id] };
    setDoneMap(next);
    try {
      localStorage.setItem(checkKey, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const cStyle = cardStylesForVariant(cfg.cardStyle, cfg.theme);

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={cStyle}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 12 }}>
          <button
            type="button"
            onClick={() => switchRole(0)}
            style={{ padding: '8px 14px', borderRadius: 8, border: `2px solid ${roleIdx === 0 ? cfg.theme.primary : cfg.theme.border}`, background: roleIdx === 0 ? cfg.theme.primary : cfg.theme.surfaceAlt, color: roleIdx === 0 ? '#FFFFFF' : cfg.theme.text, fontWeight: 700, cursor: 'pointer' }}
          >
            {primaryRole.roleLabel} ({primaryRole.demoId})
          </button>
          {secondaryRole && (
            <button
              type="button"
              onClick={() => switchRole(1)}
              style={{ padding: '8px 14px', borderRadius: 8, border: `2px solid ${roleIdx === 1 ? cfg.theme.primary : cfg.theme.border}`, background: roleIdx === 1 ? cfg.theme.primary : cfg.theme.surfaceAlt, color: roleIdx === 1 ? '#FFFFFF' : cfg.theme.text, fontWeight: 700, cursor: 'pointer' }}
            >
              {secondaryRole.roleLabel} ({secondaryRole.demoId})
            </button>
          )}
          {loggedIn && (
            <button type="button" onClick={() => setLoggedIn(false)} style={{ marginLeft: 'auto', padding: '7px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: 'transparent', color: cfg.theme.muted, fontWeight: 700, cursor: 'pointer' }}>
              Sign Out
            </button>
          )}
        </div>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <label htmlFor={`login-${cfg.id}`} style={{ fontSize: '0.84rem', fontWeight: 700 }}>Demo ID:</label>
          <input id={`login-${cfg.id}`} type="text" value={idInput} maxLength={24} onChange={(e) => setIdInput(e.target.value)} style={{ padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
          <button type="submit" style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
            Verify &amp; Open Portal
          </button>
        </form>
        {authErr && <div role="alert" style={{ marginTop: 10, padding: 9, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontSize: '0.82rem', fontWeight: 600 }}>{authErr}</div>}
      </div>

      {loggedIn && (
        <div style={cStyle}>
          <div style={{ marginBottom: 14, borderBottom: `1px solid ${cfg.theme.border}`, paddingBottom: 10 }}>
            <span style={{ fontSize: '0.74rem', fontWeight: 800, color: cfg.theme.primary }}>SINGLE-USER DEMO RECORD · PERSISTED LOCALLY</span>
            <h3 style={{ margin: '2px 0 0', fontFamily: cfg.theme.headingFont }}>{activeSeed.userName}</h3>
            <div style={{ fontSize: '0.84rem', color: cfg.theme.muted }}>{activeSeed.subtitle}</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 150px), 1fr))', gap: 10, marginBottom: 16 }}>
            {activeSeed.stats.map((s) => (
              <div key={s.label} style={{ padding: 10, borderRadius: 8, background: cfg.theme.surfaceAlt, textAlign: 'center' }}>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: cfg.theme.primary }}>{s.value}</div>
                <div style={{ fontSize: '0.76rem', color: cfg.theme.muted }}>{s.label}</div>
              </div>
            ))}
          </div>

          <h4 style={{ margin: '0 0 8px' }}>{activeSeed.checklistTitle}</h4>
          <div style={{ display: 'grid', gap: 8 }}>
            {activeSeed.items.map((it) => {
              const checked = !!doneMap[it.id];
              return (
                <div key={it.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, padding: 10, borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{it.title}</div>
                    <div style={{ fontSize: '0.78rem', color: cfg.theme.muted }}>{it.meta}</div>
                  </div>
                  <button type="button" onClick={() => toggleItem(it.id)} style={{ padding: '6px 12px', borderRadius: 8, border: 'none', background: checked ? '#065F46' : cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>
                    {checked ? '✓ Completed' : 'Mark Done'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export const EduGalleryAndFaqSection: React.FC<{
  cfg: EduTemplateConfig;
  page: EduPageId;
  onInspect: (src: string, title: string) => void;
}> = ({ cfg, page, onInspect }) => {
  const cStyle = cardStylesForVariant(cfg.cardStyle, cfg.theme);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [cName, setCName] = useState('');
  const [cPhone, setCPhone] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cMsg, setCMsg] = useState('');
  const [cErr, setCErr] = useState<string | null>(null);
  const [cDone, setCDone] = useState<string | null>(null);

  const sendContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (cName.trim().length < 2) return setCErr('Enter your name (at least 2 characters).');
    if (!isValidPhone(cPhone)) return setCErr('Enter a valid 8–15 digit phone number.');
    if (!cEmail.trim() || !isValidEmail(cEmail)) return setCErr('Enter a valid email address.');
    if (cMsg.trim().length < 8) return setCErr('Enter a message (at least 8 characters).');
    setCErr(null);
    setCDone(`Demo inquiry #${Math.floor(100 + Math.random() * 899)} saved locally for ${clampText(cName.trim(), 40)}.`);
  };

  if (page === 'gallery') {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 18 }}>
        {[
          { src: cfg.images.gallery1, title: `${cfg.shortName} Learning Space View 1` },
          { src: cfg.images.gallery2, title: `${cfg.shortName} Showcase & Activities View 2` },
        ].map((g) => (
          <div key={g.title} style={cStyle}>
            <img src={g.src} alt={g.title} loading="lazy" decoding="async" style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 10, marginBottom: 10 }} />
            <h3 style={{ margin: '0 0 10px', fontFamily: cfg.theme.headingFont, fontSize: '1.05rem' }}>{g.title}</h3>
            <button type="button" onClick={() => onInspect(g.src, g.title)} style={{ padding: '7px 14px', borderRadius: 8, border: `1.5px solid ${cfg.theme.primary}`, background: 'transparent', color: cfg.theme.primary, fontWeight: 700, cursor: 'pointer' }}>
              Inspect Full View
            </button>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: 18 }}>
        <form onSubmit={sendContact} style={cStyle}>
          <h3 style={{ margin: '0 0 10px', fontFamily: cfg.theme.headingFont }}>Contact &amp; Enquiry Form (Demo)</h3>
          <div style={{ display: 'grid', gap: 9 }}>
            <input type="text" aria-label="Contact Name" placeholder="Your Name *" maxLength={70} value={cName} onChange={(e) => setCName(e.target.value)} style={{ padding: '9px 11px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
            <input type="tel" aria-label="Contact Phone" placeholder="Phone (8–15 digits) *" maxLength={18} value={cPhone} onChange={(e) => setCPhone(e.target.value)} style={{ padding: '9px 11px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
            <input type="email" aria-label="Contact Email" placeholder="Email Address *" maxLength={80} value={cEmail} onChange={(e) => setCEmail(e.target.value)} style={{ padding: '9px 11px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
            <textarea rows={3} aria-label="Message" placeholder="Ask about courses, fees, centres, or admissions *" maxLength={300} value={cMsg} onChange={(e) => setCMsg(e.target.value)} style={{ padding: '9px 11px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text, fontFamily: 'inherit' }} />
            {cErr && <div role="alert" style={{ padding: 8, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontSize: '0.8rem', fontWeight: 600 }}>{cErr}</div>}
            {cDone && <div role="status" style={{ padding: 8, borderRadius: 8, background: '#D1FAE5', color: '#065F46', fontSize: '0.8rem', fontWeight: 700 }}>{cDone}</div>}
            <button type="submit" style={{ padding: '10px 14px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>Send Demo Message</button>
          </div>
        </form>

        <div style={cStyle}>
          <h3 style={{ margin: '0 0 8px', fontFamily: cfg.theme.headingFont }}>Campus / Centre Map &amp; Policy</h3>
          <svg viewBox="0 0 400 135" width="100%" style={{ borderRadius: 10, background: cfg.theme.surfaceAlt, border: `1px solid ${cfg.theme.border}`, marginBottom: 10 }} role="img" aria-label="Location Schematic Map">
            <path d="M24 100 Q 195 30 376 92" fill="none" stroke={cfg.theme.primary} strokeWidth="5" strokeDasharray="8 5" />
            <circle cx="200" cy="64" r="11" fill={cfg.theme.primary} />
            <text x="200" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill={cfg.theme.text}>{cfg.shortName} Centre</text>
          </svg>
          <div style={{ fontSize: '0.82rem', color: cfg.theme.text, marginBottom: 8 }}>
            <strong>Address:</strong> {cfg.address}<br />
            <strong>Helpline:</strong> {cfg.helpline} · {cfg.email}
          </div>
          <ul style={{ margin: 0, paddingLeft: 16, fontSize: '0.79rem', color: cfg.theme.muted, display: 'grid', gap: 4 }}>
            {cfg.safetyOrPolicy.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>

      <div style={cStyle}>
        <h3 style={{ margin: '0 0 10px', fontFamily: cfg.theme.headingFont }}>Frequently Asked Questions</h3>
        <div style={{ display: 'grid', gap: 8 }}>
          {cfg.faqs.map((f, i) => (
            <div key={f.q} style={{ border: `1px solid ${cfg.theme.border}`, borderRadius: 8, padding: 10 }}>
              <button type="button" onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', padding: 0, fontWeight: 700, fontSize: '0.88rem', color: cfg.theme.text, cursor: 'pointer', display: 'flex', justifyContent: 'space-between' }}>
                <span>{f.q}</span>
                <span>{openFaq === i ? '−' : '+'}</span>
              </button>
              {openFaq === i && <p style={{ margin: '6px 0 0', fontSize: '0.84rem', color: cfg.theme.muted }}>{f.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
