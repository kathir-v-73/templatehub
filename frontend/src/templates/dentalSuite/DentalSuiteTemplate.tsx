import React, { useMemo, useState } from 'react';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { clampText, getTodayIso, isNotPastDate, isValidPhone, usePersistedTemplatePage } from '../shared/templateUtils';
import { DENTAL_CHAINS, DentalDentist, DentalPageId, DentalTreatment } from './dentalData';
import { DentalTemplateId } from './dentalImages';

interface DentalSuiteTemplateProps {
  doc: TemplateDocument;
  chainId: DentalTemplateId;
}

const NAV_TO_PAGE: Record<string, DentalPageId> = {
  home: 'home',
  about: 'about',
  treatments: 'treatments',
  dentists: 'dentists',
  appointments: 'appointments',
  'prices-plans': 'prices-plans',
  'smile-gallery': 'smile-gallery',
  'online-consult': 'online-consult',
  international: 'international',
  branches: 'branches',
  features: 'treatments',
  interactive: 'appointments',
  reviews: 'smile-gallery',
  faq: 'branches',
};

const DENTAL_PAGES: readonly DentalPageId[] = [
  'home', 'about', 'treatments', 'treatment-detail', 'dentists', 'dentist-profile',
  'appointments', 'prices-plans', 'smile-gallery', 'online-consult', 'international', 'branches',
];

export const DentalSuiteTemplate: React.FC<DentalSuiteTemplateProps> = ({ doc, chainId }) => {
  const cfg = DENTAL_CHAINS[chainId];
  const [page, setPage] = usePersistedTemplatePage<DentalPageId>(doc.id, 'home', DENTAL_PAGES);
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');
  const [branchFilter, setBranchFilter] = useState('All');
  const [bookError, setBookError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Booking demo states
  const [bookBranch, setBookBranch] = useState(cfg.branches[0].name);
  const [bookTreatment, setBookTreatment] = useState(cfg.treatments[0].name);
  const [bookDentist, setBookDentist] = useState(cfg.dentists[0].name);
  const [bookDate, setBookDate] = useState('2026-12-30');
  const [bookSlot, setBookSlot] = useState('10:30 AM');
  const [visitorName, setVisitorName] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [bookSuccess, setBookSuccess] = useState<string | null>(null);

  // T1: Dental Health Membership Plans state
  const [selectedPlan, setSelectedPlan] = useState(cfg.plans[1]?.id || cfg.plans[0].id);
  const [familyVisits, setFamilyVisits] = useState(4);
  const [membershipDone, setMembershipDone] = useState<string | null>(null);

  // T2: Treatment Cost Estimator state
  const [estQty, setEstQty] = useState<Record<string, number>>({
    'root-canal': 1,
    implants: 0,
    aligners: 0,
    whitening: 1,
  });

  // T3: 4-Step Online Dentist Consultation Flow
  const [consultStep, setConsultStep] = useState<1 | 2 | 3 | 4>(1);
  const [consultConcern, setConsultConcern] = useState('Tooth Sensitivity / Cavity');
  const [consultPhotoName, setConsultPhotoName] = useState('Sample_Smile_View.jpg (Demo)');
  const [consultDentistId, setConsultDentistId] = useState(cfg.dentists[0].id);
  const [consultJoined, setConsultJoined] = useState(false);

  // T4: Zero-Cost EMI & Insurance Check state
  const [emiAmount, setEmiAmount] = useState(58000);
  const [emiMonths, setEmiMonths] = useState(12);
  const [insurerName, setInsurerName] = useState('Star Health Dental OPD (Sample)');
  const [insCheckResult, setInsCheckResult] = useState<string | null>(null);

  // T5: Before/After Smile Slider + Overseas Visit Planner state
  const [sliderPct, setSliderPct] = useState(50);
  const [overseasProc, setOverseasProc] = useState('implants');
  const [overseasCity, setOverseasCity] = useState(cfg.branches[0].name);
  const [overseasBooked, setOverseasBooked] = useState(false);

  // FAQ & Contact states
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [contactMsg, setContactMsg] = useState<string | null>(null);

  const navigate = (next: DentalPageId, id?: string) => {
    setPage(next);
    if (id !== undefined) setSelectedId(id);
    setBookSuccess(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { id: 'home', label: 'Home', href: '#home', icon: 'home' },
    { id: 'about', label: 'About', href: '#about', icon: 'book' },
    { id: 'treatments', label: 'Treatments', href: '#treatments', icon: 'layers' },
    { id: 'dentists', label: 'Dentists', href: '#dentists', icon: 'stethoscope' },
    { id: 'appointments', label: 'Book Appointment', href: '#appointments', icon: 'calendar' },
    { id: 'prices-plans', label: 'Prices & Plans', href: '#prices-plans', icon: 'tag' },
    { id: 'smile-gallery', label: 'Smile Gallery', href: '#smile-gallery', icon: 'sparkles' },
    { id: 'online-consult', label: 'Online Consult', href: '#online-consult', icon: 'video' },
    { id: 'international', label: 'International', href: '#international', icon: 'globe' },
    { id: 'branches', label: 'Branches & Contact', href: '#branches', icon: 'phone' },
  ];

  const activeTreatment: DentalTreatment =
    cfg.treatments.find((t) => t.id === selectedId) || cfg.treatments[0];
  const activeDentist: DentalDentist =
    cfg.dentists.find((d) => d.id === selectedId) || cfg.dentists[0];

  const filteredTreatments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return cfg.treatments;
    return cfg.treatments.filter(
      (t) => t.name.toLowerCase().includes(q) || t.summary.toLowerCase().includes(q)
    );
  }, [cfg.treatments, searchQuery]);

  const filteredDentists = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return cfg.dentists.filter((d) => {
      if (branchFilter !== 'All' && d.branch !== branchFilter) return false;
      if (q && !d.name.toLowerCase().includes(q) && !d.role.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [cfg.dentists, branchFilter, searchQuery]);

  const cardStyle: React.CSSProperties = {
    background: cfg.theme.surface,
    border: `1px solid ${cfg.theme.border}`,
    borderRadius: cfg.theme.radius,
  };

  const estTotalInr = useMemo(
    () => cfg.treatments.reduce((sum, tr) => sum + (estQty[tr.id] || 0) * tr.priceInr, 0),
    [cfg.treatments, estQty]
  );

  // Render the Template's Signature Interactive Feature Widget
  const renderSpecialFeature = () => {
    if (cfg.specialFeature === 'membership-plans') {
      const estPayPerVisit = familyVisits * 1850;
      return (
        <section style={{ ...cardStyle, padding: 22, borderLeft: `5px solid ${cfg.theme.primary}` }}>
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: cfg.theme.primary }}>
            SPECIAL FEATURE · DENTAL HEALTH MEMBERSHIP PLANS (SAMPLE)
          </div>
          <h2 style={{ margin: '4px 0 8px', fontFamily: cfg.theme.headingFont, fontSize: '1.35rem' }}>
            Annual Preventive Dental Memberships & Savings Calculator
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, marginTop: 12 }}>
            {cfg.plans.map((p) => {
              const active = selectedPlan === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setSelectedPlan(p.id);
                    setMembershipDone(null);
                  }}
                  style={{
                    ...cardStyle,
                    padding: 14,
                    textAlign: 'left',
                    cursor: 'pointer',
                    border: active ? `2px solid ${cfg.theme.primary}` : `1px solid ${cfg.theme.border}`,
                    background: active ? '#EFF6FF' : cfg.theme.surface,
                  }}
                >
                  <div style={{ fontWeight: 800, fontSize: '0.96rem' }}>{p.name}</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 800, color: cfg.theme.primary, margin: '4px 0' }}>{p.priceInr}</div>
                  <div style={{ fontSize: '0.78rem', color: cfg.theme.muted }}>{p.perks[0]}</div>
                </button>
              );
            })}
          </div>
          <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between', background: cfg.theme.bg, padding: 14, borderRadius: 10 }}>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
              Annual Family Visits: <strong>{familyVisits}</strong> (Est. pay-per-visit: ₹{estPayPerVisit.toLocaleString('en-IN')})
              <input
                type="range"
                min={2}
                max={10}
                value={familyVisits}
                onChange={(e) => setFamilyVisits(Number(e.target.value))}
                style={{ display: 'block', width: 220, marginTop: 6 }}
              />
            </label>
            <button
              type="button"
              onClick={() => setMembershipDone('Demo Membership Enrolled locally (No payment processed).')}
              style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '10px 16px', fontWeight: 700, cursor: 'pointer' }}
            >
              Join Selected Plan (Demo)
            </button>
          </div>
          {membershipDone && (
            <div style={{ marginTop: 10, background: '#ECFDF5', color: '#065F46', padding: 10, borderRadius: 8, fontSize: '0.83rem', fontWeight: 700 }}>
              {membershipDone}
            </div>
          )}
        </section>
      );
    }

    if (cfg.specialFeature === 'cost-estimator') {
      return (
        <section style={{ ...cardStyle, padding: 22, borderLeft: `5px solid ${cfg.theme.primary}` }}>
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: cfg.theme.primary }}>
            SPECIAL FEATURE · TREATMENT COST ESTIMATOR + FREE CONSULTATION (SAMPLE INR)
          </div>
          <h2 style={{ margin: '4px 0 12px', fontFamily: cfg.theme.headingFont, fontSize: '1.35rem' }}>
            Estimate Your Dental Treatment Cost
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
            {cfg.treatments.map((tr) => (
              <div key={tr.id} style={{ background: cfg.theme.bg, padding: 12, borderRadius: 10, border: `1px solid ${cfg.theme.border}` }}>
                <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>{tr.name}</div>
                <div style={{ fontSize: '0.8rem', color: cfg.theme.primary, fontWeight: 700 }}>₹{tr.priceInr.toLocaleString('en-IN')} / unit (Sample)</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
                  <button
                    type="button"
                    onClick={() => setEstQty((p) => ({ ...p, [tr.id]: Math.max(0, (p[tr.id] || 0) - 1) }))}
                    style={{ width: 28, height: 28, borderRadius: 6, border: `1px solid ${cfg.theme.border}`, background: '#FFFFFF', fontWeight: 800, cursor: 'pointer' }}
                  >
                    −
                  </button>
                  <strong style={{ fontSize: '0.9rem' }}>{estQty[tr.id] || 0}</strong>
                  <button
                    type="button"
                    onClick={() => setEstQty((p) => ({ ...p, [tr.id]: (p[tr.id] || 0) + 1 }))}
                    style={{ width: 28, height: 28, borderRadius: 6, border: `1px solid ${cfg.theme.border}`, background: '#FFFFFF', fontWeight: 800, cursor: 'pointer' }}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, background: '#0F172A', color: '#FFFFFF', padding: 14, borderRadius: 10 }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#94A3B8' }}>ESTIMATED SAMPLE TOTAL</div>
              <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#5EEAD4' }}>
                ₹{estTotalInr.toLocaleString('en-IN')} <span style={{ fontSize: '0.8rem', color: '#CBD5E1' }}>(Demo Estimate)</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setBookTreatment(`Estimated Plan (₹${estTotalInr.toLocaleString('en-IN')})`);
                navigate('appointments');
              }}
              style={{ background: cfg.theme.accent, color: '#0F172A', border: 'none', borderRadius: 8, padding: '10px 16px', fontWeight: 800, cursor: 'pointer' }}
            >
              Book Free Consultation (Demo) →
            </button>
          </div>
        </section>
      );
    }

    if (cfg.specialFeature === 'online-consult-flow') {
      return (
        <section style={{ ...cardStyle, padding: 22, borderLeft: `5px solid ${cfg.theme.primary}` }}>
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: cfg.theme.primary }}>
            SPECIAL FEATURE · ONLINE DENTIST CONSULTATION FLOW (DEMO)
          </div>
          <h2 style={{ margin: '4px 0 12px', fontFamily: cfg.theme.headingFont, fontSize: '1.35rem' }}>
            Step {consultStep} of 4 · Guided Teledentistry Review
          </h2>
          <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
            {([1, 2, 3, 4] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setConsultStep(s)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 999,
                  border: 'none',
                  background: consultStep === s ? cfg.theme.primary : cfg.theme.bg,
                  color: consultStep === s ? '#FFFFFF' : cfg.theme.text,
                  fontWeight: 700,
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                }}
              >
                Step {s}
              </button>
            ))}
          </div>
          {consultStep === 1 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['Tooth Sensitivity / Cavity', 'Veneer / Smile Makeover', 'Clear Aligner Inquiry', 'Missing Tooth / Implant'].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setConsultConcern(c);
                    setConsultStep(2);
                  }}
                  style={{
                    padding: '9px 14px',
                    borderRadius: 8,
                    border: consultConcern === c ? `2px solid ${cfg.theme.primary}` : `1px solid ${cfg.theme.border}`,
                    background: cfg.theme.surface,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
          {consultStep === 2 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.84rem' }}>Concern: <strong>{consultConcern}</strong> · Demo Attachment: <strong>{consultPhotoName}</strong></span>
              <button type="button" onClick={() => { setConsultPhotoName('Sample_Front_Arch_Note.jpg (Demo)'); setConsultStep(3); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>
                Attach Demo Photo & Continue →
              </button>
            </div>
          )}
          {consultStep === 3 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <select value={consultDentistId} onChange={(e) => setConsultDentistId(e.target.value)} style={{ padding: '8px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                {cfg.dentists.map((d) => <option key={d.id} value={d.id}>{d.name} · {d.role}</option>)}
              </select>
              <button type="button" onClick={() => setConsultStep(4)} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>
                Proceed to Demo Video Room →
              </button>
            </div>
          )}
          {consultStep === 4 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <button type="button" onClick={() => setConsultJoined((v) => !v)} style={{ background: cfg.theme.accent, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '9px 16px', fontWeight: 700, cursor: 'pointer' }}>
                {consultJoined ? 'End Simulated Video Call' : 'Start Simulated Video Consult'}
              </button>
              {consultJoined && <span style={{ fontSize: '0.84rem', color: '#059669', fontWeight: 700 }}>Demo Room Live (No real camera or patient data used).</span>}
            </div>
          )}
        </section>
      );
    }

    if (cfg.specialFeature === 'emi-insurance') {
      const monthly = Math.round(emiAmount / emiMonths);
      return (
        <section style={{ ...cardStyle, padding: 22, borderLeft: `5px solid ${cfg.theme.primary}` }}>
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: cfg.theme.primary }}>
            SPECIAL FEATURE · ZERO-COST EMI CALCULATOR & INSURANCE CHECK (SAMPLE DEMO)
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18, marginTop: 10 }}>
            <div>
              <h2 style={{ margin: '0 0 8px', fontFamily: cfg.theme.headingFont, fontSize: '1.25rem' }}>0% Interest EMI Calculator</h2>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: 8 }}>
                Treatment Value: ₹{emiAmount.toLocaleString('en-IN')}
                <input type="range" min={10000} max={180000} step={2000} value={emiAmount} onChange={(e) => setEmiAmount(Number(e.target.value))} style={{ width: '100%' }} />
              </label>
              <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
                {[3, 6, 9, 12, 18].map((m) => (
                  <button key={m} type="button" onClick={() => setEmiMonths(m)} style={{ padding: '5px 10px', borderRadius: 6, border: `1px solid ${cfg.theme.border}`, background: emiMonths === m ? cfg.theme.primary : '#FFFFFF', color: emiMonths === m ? '#FFFFFF' : cfg.theme.text, fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>
                    {m} mo
                  </button>
                ))}
              </div>
              <div style={{ fontSize: '1.35rem', fontWeight: 800, color: cfg.theme.primary }}>
                ₹{monthly.toLocaleString('en-IN')} / month <span style={{ fontSize: '0.76rem', color: cfg.theme.muted }}>(0% EMI Sample)</span>
              </div>
            </div>
            <div style={{ background: cfg.theme.bg, padding: 14, borderRadius: 10 }}>
              <h3 style={{ margin: '0 0 8px', fontSize: '1rem', fontWeight: 800 }}>Corporate / TPA Dental Coverage Check</h3>
              <select value={insurerName} onChange={(e) => setInsurerName(e.target.value)} style={{ width: '100%', padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, marginBottom: 10 }}>
                <option>Star Health Dental OPD (Sample)</option>
                <option>ICICI Lombard Corporate Wellness (Sample)</option>
                <option>HDFC Ergo Dental Rider (Sample)</option>
              </select>
              <button type="button" onClick={() => setInsCheckResult(`Sample Eligibility Verified: Up to ₹15,000/yr OPD dental cover under ${insurerName}.`)} style={{ background: cfg.theme.accent, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>
                Check Coverage (Demo)
              </button>
              {insCheckResult && <div style={{ marginTop: 8, fontSize: '0.8rem', color: '#065F46', fontWeight: 700 }}>{insCheckResult}</div>}
            </div>
          </div>
        </section>
      );
    }

    // T5: Before/After Smile Slider + Overseas Visit Planner preview
    return (
      <section style={{ ...cardStyle, padding: 22, borderLeft: `5px solid ${cfg.theme.primary}` }}>
        <div style={{ fontSize: '0.74rem', fontWeight: 700, color: cfg.theme.primary }}>
          SPECIAL FEATURE · INTERACTIVE BEFORE/AFTER SMILE SLIDER (SAMPLE)
        </div>
        <h2 style={{ margin: '4px 0 12px', fontFamily: cfg.theme.headingFont, fontSize: '1.35rem' }}>
          Drag to Compare Sample Smile Transformation
        </h2>
        <div style={{ position: 'relative', width: '100%', maxWidth: 680, height: 280, borderRadius: 12, overflow: 'hidden', border: `1px solid ${cfg.theme.border}` }}>
          <img src={cfg.images.smileAfter} alt="After Sample Smile" loading="lazy" decoding="async" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - sliderPct}% 0 0)` }}>
            <img src={cfg.images.smileBefore} alt="Before Sample Smile" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 10, flexWrap: 'wrap' }}>
          <label style={{ fontSize: '0.82rem', fontWeight: 700 }}>
            Compare Reveal ({sliderPct}% Before / {100 - sliderPct}% After):
            <input type="range" min={0} max={100} value={sliderPct} onChange={(e) => setSliderPct(Number(e.target.value))} style={{ marginLeft: 10, verticalAlign: 'middle' }} />
          </label>
          <button type="button" onClick={() => navigate('international')} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer', fontSize: '0.82rem' }}>
            Open Overseas Visit Planner →
          </button>
        </div>
      </section>
    );
  };

  const renderHome = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      {/* 1. Hero (building) */}
      <section
        className="ds-hero"
        style={{
          background: cfg.theme.heroBg,
          color: cfg.theme.heroText,
          borderRadius: cfg.theme.radius,
          padding: 28,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: 24,
          alignItems: 'center',
        }}
      >
        <div>
          <span style={{ display: 'inline-block', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.05em', opacity: 0.9, marginBottom: 10 }}>
            {cfg.tagline.toUpperCase()}
          </span>
          <h1 style={{ fontFamily: cfg.theme.headingFont, fontSize: 'clamp(1.75rem, 3vw, 2.45rem)', lineHeight: 1.15, margin: '0 0 12px', color: cfg.theme.heroText }}>
            {cfg.heroTitle}
          </h1>
          <p style={{ opacity: 0.9, fontSize: '0.94rem', lineHeight: 1.6, margin: '0 0 20px' }}>{cfg.heroSub}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button type="button" onClick={() => navigate('appointments')} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '11px 18px', fontWeight: 700, cursor: 'pointer' }}>
              Book Appointment
            </button>
            <button type="button" onClick={() => navigate('prices-plans')} style={{ background: '#FFFFFF', color: '#0F172A', border: 'none', borderRadius: 8, padding: '11px 18px', fontWeight: 700, cursor: 'pointer' }}>
              Prices & Plans
            </button>
          </div>
        </div>
        <img src={cfg.images.building} alt={cfg.brandName} style={{ width: '100%', height: 260, objectFit: 'cover', borderRadius: cfg.theme.radius }} />
      </section>

      {/* 2. Quick Booking Strip (dentalChair) */}
      <section style={{ ...cardStyle, padding: 18, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, alignItems: 'center' }}>
        <img src={cfg.images.dentalChair} alt="Modern Dental Chair Operatory" style={{ width: '100%', height: 150, objectFit: 'cover', borderRadius: 10 }} />
        <div>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.primary }}>QUICK CHAIR BOOKING · DEMO</div>
          <h2 style={{ margin: '4px 0 8px', fontSize: '1.15rem', fontWeight: 800 }}>Reserve Your Visit in 30 Seconds</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <select value={bookTreatment} onChange={(e) => setBookTreatment(e.target.value)} style={{ padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, fontSize: '0.82rem' }}>
              {cfg.treatments.map((t) => <option key={t.id} value={t.name}>{t.name}</option>)}
            </select>
            <select value={bookBranch} onChange={(e) => setBookBranch(e.target.value)} style={{ padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, fontSize: '0.82rem' }}>
              {cfg.branches.map((b) => <option key={b.name} value={b.name}>{b.name}</option>)}
            </select>
            <button type="button" onClick={() => navigate('appointments')} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer', fontSize: '0.82rem' }}>
              Pick Time Slot →
            </button>
          </div>
        </div>
      </section>

      {/* Signature Special Feature */}
      {renderSpecialFeature()}

      {/* 3. Treatments (trtRootCanal, trtImplants, trtAligners, trtWhitening) */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont, fontSize: '1.45rem' }}>Core Dental Treatments (Sample)</h2>
          <button type="button" onClick={() => navigate('treatments')} style={{ background: 'none', border: 'none', color: cfg.theme.primary, fontWeight: 700, cursor: 'pointer' }}>All Treatments →</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
          {cfg.treatments.map((tr) => (
            <div key={tr.id} style={{ ...cardStyle, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <img src={cfg.images[tr.imageKey]} alt={tr.name} style={{ width: '100%', height: 150, objectFit: 'cover' }} />
              <div style={{ padding: 14, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 8 }}>
                <div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 700, color: cfg.theme.primary }}>From ₹{tr.priceInr.toLocaleString('en-IN')} (Sample)</div>
                  <h3 style={{ margin: '4px 0', fontSize: '0.98rem', fontWeight: 800 }}>{tr.name}</h3>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: cfg.theme.muted }}>{tr.summary}</p>
                </div>
                <button type="button" onClick={() => navigate('treatment-detail', tr.id)} style={{ alignSelf: 'flex-start', background: 'none', border: 'none', padding: 0, color: cfg.theme.primary, fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}>
                  View Procedure →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Why Choose Us (sterilisation, equipment, xray) */}
      <section>
        <h2 style={{ margin: '0 0 14px', fontFamily: cfg.theme.headingFont, fontSize: '1.45rem' }}>Why Choose {cfg.brandName}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          {cfg.whyChooseUs.map((w) => (
            <div key={w.title} style={{ ...cardStyle, overflow: 'hidden' }}>
              <img src={cfg.images[w.imgKey]} alt={w.title} style={{ width: '100%', height: 155, objectFit: 'cover' }} />
              <div style={{ padding: 14 }}>
                <h3 style={{ margin: '0 0 4px', fontSize: '1rem', fontWeight: 800 }}>{w.title}</h3>
                <p style={{ margin: 0, fontSize: '0.82rem', color: cfg.theme.muted }}>{w.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Plans & Offers */}
      <section>
        <h2 style={{ margin: '0 0 14px', fontFamily: cfg.theme.headingFont, fontSize: '1.45rem' }}>Plans & Special Offers (Sample INR)</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
          {cfg.plans.map((p) => (
            <div key={p.id} style={{ ...cardStyle, padding: 18 }}>
              {p.badge && <span style={{ display: 'inline-block', background: cfg.theme.accent, color: '#FFFFFF', fontSize: '0.7rem', fontWeight: 700, padding: '2px 8px', borderRadius: 999, marginBottom: 6 }}>{p.badge}</span>}
              <h3 style={{ margin: '0 0 6px', fontSize: '1.05rem', fontWeight: 800 }}>{p.name}</h3>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: cfg.theme.primary, marginBottom: 8 }}>{p.priceInr}</div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.8rem', color: cfg.theme.muted, lineHeight: 1.7 }}>
                {p.perks.map((pk) => <li key={pk}>{pk}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Before / After (smileBefore & smileAfter) */}
      <section style={{ ...cardStyle, padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont, fontSize: '1.35rem' }}>Smile Gallery — Before & After (Sample)</h2>
          <button type="button" onClick={() => navigate('smile-gallery')} style={{ background: 'none', border: 'none', color: cfg.theme.primary, fontWeight: 700, cursor: 'pointer' }}>Open Gallery →</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
          <img src={cfg.images.smileBefore} alt="Sample Smile Before Treatment" style={{ width: '100%', height: 195, objectFit: 'cover', borderRadius: 10 }} />
          <img src={cfg.images.smileAfter} alt="Sample Smile After Treatment" style={{ width: '100%', height: 195, objectFit: 'cover', borderRadius: 10 }} />
        </div>
      </section>

      {/* 7. Dentists (doc1..doc4) */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont, fontSize: '1.45rem' }}>MDS Dental Specialists (Sample)</h2>
          <button type="button" onClick={() => navigate('dentists')} style={{ background: 'none', border: 'none', color: cfg.theme.primary, fontWeight: 700, cursor: 'pointer' }}>All Dentists →</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
          {cfg.dentists.map((d) => (
            <div key={d.id} style={{ ...cardStyle, padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <img src={cfg.images[d.photoKey]} alt={d.name} style={{ width: 64, height: 64, borderRadius: 12, objectFit: 'cover' }} />
                <div>
                  <h3 style={{ margin: 0, fontSize: '0.96rem', fontWeight: 800 }}>{d.name}</h3>
                  <div style={{ fontSize: '0.78rem', color: cfg.theme.primary, fontWeight: 700 }}>{d.role}</div>
                  <div style={{ fontSize: '0.72rem', color: cfg.theme.muted }}>{d.experienceYears} yrs · ★ {d.rating}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
                <button type="button" onClick={() => navigate('dentist-profile', d.id)} style={{ flex: 1, background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, borderRadius: 7, padding: '7px', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>Profile</button>
                <button type="button" onClick={() => { setBookDentist(d.name); navigate('appointments'); }} style={{ flex: 1, background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 7, padding: '7px', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>Book</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Patient Stories: Child, Adult, Senior (patChild, patAdult, patSenior) */}
      <section>
        <h2 style={{ margin: '0 0 14px', fontFamily: cfg.theme.headingFont, fontSize: '1.45rem' }}>Care Across Every Age (Sample Stories)</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          {[
            { name: 'Aarav K., Age 8 (Child Story)', img: cfg.images.patChild, quote: 'Gentle painless fluoride shield and joyful kids corner checkup (Sample).' },
            { name: 'Neha M., Age 31 (Adult Story)', img: cfg.images.patAdult, quote: 'Clear aligners closed my spacing in 8 months with digital scans (Sample).' },
            { name: 'Rajeshwar V., Age 67 (Senior Story)', img: cfg.images.patSenior, quote: 'Implant-retained overdenture restored comfortable chewing in one week (Sample).' },
          ].map((st) => (
            <div key={st.name} style={{ ...cardStyle, overflow: 'hidden' }}>
              <img src={st.img} alt={st.name} style={{ width: '100%', height: 175, objectFit: 'cover' }} />
              <div style={{ padding: 14 }}>
                <p style={{ margin: '0 0 6px', fontSize: '0.84rem', color: cfg.theme.text }}>“{st.quote}”</p>
                <div style={{ fontSize: '0.76rem', fontWeight: 700, color: cfg.theme.primary }}>{st.name}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. FAQs */}
      <section style={{ ...cardStyle, padding: 20 }}>
        <h2 style={{ margin: '0 0 12px', fontFamily: cfg.theme.headingFont, fontSize: '1.3rem' }}>Frequently Asked Questions</h2>
        {[
          { q: 'Are dentists, prices, and reviews sample data?', a: 'Yes — all dentist profiles, INR tariffs, reviews, and before/after plates are clearly marked Sample Data.' },
          { q: 'How are instruments sterilised between patients?', a: 'Every clinic runs a documented 7-step ultrasonic + Class-B vacuum autoclave cycle with barcoded pouch logs.' },
        ].map((f, idx) => (
          <div key={f.q} style={{ borderBottom: `1px solid ${cfg.theme.border}`, padding: '10px 0' }}>
            <button type="button" onClick={() => setOpenFaq(openFaq === idx ? null : idx)} style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', color: cfg.theme.text }}>
              <span>{f.q}</span>
              <span>{openFaq === idx ? '−' : '+'}</span>
            </button>
            {openFaq === idx && <div style={{ fontSize: '0.82rem', color: cfg.theme.muted, marginTop: 6 }}>{f.a}</div>}
          </div>
        ))}
      </section>
    </div>
  );

  const renderPage = () => {
    switch (page) {
      case 'about':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ ...cardStyle, padding: 24 }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.primary }}>ABOUT {cfg.brandName.toUpperCase()} · SAMPLE DATA</span>
              <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '6px 0 8px' }}>Clinical Standards, Reception & Sterilisation</h1>
              <p style={{ color: cfg.theme.muted, lineHeight: 1.65, margin: 0 }}>{cfg.heroSub}</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
              {[
                { label: 'Reception Concierge', img: cfg.images.reception },
                { label: 'Calm Patient Waiting Lounge', img: cfg.images.waitingArea },
                { label: '3D CBCT & Digital X-Ray Suite', img: cfg.images.xray },
              ].map((fac) => (
                <div key={fac.label} style={{ ...cardStyle, overflow: 'hidden' }}>
                  <img src={fac.img} alt={fac.label} style={{ width: '100%', height: 185, objectFit: 'cover' }} />
                  <div style={{ padding: 14, fontWeight: 800 }}>{fac.label} (Sample)</div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'treatments':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>Dental Treatments & Procedures</h1>
              <input type="search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search treatments..." style={{ padding: '8px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
              {filteredTreatments.map((tr) => (
                <div key={tr.id} style={{ ...cardStyle, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <img src={cfg.images[tr.imageKey]} alt={tr.name} style={{ width: '100%', height: 165, objectFit: 'cover' }} />
                  <div style={{ padding: 16, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 10 }}>
                    <div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: cfg.theme.primary }}>₹{tr.priceInr.toLocaleString('en-IN')} · {tr.duration}</div>
                      <h2 style={{ margin: '4px 0', fontSize: '1.05rem', fontWeight: 800 }}>{tr.name}</h2>
                      <p style={{ margin: 0, fontSize: '0.82rem', color: cfg.theme.muted }}>{tr.summary}</p>
                    </div>
                    <button type="button" onClick={() => navigate('treatment-detail', tr.id)} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 12px', fontWeight: 700, cursor: 'pointer' }}>
                      Treatment Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'treatment-detail':
        return (
          <div style={{ ...cardStyle, overflow: 'hidden', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))' }}>
            <img src={cfg.images[activeTreatment.imageKey]} alt={activeTreatment.name} style={{ width: '100%', height: '100%', minHeight: 240, objectFit: 'cover' }} />
            <div style={{ padding: 24 }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.primary }}>SAMPLE PROCEDURE GUIDE</span>
              <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '6px 0 8px' }}>{activeTreatment.name}</h1>
              <p style={{ color: cfg.theme.muted }}>{activeTreatment.summary}</p>
              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: cfg.theme.primary, marginBottom: 12 }}>
                Sample Tariff: ₹{activeTreatment.priceInr.toLocaleString('en-IN')} · {activeTreatment.duration} · {activeTreatment.warranty}
              </div>
              <ol style={{ paddingLeft: 18, fontSize: '0.84rem', color: cfg.theme.text, lineHeight: 1.8 }}>
                {activeTreatment.steps.map((s) => <li key={s}>{s}</li>)}
              </ol>
              <button type="button" onClick={() => { setBookTreatment(activeTreatment.name); navigate('appointments'); }} style={{ marginTop: 14, background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '10px 18px', fontWeight: 700, cursor: 'pointer' }}>
                Book {activeTreatment.name} (Demo)
              </button>
            </div>
          </div>
        );

      case 'dentists':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>Our MDS Dentists (Sample)</h1>
              <select value={branchFilter} onChange={(e) => setBranchFilter(e.target.value)} style={{ padding: '8px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                <option value="All">All Branches</option>
                {Array.from(new Set(cfg.dentists.map((d) => d.branch))).map((br) => (
                  <option key={br} value={br}>{br}</option>
                ))}
              </select>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
              {filteredDentists.map((d) => (
                <div key={d.id} style={{ ...cardStyle, padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <img src={cfg.images[d.photoKey]} alt={d.name} style={{ width: 68, height: 68, borderRadius: 12, objectFit: 'cover' }} />
                    <div>
                      <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 800 }}>{d.name}</h2>
                      <div style={{ fontSize: '0.78rem', color: cfg.theme.primary, fontWeight: 700 }}>{d.role}</div>
                      <div style={{ fontSize: '0.74rem', color: cfg.theme.muted }}>{d.branch} · {d.experienceYears} yrs</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: cfg.theme.muted }}>{d.qualifications} · {d.timings}</div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button type="button" onClick={() => navigate('dentist-profile', d.id)} style={{ flex: 1, background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, borderRadius: 7, padding: '8px', fontWeight: 700, cursor: 'pointer' }}>Profile</button>
                    <button type="button" onClick={() => { setBookDentist(d.name); navigate('appointments'); }} style={{ flex: 1, background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 7, padding: '8px', fontWeight: 700, cursor: 'pointer' }}>Book Slot</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'dentist-profile':
        return (
          <div style={{ ...cardStyle, padding: 24, maxWidth: 840, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap' }}>
              <img src={cfg.images[activeDentist.photoKey]} alt={activeDentist.name} style={{ width: 118, height: 118, borderRadius: 14, objectFit: 'cover' }} />
              <div>
                <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 4px' }}>{activeDentist.name}</h1>
                <div style={{ fontWeight: 700, color: cfg.theme.primary }}>{activeDentist.role} · {activeDentist.qualifications}</div>
                <div style={{ fontSize: '0.84rem', color: cfg.theme.muted }}>{activeDentist.branch} · Languages: {activeDentist.languages.join(', ')}</div>
              </div>
            </div>
            <p style={{ margin: 0, lineHeight: 1.65 }}>{activeDentist.bio}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {activeDentist.slots.map((sl) => (
                <button key={sl} type="button" onClick={() => { setBookDentist(activeDentist.name); setBookSlot(sl); navigate('appointments'); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>
                  Book {sl}
                </button>
              ))}
            </div>
          </div>
        );

      case 'appointments':
        return (
          <div style={{ ...cardStyle, padding: 24, maxWidth: 780, margin: '0 auto' }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 6px' }}>Book Dental Appointment (Demo)</h1>
            <p style={{ fontSize: '0.84rem', color: cfg.theme.muted, margin: '0 0 16px' }}>Simulated booking flow — collect no real patient or card details.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (isSubmitting) return;
                if (!visitorName.trim()) {
                  setBookError('Please enter a sample visitor name.');
                  setBookSuccess(null);
                  return;
                }
                if (!isValidPhone(visitorPhone)) {
                  setBookError('Please enter a valid 8–15 digit demo mobile number.');
                  setBookSuccess(null);
                  return;
                }
                if (!isNotPastDate(bookDate)) {
                  setBookError('Please choose today or a future date.');
                  setBookSuccess(null);
                  return;
                }
                setBookError(null);
                setIsSubmitting(true);
                setBookSuccess(`Demo Confirmed: ${clampText(visitorName.trim(), 80)} with ${bookDentist} for ${bookTreatment} at ${bookBranch} on ${bookDate} (${bookSlot}).`);
                setTimeout(() => setIsSubmitting(false), 350);
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))', gap: 10 }}>
                <select aria-label="Branch" value={bookBranch} onChange={(e) => setBookBranch(e.target.value)} style={{ padding: '9px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                  {cfg.branches.map((b) => <option key={b.name} value={b.name}>{b.name}</option>)}
                </select>
                <select aria-label="Treatment" value={bookTreatment} onChange={(e) => setBookTreatment(e.target.value)} style={{ padding: '9px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                  {cfg.treatments.map((t) => <option key={t.id} value={t.name}>{t.name}</option>)}
                  {bookTreatment.startsWith('Estimated Plan') && <option value={bookTreatment}>{bookTreatment}</option>}
                </select>
                <select aria-label="Dentist" value={bookDentist} onChange={(e) => setBookDentist(e.target.value)} style={{ padding: '9px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                  {cfg.dentists.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
                </select>
                <input type="date" aria-label="Preferred Date" min={getTodayIso()} value={bookDate} onChange={(e) => setBookDate(e.target.value)} style={{ padding: '9px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }} />
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['09:30 AM', '10:30 AM', '12:30 PM', '04:00 PM', '06:00 PM'].map((s) => (
                  <button key={s} type="button" onClick={() => setBookSlot(s)} style={{ padding: '7px 12px', borderRadius: 8, border: bookSlot === s ? `2px solid ${cfg.theme.primary}` : `1px solid ${cfg.theme.border}`, background: cfg.theme.surface, fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}>{s}</button>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))', gap: 10 }}>
                <input type="text" maxLength={80} aria-label="Sample Visitor Name" placeholder="Sample Visitor Name" value={visitorName} onChange={(e) => setVisitorName(e.target.value)} style={{ padding: '9px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }} />
                <input type="tel" maxLength={15} aria-label="Demo Mobile" placeholder="Demo Mobile" value={visitorPhone} onChange={(e) => setVisitorPhone(e.target.value)} style={{ padding: '9px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }} />
              </div>
              <button type="submit" disabled={isSubmitting} style={{ alignSelf: 'flex-start', background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '10px 18px', fontWeight: 700, cursor: isSubmitting ? 'wait' : 'pointer', opacity: isSubmitting ? 0.75 : 1 }}>Confirm Demo Chair</button>
              {bookError && <div role="alert" style={{ color: '#DC2626', fontWeight: 700, fontSize: '0.84rem' }}>{bookError}</div>}
              {bookSuccess && <div role="status" style={{ background: '#ECFDF5', color: '#065F46', padding: 10, borderRadius: 8, fontWeight: 700, fontSize: '0.84rem' }}>{bookSuccess}</div>}
            </form>
          </div>
        );

      case 'prices-plans':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>Prices & Dental Plans (Sample INR)</h1>
            {renderSpecialFeature()}
            <div style={{ ...cardStyle, padding: 18, overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
                <thead>
                  <tr style={{ textAlign: 'left', borderBottom: `1px solid ${cfg.theme.border}` }}>
                    <th style={{ padding: 10 }}>Procedure (Sample)</th>
                    <th style={{ padding: 10 }}>Duration</th>
                    <th style={{ padding: 10 }}>Warranty Note</th>
                    <th style={{ padding: 10 }}>Sample Tariff</th>
                  </tr>
                </thead>
                <tbody>
                  {cfg.treatments.map((tr) => (
                    <tr key={tr.id} style={{ borderBottom: `1px solid ${cfg.theme.border}` }}>
                      <td style={{ padding: 10, fontWeight: 700 }}>{tr.name}</td>
                      <td style={{ padding: 10 }}>{tr.duration}</td>
                      <td style={{ padding: 10 }}>{tr.warranty}</td>
                      <td style={{ padding: 10, fontWeight: 800, color: cfg.theme.primary }}>₹{tr.priceInr.toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'smile-gallery':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>Smile Gallery — Sample Transformations</h1>
            <div style={{ ...cardStyle, padding: 20 }}>
              <div style={{ position: 'relative', width: '100%', maxWidth: 720, height: 300, borderRadius: 12, overflow: 'hidden', border: `1px solid ${cfg.theme.border}`, margin: '0 auto' }}>
                <img src={cfg.images.smileAfter} alt="After Smile Sample" loading="lazy" decoding="async" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - sliderPct}% 0 0)` }}>
                  <img src={cfg.images.smileBefore} alt="Before Smile Sample" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </div>
              <div style={{ textAlign: 'center', marginTop: 12 }}>
                <input type="range" min={0} max={100} value={sliderPct} onChange={(e) => setSliderPct(Number(e.target.value))} style={{ width: 260 }} />
                <div style={{ fontSize: '0.8rem', color: cfg.theme.muted }}>Slide handle to compare sample Before & After alignment ({sliderPct}%)</div>
              </div>
            </div>
          </div>
        );

      case 'online-consult':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>Online Dentist Consultation (Demo)</h1>
            <section style={{ ...cardStyle, padding: 22 }}>
              <p style={{ color: cfg.theme.muted, marginTop: 0 }}>Guided virtual checkup for second opinions, aligner progress, or post-extraction review.</p>
              <button type="button" onClick={() => setConsultJoined((v) => !v)} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '10px 16px', fontWeight: 700, cursor: 'pointer' }}>
                {consultJoined ? 'Leave Demo Tele-Dental Room' : 'Launch Simulated Tele-Dental Room'}
              </button>
              {consultJoined && <div style={{ marginTop: 12, background: '#ECFDF5', color: '#065F46', padding: 10, borderRadius: 8, fontWeight: 700, fontSize: '0.83rem' }}>Simulated Teledentistry Room Active (No camera/mic accessed).</div>}
            </section>
          </div>
        );

      case 'international':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ ...cardStyle, overflow: 'hidden', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
              <img src={cfg.images.international} alt="International Dental Tourism Lounge" style={{ width: '100%', height: '100%', minHeight: 230, objectFit: 'cover' }} />
              <div style={{ padding: 24 }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.primary }}>OVERSEAS DENTAL VISIT PLANNER · DEMO</span>
                <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '6px 0 8px' }}>International Patients Desk</h1>
                <p style={{ fontSize: '0.85rem', color: cfg.theme.muted }}>Plan clinic days, airport pickup, and sample treatment windows across our flagship hubs.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
                  <select value={overseasProc} onChange={(e) => setOverseasProc(e.target.value)} style={{ padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                    <option value="implants">Guided Dental Implants (Recommended Stay: 7 Days)</option>
                    <option value="veneers">Porcelain Smile Veneers (Recommended Stay: 5 Days)</option>
                    <option value="rct">Root Canal + Zirconia Crowns (Recommended Stay: 3 Days)</option>
                  </select>
                  <select value={overseasCity} onChange={(e) => setOverseasCity(e.target.value)} style={{ padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                    {cfg.branches.map((b) => <option key={b.name} value={b.name}>{b.name}</option>)}
                  </select>
                  <div style={{ background: cfg.theme.bg, padding: 10, borderRadius: 8, fontSize: '0.82rem', fontWeight: 700 }}>
                    Suggested Clinical Window: {overseasProc === 'implants' ? '7 Days (Day 1 CBCT -> Day 2 Placement -> Day 6 Crown Trial)' : overseasProc === 'veneers' ? '5 Days (Day 1 Scan -> Day 4 Bond)' : '3 Days (Same-Day CAD/CAM)'} at {overseasCity}
                  </div>
                  <button type="button" onClick={() => setOverseasBooked(true)} style={{ alignSelf: 'flex-start', background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '9px 16px', fontWeight: 700, cursor: 'pointer' }}>
                    Generate Overseas Visit Itinerary (Demo)
                  </button>
                  {overseasBooked && <div style={{ color: '#065F46', fontSize: '0.82rem', fontWeight: 700 }}>Demo Itinerary Saved Locally (Airport Transfer Included in Simulation).</div>}
                </div>
              </div>
            </div>
          </div>
        );

      case 'branches':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>Branches & Contact</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
              {cfg.branches.map((b) => (
                <div key={b.name} style={{ ...cardStyle, padding: 18 }}>
                  <h2 style={{ margin: '0 0 6px', fontSize: '1.05rem', fontWeight: 800 }}>{b.name}</h2>
                  <div style={{ fontSize: '0.82rem', color: cfg.theme.muted, marginBottom: 6 }}>{b.address}</div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: cfg.theme.primary }}>{b.phone}</div>
                  <div style={{ fontSize: '0.76rem', color: cfg.theme.muted, marginTop: 4 }}>{b.hours}</div>
                </div>
              ))}
            </div>
            <div style={{ ...cardStyle, padding: 20 }}>
              <h2 style={{ margin: '0 0 10px', fontSize: '1.1rem' }}>Send a Demo Callback Request</h2>
              <button type="button" onClick={() => setContactMsg('Demo callback logged locally — no real details transmitted.')} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '9px 16px', fontWeight: 700, cursor: 'pointer' }}>
                Request Demo Callback
              </button>
              {contactMsg && <div style={{ marginTop: 10, fontSize: '0.82rem', fontWeight: 700, color: '#065F46' }}>{contactMsg}</div>}
            </div>
          </div>
        );

      case 'home':
      default:
        return renderHome();
    }
  };

  return (
    <NavigationShell
      navMode={doc.navMode}
      brandName={cfg.brandName}
      logoIcon={doc.logoIcon}
      navItems={navItems}
      ctaLabel="Book Chair"
      activeNavId={page}
      onNavigate={(navId) => navigate(NAV_TO_PAGE[navId] || 'home')}
    >
      <style>{`.ds-hero h1 { color: ${cfg.theme.heroText} !important; }`}</style>
      <div style={{ fontFamily: cfg.theme.bodyFont, background: cfg.theme.bg, color: cfg.theme.text, minHeight: '100vh' }}>
        {/* Top Utility Strip */}
        <div style={{ background: cfg.theme.primary, color: '#FFFFFF', padding: '8px 20px', fontSize: '0.78rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <strong>Dental Helpline: {cfg.helpline}</strong>
            <span>· Sample Data & Demo Bookings</span>
          </div>
          <button type="button" onClick={() => navigate('branches')} style={{ background: 'rgba(255,255,255,0.18)', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '4px 10px', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}>
            Locate Branch
          </button>
        </div>

        {/* Breadcrumbs */}
        {page !== 'home' && (
          <div style={{ background: cfg.theme.surface, borderBottom: `1px solid ${cfg.theme.border}`, padding: '8px 24px', fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <button type="button" onClick={() => navigate('home')} style={{ background: 'none', border: 'none', color: cfg.theme.primary, fontWeight: 700, cursor: 'pointer', padding: 0 }}>{cfg.brandName}</button>
              <span style={{ margin: '0 8px' }}>/</span>
              <strong>{page}</strong>
            </div>
            <span style={{ fontSize: '0.74rem', color: cfg.theme.muted }}>Demo Dental Portal · No real patient data collected</span>
          </div>
        )}

        <main style={{ maxWidth: 1180, margin: '0 auto', padding: '24px 20px' }}>{renderPage()}</main>

        {/* 12-Page Footer */}
        <footer style={{ background: '#0F172A', color: '#CBD5E1', padding: '28px 20px', marginTop: 28 }}>
          <div style={{ maxWidth: 1180, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 18 }}>
            <div>
              <div style={{ fontWeight: 800, color: '#FFFFFF', marginBottom: 6 }}>{cfg.brandName}</div>
              <div style={{ fontSize: '0.78rem', color: '#94A3B8' }}>{cfg.tagline}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {navItems.slice(0, 5).map((n) => (
                <button key={`df1-${n.id}`} type="button" onClick={() => navigate(n.id as DentalPageId)} style={{ background: 'none', border: 'none', color: '#CBD5E1', textAlign: 'left', padding: 0, fontSize: '0.8rem', cursor: 'pointer' }}>{n.label}</button>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {navItems.slice(5).map((n) => (
                <button key={`df2-${n.id}`} type="button" onClick={() => navigate(n.id as DentalPageId)} style={{ background: 'none', border: 'none', color: '#CBD5E1', textAlign: 'left', padding: 0, fontSize: '0.8rem', cursor: 'pointer' }}>{n.label}</button>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </NavigationShell>
  );
};
