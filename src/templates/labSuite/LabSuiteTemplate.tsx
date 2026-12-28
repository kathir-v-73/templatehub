import React, { useMemo, useState } from 'react';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { clampText, getTodayIso, isNotPastDate, isValidPhone, usePersistedTemplatePage } from '../shared/templateUtils';
import { LAB_CHAINS, LabPageId, LabTemplateId, LabTestItem } from './labData';
import { LAB_IMAGES } from './labImages';

interface LabSuiteTemplateProps {
  doc: TemplateDocument;
  chainId: LabTemplateId;
}

const NAV_MAP: Record<string, LabPageId> = {
  home: 'home',
  tests: 'tests',
  packages: 'packages',
  'book-collection': 'book-collection',
  'upload-rx': 'upload-rx',
  'cart-payment': 'cart-payment',
  'track-booking': 'track-booking',
  reports: 'reports',
  branches: 'branches',
  about: 'about',
  help: 'help',
  features: 'tests',
  interactive: 'book-collection',
  reviews: 'reports',
  faq: 'help',
};

const LAB_PAGES: readonly LabPageId[] = [
  'home', 'tests', 'test-detail', 'packages', 'book-collection', 'upload-rx',
  'cart-payment', 'track-booking', 'reports', 'branches', 'about', 'help',
];

export const LabSuiteTemplate: React.FC<LabSuiteTemplateProps> = ({ doc, chainId }) => {
  const cfg = LAB_CHAINS[chainId];
  const imgs = LAB_IMAGES[chainId];

  const [page, setPage] = usePersistedTemplatePage<LabPageId>(doc.id, 'home', LAB_PAGES);
  const [selectedTestId, setSelectedTestId] = useState<string>(cfg.tests[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Shared Cart & Booking state
  const [cart, setCart] = useState<{ name: string; priceInr: number; qty: number }[]>([
    { name: cfg.tests[0].name, priceInr: cfg.tests[0].priceInr, qty: 1 },
  ]);
  const [visitMode, setVisitMode] = useState<'Home Collection' | 'Lab Visit'>('Home Collection');
  const [visitDate, setVisitDate] = useState('2026-12-30');
  const [visitSlot, setVisitSlot] = useState('06:30 AM – 07:30 AM');
  const [visitorName, setVisitorName] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [bookingId, setBookingId] = useState('LAB-DEMO-4810');
  const [bookingConfirmed, setBookingConfirmed] = useState<string | null>(null);
  const [paidDone, setPaidDone] = useState(false);

  // Rx Upload demo
  const [rxFile, setRxFile] = useState<string | null>(null);

  // T3: Live Collector Tracking stage (0..4)
  const [collectorStep, setCollectorStep] = useState<number>(2);

  // T4: Family Profiles & Retest Reminders
  const [familyMember, setFamilyMember] = useState<'Aarav (Self)' | 'Meera (Spouse)' | 'Ramesh (Senior)'>('Aarav (Self)');
  const [retestMonths, setRetestMonths] = useState<3 | 6 | 12>(6);
  const [retestSaved, setRetestSaved] = useState(false);

  // T5: Concern Finder filter
  const [selectedConcern, setSelectedConcern] = useState<'All' | LabTestItem['concern']>('All');

  // Misc interactive UI states
  const [waModalOpen, setWaModalOpen] = useState(false);
  const [waSent, setWaSent] = useState(false);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [helpSent, setHelpSent] = useState(false);

  const navigate = (next: LabPageId, testId?: string) => {
    setPage(next);
    if (testId) setSelectedTestId(testId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { id: 'home', label: 'Home', href: '#home', icon: 'home' },
    { id: 'tests', label: 'All Tests', href: '#tests', icon: 'layers' },
    { id: 'packages', label: 'Health Packages', href: '#packages', icon: 'heart' },
    { id: 'book-collection', label: 'Book Collection', href: '#book', icon: 'calendar' },
    { id: 'upload-rx', label: 'Upload Rx', href: '#upload-rx', icon: 'shield' },
    { id: 'track-booking', label: 'Track Booking', href: '#track', icon: 'zap' },
    { id: 'reports', label: 'Patient Reports', href: '#reports', icon: 'book' },
    { id: 'branches', label: 'Branches', href: '#branches', icon: 'globe' },
    { id: 'about', label: 'About & Quality', href: '#about', icon: 'sparkles' },
    { id: 'help', label: 'Help & Cart', href: '#help', icon: 'phone' },
  ];

  const activeTest = cfg.tests.find((t) => t.id === selectedTestId) || cfg.tests[0];
  const filteredTests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return cfg.tests.filter((t) => {
      if (selectedConcern !== 'All' && t.concern !== selectedConcern) return false;
      if (q && !t.name.toLowerCase().includes(q) && !t.category.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [cfg.tests, searchQuery, selectedConcern]);

  const filteredPackages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return cfg.packages;
    return cfg.packages.filter((p) => p.name.toLowerCase().includes(q) || p.highlights.some((h) => h.toLowerCase().includes(q)));
  }, [cfg.packages, searchQuery]);

  const cartTotal = useMemo(() => cart.reduce((s, c) => s + c.priceInr * c.qty, 0), [cart]);

  const addItem = (name: string, priceInr: number) => {
    setCart((prev) => {
      const idx = prev.findIndex((x) => x.name === name);
      if (idx >= 0) return prev.map((it, i) => (i === idx ? { ...it, qty: it.qty + 1 } : it));
      return [...prev, { name, priceInr, qty: 1 }];
    });
    setPaidDone(false);
  };

  const triggerSampleReportDownload = () => {
    const content = [
      `${cfg.brandName} — SAMPLE PATIENT DIAGNOSTIC REPORT`,
      `Patient: ${familyMember} (Sample Data)`,
      `Booking ID: ${bookingId}`,
      'Disclaimer: SAMPLE REPORT FOR DEMONSTRATION ONLY. NOT A MEDICAL DIAGNOSIS. CONSULT YOUR DOCTOR.',
      '',
      ...cfg.sampleReportMarkers.map((m) => `${m.marker}: ${m.value} ${m.unit} (Sample Ref: ${m.referenceRange}) [${m.status.toUpperCase()}]`),
    ].join('\n');
    try {
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${cfg.id}-sample-report.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      // ignore fallback in headless preview
    }
    setDownloadToast('Sample report downloaded locally (Demo — not a diagnosis; consult a doctor).');
  };

  const cardStyle: React.CSSProperties = {
    background: cfg.theme.surface,
    border: `1px solid ${cfg.theme.border}`,
    borderRadius: cfg.theme.radius,
  };

  const renderSlotMedia = (url: string | null, label: string, height = 160) => {
    if (url) {
      return <img src={url} alt={label} style={{ width: '100%', height, objectFit: 'cover', display: 'block' }} />;
    }
    return (
      <div
        style={{
          width: '100%',
          height,
          background: cfg.theme.bg,
          borderBottom: `1px solid ${cfg.theme.border}`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 12,
          textAlign: 'center',
          fontSize: '0.77rem',
          color: cfg.theme.muted,
        }}
      >
        <strong style={{ color: cfg.theme.primary, marginBottom: 4 }}>{label}</strong>
        <span>(Missing photo listed in report — zero duplicates)</span>
      </div>
    );
  };

  const renderSpecialFeature = () => {
    if (cfg.specialFeature === 'trend-charts') {
      return (
        <section style={{ ...cardStyle, padding: 22, borderLeft: `5px solid ${cfg.theme.primary}` }}>
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: cfg.theme.primary }}>
            SPECIAL FEATURE · MULTI-VISIT BIOMARKER TREND CHARTS (SAMPLE)
          </div>
          <h2 style={{ margin: '4px 0 8px', fontFamily: cfg.theme.headingFont, fontSize: '1.3rem' }}>
            Compare Health Biomarkers Across Visits (Sample Educational View)
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 14 }}>
            {cfg.sampleReportMarkers.map((m) => (
              <div key={m.marker} style={{ background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, borderRadius: 10, padding: 14 }}>
                <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>{m.marker}</div>
                <div style={{ fontSize: '0.76rem', color: cfg.theme.muted, marginBottom: 10 }}>Sample Ref: {m.referenceRange}</div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 68 }}>
                  {m.history.map((pt) => (
                    <div key={pt.quarter} style={{ flex: 1, textAlign: 'center' }}>
                      <div style={{ height: Math.max(18, Math.min(52, pt.val * 0.28 + 18)), background: cfg.theme.accent, borderRadius: 6 }} />
                      <div style={{ fontSize: '0.7rem', marginTop: 4 }}>{pt.quarter}: {pt.val}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 10, fontSize: '0.78rem', color: '#B45309', fontWeight: 700 }}>
            Disclaimer: Sample values do not diagnose any condition — always consult your physician.
          </div>
        </section>
      );
    }

    if (cfg.specialFeature === 'color-coded-report') {
      const palette = {
        normal: { bg: '#DCFCE7', text: '#166534', label: 'Within Sample Range' },
        borderline: { bg: '#FEF3C7', text: '#92400E', label: 'Borderline (Consult Doctor)' },
        high: { bg: '#FEE2E2', text: '#991B1B', label: 'Outside Range (Consult Doctor)' },
      };
      return (
        <section style={{ ...cardStyle, padding: 22, borderLeft: `5px solid ${cfg.theme.primary}` }}>
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: cfg.theme.primary }}>
            SPECIAL FEATURE · SMART COLOUR-CODED REPORT WITH PLAIN EXPLANATIONS (SAMPLE)
          </div>
          <h2 style={{ margin: '4px 0 12px', fontFamily: cfg.theme.headingFont, fontSize: '1.3rem' }}>
            Easy-to-Read Sample Biomarker Cards
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
            {cfg.sampleReportMarkers.map((m) => {
              const st = palette[m.status];
              return (
                <div key={m.marker} style={{ border: `1px solid ${cfg.theme.border}`, borderRadius: 10, padding: 14, background: '#FFFFFF' }}>
                  <span style={{ display: 'inline-block', background: st.bg, color: st.text, padding: '2px 8px', borderRadius: 999, fontSize: '0.7rem', fontWeight: 800 }}>
                    {st.label}
                  </span>
                  <div style={{ fontWeight: 800, marginTop: 6 }}>{m.marker}: {m.value} {m.unit}</div>
                  <p style={{ fontSize: '0.8rem', color: cfg.theme.muted, margin: '6px 0 0' }}>{m.plainNote}</p>
                </div>
              );
            })}
          </div>
        </section>
      );
    }

    if (cfg.specialFeature === 'live-collector-tracking') {
      const steps = ['Collector Assigned', 'En Route on GPS', 'Arrived at Doorstep', 'Barcoded Vacutainer Sealed', 'Reached Central Lab'];
      return (
        <section style={{ ...cardStyle, padding: 22, borderLeft: `5px solid ${cfg.theme.primary}` }}>
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: cfg.theme.primary }}>
            SPECIAL FEATURE · LIVE PHLEBOTOMIST COLLECTOR TRACKING (DEMO)
          </div>
          <h2 style={{ margin: '4px 0 12px', fontFamily: cfg.theme.headingFont, fontSize: '1.3rem' }}>
            Simulated Live Home Sample Route ({bookingId})
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            {steps.map((s, i) => (
              <div key={s} style={{ padding: '8px 12px', borderRadius: 10, fontSize: '0.8rem', fontWeight: 700, background: i <= collectorStep ? cfg.theme.primary : cfg.theme.bg, color: i <= collectorStep ? '#FFFFFF' : cfg.theme.text, border: `1px solid ${cfg.theme.border}` }}>
                {i + 1}. {s}
              </div>
            ))}
          </div>
          <button type="button" onClick={() => setCollectorStep((p) => (p + 1) % steps.length)} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 10, padding: '12px 20px', fontWeight: 800, fontSize: '0.92rem', cursor: 'pointer' }}>
            Simulate Next Collector Update
          </button>
        </section>
      );
    }

    if (cfg.specialFeature === 'family-retest-reminders') {
      return (
        <section style={{ ...cardStyle, padding: 22, borderLeft: `5px solid ${cfg.theme.primary}` }}>
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: cfg.theme.primary }}>
            SPECIAL FEATURE · FAMILY PROFILES & RETEST REMINDERS (DEMO)
          </div>
          <h2 style={{ margin: '4px 0 10px', fontFamily: cfg.theme.headingFont, fontSize: '1.3rem' }}>
            Active Household Member: {familyMember}
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            {(['Aarav (Self)', 'Meera (Spouse)', 'Ramesh (Senior)'] as const).map((fam) => (
              <button key={fam} type="button" onClick={() => { setFamilyMember(fam); setRetestSaved(false); }} style={{ padding: '8px 14px', borderRadius: 999, border: `1px solid ${cfg.theme.border}`, background: familyMember === fam ? cfg.theme.primary : '#FFFFFF', color: familyMember === fam ? '#FFFFFF' : cfg.theme.text, fontWeight: 700, cursor: 'pointer' }}>
                {fam}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
            <select value={retestMonths} onChange={(e) => setRetestMonths(Number(e.target.value) as 3 | 6 | 12)} style={{ padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
              <option value={3}>Every 3 Months</option>
              <option value={6}>Every 6 Months</option>
              <option value={12}>Annual Check</option>
            </select>
            <button type="button" onClick={() => setRetestSaved(true)} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>
              Set Retest Reminder (Demo)
            </button>
          </div>
          {retestSaved && <div style={{ marginTop: 8, fontSize: '0.82rem', fontWeight: 700, color: '#15803D' }}>Reminder saved locally for {familyMember} every {retestMonths} months.</div>}
        </section>
      );
    }

    // T5: Concern Finder + Package Comparison
    return (
      <section style={{ ...cardStyle, padding: 22, borderLeft: `5px solid ${cfg.theme.primary}` }}>
        <div style={{ fontSize: '0.74rem', fontWeight: 700, color: cfg.theme.accent }}>
          SPECIAL FEATURE · TEST FINDER BY HEALTH CONCERN & PACKAGE COMPARISON (SAMPLE)
        </div>
        <h2 style={{ margin: '4px 0 10px', fontFamily: cfg.theme.headingFont, fontSize: '1.3rem', color: cfg.theme.text }}>
          Filter Tests by Concern & Compare Executive Packages
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
          {(['All', 'Fatigue', 'Thyroid & Weight', 'Heart Risk', 'Senior Preventive'] as const).map((c) => (
            <button key={c} type="button" onClick={() => setSelectedConcern(c)} style={{ padding: '7px 13px', borderRadius: 999, border: `1px solid ${cfg.theme.border}`, background: selectedConcern === c ? cfg.theme.primary : cfg.theme.bg, color: cfg.theme.text, fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}>
              {c}
            </button>
          ))}
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: `1px solid ${cfg.theme.border}` }}>
                <th style={{ padding: 8 }}>Package</th>
                <th style={{ padding: 8 }}>Tests Included</th>
                <th style={{ padding: 8 }}>Report Time</th>
                <th style={{ padding: 8 }}>Sample INR</th>
              </tr>
            </thead>
            <tbody>
              {cfg.packages.map((pk) => (
                <tr key={pk.id} style={{ borderBottom: `1px solid ${cfg.theme.border}` }}>
                  <td style={{ padding: 8, fontWeight: 700 }}>{pk.name}</td>
                  <td style={{ padding: 8 }}>{pk.testsIncluded}</td>
                  <td style={{ padding: 8 }}>{pk.reportTime}</td>
                  <td style={{ padding: 8, fontWeight: 800, color: cfg.theme.accent }}>₹{pk.priceInr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    );
  };

  const renderHome = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      {/* 1. Hero (lab) */}
      <section className="lab-hero" style={{ background: cfg.theme.heroBg, color: cfg.theme.heroText, borderRadius: cfg.theme.radius, padding: 28, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 24, alignItems: 'center' }}>
        <div>
          <span style={{ display: 'inline-block', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.05em', opacity: 0.9, marginBottom: 10 }}>
            {cfg.tagline.toUpperCase()}
          </span>
          <h1 style={{ fontFamily: cfg.theme.headingFont, fontSize: 'clamp(1.7rem, 3vw, 2.4rem)', lineHeight: 1.15, margin: '0 0 12px', color: cfg.theme.heroText }}>
            {cfg.heroTitle}
          </h1>
          <p style={{ opacity: 0.9, fontSize: '0.94rem', lineHeight: 1.6, margin: '0 0 18px' }}>{cfg.heroSub}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button type="button" onClick={() => navigate('book-collection')} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 9, padding: cfg.specialFeature === 'live-collector-tracking' ? '14px 22px' : '11px 18px', fontWeight: 800, cursor: 'pointer' }}>
              Book Home Collection
            </button>
            <button type="button" onClick={() => navigate('reports')} style={{ background: '#FFFFFF', color: '#0F172A', border: 'none', borderRadius: 9, padding: cfg.specialFeature === 'live-collector-tracking' ? '14px 22px' : '11px 18px', fontWeight: 800, cursor: 'pointer' }}>
              View Sample Reports
            </button>
          </div>
        </div>
        <div style={{ borderRadius: cfg.theme.radius, overflow: 'hidden' }}>
          {renderSlotMedia(imgs.lab, `${cfg.brandName} Clinical Laboratory`, 245)}
        </div>
      </section>

      {/* Signature Unique Feature */}
      {renderSpecialFeature()}

      {/* 2. Search Tests & Popular Panels */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
          <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont, fontSize: '1.4rem' }}>Popular Diagnostic Tests (Sample INR)</h2>
          <button type="button" onClick={() => navigate('tests')} style={{ background: 'none', border: 'none', color: cfg.theme.primary, fontWeight: 700, cursor: 'pointer' }}>All Tests →</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(245px, 1fr))', gap: 16 }}>
          {filteredTests.map((t) => (
            <div key={t.id} style={{ ...cardStyle, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              {renderSlotMedia(imgs[t.catImgKey], t.category, 145)}
              <div style={{ padding: 14, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 8 }}>
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.primary }}>{t.fasting} · {t.reportTime}</div>
                  <h3 style={{ margin: '4px 0', fontSize: '0.96rem', fontWeight: 800 }}>{t.name}</h3>
                  <div style={{ fontSize: '1.15rem', fontWeight: 800, color: cfg.theme.accent }}>₹{t.priceInr} <span style={{ fontSize: '0.72rem', color: cfg.theme.muted }}>(Sample)</span></div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="button" onClick={() => navigate('test-detail', t.id)} style={{ flex: 1, background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, borderRadius: 7, padding: '7px', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}>Prep Details</button>
                  <button type="button" onClick={() => addItem(t.name, t.priceInr)} style={{ flex: 1, background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 7, padding: '7px', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}>Add Test</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Health Packages */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont, fontSize: '1.4rem' }}>Preventive Health Packages (Sample INR)</h2>
          <button type="button" onClick={() => navigate('packages')} style={{ background: 'none', border: 'none', color: cfg.theme.primary, fontWeight: 700, cursor: 'pointer' }}>Compare →</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
          {filteredPackages.map((pk) => (
            <div key={pk.id} style={{ ...cardStyle, padding: 18, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 10 }}>
              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.primary }}>{pk.testsIncluded} PARAMETERS · {pk.fasting}</div>
                <h3 style={{ margin: '4px 0', fontSize: '1.04rem', fontWeight: 800 }}>{pk.name}</h3>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: cfg.theme.accent }}>₹{pk.priceInr} <span style={{ fontSize: '0.8rem', textDecoration: 'line-through', color: cfg.theme.muted }}>₹{pk.originalInr}</span></div>
                <ul style={{ paddingLeft: 18, fontSize: '0.8rem', color: cfg.theme.muted }}>{pk.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
              </div>
              <button type="button" onClick={() => { addItem(pk.name, pk.priceInr); navigate('cart-payment'); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '9px 12px', fontWeight: 700, cursor: 'pointer' }}>Book Package (Demo)</button>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Quality & Collection Showcase (sampleTubes, analysers, technician, reception) */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
        <div style={{ ...cardStyle, overflow: 'hidden' }}>{renderSlotMedia(imgs.sampleTubes, 'Barcoded Vacutainer Tubes', 150)}<div style={{ padding: 12, fontWeight: 700, fontSize: '0.86rem' }}>Single-Use Vacutainer Sample Tubes</div></div>
        <div style={{ ...cardStyle, overflow: 'hidden' }}>{renderSlotMedia(imgs.technician, 'Certified Lab Technician', 150)}<div style={{ padding: 12, fontWeight: 700, fontSize: '0.86rem' }}>NABL-Model Pathology Team (Sample)</div></div>
        <div style={{ ...cardStyle, overflow: 'hidden' }}>{renderSlotMedia(imgs.analysers, 'Automated Clinical Analysers', 150)}<div style={{ padding: 12, fontWeight: 700, fontSize: '0.86rem' }}>Calibrated Biochemistry Analysers</div></div>
        <div style={{ ...cardStyle, overflow: 'hidden' }}>{renderSlotMedia(imgs.reception, 'Diagnostics Reception Lounge', 150)}<div style={{ padding: 12, fontWeight: 700, fontSize: '0.86rem' }}>Morning Walk-In & Home Desk</div></div>
      </section>

      {/* 5. FAQs */}
      <section style={{ ...cardStyle, padding: 20 }}>
        <h2 style={{ margin: '0 0 12px', fontFamily: cfg.theme.headingFont, fontSize: '1.3rem' }}>Diagnostic Lab FAQs</h2>
        {[
          { q: 'Do sample reports provide a diagnosis?', a: 'No. Every report, chart, and explanation is clearly marked Sample Data for demonstration — always consult your doctor for clinical interpretation.' },
          { q: 'Are payments, prescriptions, or collector routes live?', a: 'No — all bookings, simulated card payments, file uploads, and collector ETAs run locally as interactive demos.' },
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
      case 'tests':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>All Diagnostic Tests (Sample)</h1>
            {cfg.specialFeature === 'concern-finder-compare' && renderSpecialFeature()}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
              {filteredTests.map((t) => (
                <div key={t.id} style={{ ...cardStyle, overflow: 'hidden', padding: 16, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 8 }}>
                  <div>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.primary }}>{t.category} · {t.fasting}</div>
                    <h2 style={{ margin: '4px 0', fontSize: '1rem' }}>{t.name}</h2>
                    <div style={{ fontSize: '0.8rem', color: cfg.theme.muted }}>Sample: {t.sampleType} · {t.reportTime}</div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 800, color: cfg.theme.accent, marginTop: 6 }}>₹{t.priceInr}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button type="button" onClick={() => navigate('test-detail', t.id)} style={{ flex: 1, background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, borderRadius: 7, padding: '8px', fontWeight: 700, cursor: 'pointer' }}>Details</button>
                    <button type="button" onClick={() => { addItem(t.name, t.priceInr); navigate('cart-payment'); }} style={{ flex: 1, background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 7, padding: '8px', fontWeight: 700, cursor: 'pointer' }}>Book</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'test-detail':
        return (
          <div style={{ ...cardStyle, padding: 24, maxWidth: 860, margin: '0 auto' }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.primary }}>TEST SPECIFICATION · SAMPLE DATA</span>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '6px 0 8px' }}>{activeTest.name}</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, margin: '14px 0', padding: 14, background: cfg.theme.bg, borderRadius: 10 }}>
              <div><strong>Sample Price:</strong> ₹{activeTest.priceInr}</div>
              <div><strong>Fasting:</strong> {activeTest.fasting}</div>
              <div><strong>Sample Type:</strong> {activeTest.sampleType}</div>
              <div><strong>Report Time:</strong> {activeTest.reportTime}</div>
            </div>
            <p style={{ fontSize: '0.86rem', color: cfg.theme.muted }}><strong>Preparation:</strong> {activeTest.preparation}</p>
            <button type="button" onClick={() => { addItem(activeTest.name, activeTest.priceInr); navigate('book-collection'); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '10px 18px', fontWeight: 700, cursor: 'pointer' }}>Add & Schedule Collection (Demo)</button>
          </div>
        );

      case 'packages':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>Health Packages (Sample INR)</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
              {filteredPackages.map((pk) => (
                <div key={pk.id} style={{ ...cardStyle, padding: 18 }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.primary }}>{pk.testsIncluded} PARAMETERS</div>
                  <h2 style={{ margin: '6px 0', fontSize: '1.08rem' }}>{pk.name}</h2>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: cfg.theme.accent }}>₹{pk.priceInr}</div>
                  <ul style={{ paddingLeft: 18, fontSize: '0.82rem', color: cfg.theme.muted }}>{pk.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
                  <button type="button" onClick={() => { addItem(pk.name, pk.priceInr); navigate('cart-payment'); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '9px 14px', fontWeight: 700, cursor: 'pointer' }}>Select Package</button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'book-collection':
        return (
          <div style={{ ...cardStyle, padding: 24, maxWidth: 820, margin: '0 auto' }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 8px' }}>Book Home Collection or Lab Visit (Demo)</h1>
            <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
              {(['Home Collection', 'Lab Visit'] as const).map((m) => (
                <button key={m} type="button" onClick={() => setVisitMode(m)} style={{ padding: '9px 16px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: visitMode === m ? cfg.theme.primary : cfg.theme.bg, color: visitMode === m ? '#FFFFFF' : cfg.theme.text, fontWeight: 700, cursor: 'pointer' }}>{m}</button>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))', gap: 10, marginBottom: 12 }}>
              <input type="date" aria-label="Preferred Collection Date" min={getTodayIso()} value={visitDate} onChange={(e) => setVisitDate(e.target.value)} style={{ padding: '9px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: '#0F172A' }} />
              <select aria-label="Time Slot" value={visitSlot} onChange={(e) => setVisitSlot(e.target.value)} style={{ padding: '9px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: '#0F172A' }}>
                <option>06:30 AM – 07:30 AM</option>
                <option>08:00 AM – 09:00 AM</option>
                <option>10:30 AM – 11:30 AM</option>
              </select>
              <input type="text" maxLength={80} aria-label="Sample Visitor Name" placeholder="Sample Visitor Name" value={visitorName} onChange={(e) => setVisitorName(e.target.value)} style={{ padding: '9px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: '#0F172A' }} />
              <input type="tel" maxLength={15} aria-label="Demo Mobile" placeholder="Demo Mobile" value={visitorPhone} onChange={(e) => setVisitorPhone(e.target.value)} style={{ padding: '9px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: '#0F172A' }} />
            </div>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => {
                if (isSubmitting) return;
                if (!visitorName.trim()) {
                  setBookingError('Please enter a sample visitor name.');
                  setBookingConfirmed(null);
                  return;
                }
                if (!isValidPhone(visitorPhone)) {
                  setBookingError('Please enter a valid 8–15 digit demo mobile number.');
                  setBookingConfirmed(null);
                  return;
                }
                if (!isNotPastDate(visitDate)) {
                  setBookingError('Please choose today or a future date for collection.');
                  setBookingConfirmed(null);
                  return;
                }
                setBookingError(null);
                setIsSubmitting(true);
                const nextId = `LAB-DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
                setBookingId(nextId);
                setBookingConfirmed(`Demo ${visitMode} Scheduled (${nextId}) for ${clampText(visitorName.trim(), 80)} on ${visitDate} (${visitSlot}).`);
                setTimeout(() => setIsSubmitting(false), 350);
              }}
              style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '10px 18px', fontWeight: 700, cursor: isSubmitting ? 'wait' : 'pointer', opacity: isSubmitting ? 0.75 : 1 }}
            >
              Confirm {visitMode} Slot (Demo)
            </button>
            {bookingError && <div role="alert" style={{ marginTop: 12, color: '#DC2626', fontWeight: 700, fontSize: '0.84rem' }}>{bookingError}</div>}
            {bookingConfirmed && <div role="status" style={{ marginTop: 12, background: '#ECFDF5', color: '#065F46', padding: 10, borderRadius: 8, fontWeight: 700, fontSize: '0.84rem' }}>{bookingConfirmed}</div>}
          </div>
        );

      case 'upload-rx':
        return (
          <div style={{ ...cardStyle, padding: 24, maxWidth: 740, margin: '0 auto' }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 8px' }}>Upload Doctor Test Requisition (Demo)</h1>
            <p style={{ fontSize: '0.85rem', color: cfg.theme.muted }}>Simulated upload only — do not upload real patient records.</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <label style={{ background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, borderRadius: 8, padding: '9px 14px', fontWeight: 700, cursor: 'pointer' }}>
                Choose Demo File
                <input type="file" style={{ display: 'none' }} onChange={(e) => { if (e.target.files?.[0]) setRxFile(e.target.files[0].name); }} />
              </label>
              <button type="button" onClick={() => setRxFile('Sample_Doctor_Requisition.pdf')} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '9px 14px', fontWeight: 700, cursor: 'pointer' }}>
                Attach Sample Requisition
              </button>
            </div>
            {rxFile && <div style={{ marginTop: 12, fontWeight: 700, color: '#10B981' }}>Attached (Local Demo): {rxFile}</div>}
          </div>
        );

      case 'cart-payment':
        return (
          <div style={{ ...cardStyle, padding: 24, maxWidth: 820, margin: '0 auto' }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 12px' }}>Test Cart & Simulated Payment (Demo)</h1>
            {cart.map((c) => (
              <div key={c.name} style={{ padding: '10px 0', borderBottom: `1px solid ${cfg.theme.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span><strong>{c.name}</strong> (×{c.qty})</span>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <strong>₹{c.priceInr * c.qty}</strong>
                  <button type="button" onClick={() => setCart((p) => p.filter((x) => x.name !== c.name))} style={{ border: 'none', background: '#FEE2E2', color: '#991B1B', borderRadius: 6, padding: '4px 8px', cursor: 'pointer' }}>Remove</button>
                </div>
              </div>
            ))}
            <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>Total: ₹{cartTotal} (Sample)</div>
              <button type="button" onClick={() => setPaidDone(true)} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '10px 18px', fontWeight: 700, cursor: 'pointer' }}>
                Complete Simulated Payment
              </button>
            </div>
            {paidDone && <div style={{ marginTop: 12, background: '#ECFDF5', color: '#065F46', padding: 10, borderRadius: 8, fontWeight: 700 }}>Simulated Payment Recorded Locally for {bookingId} (No real card charged).</div>}
          </div>
        );

      case 'track-booking':
        return (
          <div style={{ ...cardStyle, padding: 24, maxWidth: 860, margin: '0 auto' }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 10px' }}>Track Booking Status ({bookingId})</h1>
            {renderSpecialFeature()}
          </div>
        );

      case 'reports':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ ...cardStyle, padding: 22, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>Patient Reports ({familyMember} — Sample)</h1>
                <div style={{ fontSize: '0.8rem', color: '#B45309', fontWeight: 700, marginTop: 4 }}>Important: Sample reports never diagnose medical conditions. Always consult a licensed doctor.</div>
              </div>
              <button type="button" onClick={triggerSampleReportDownload} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '10px 16px', fontWeight: 700, cursor: 'pointer' }}>
                Download Sample Report
              </button>
            </div>
            {downloadToast && <div style={{ background: '#ECFDF5', color: '#065F46', padding: 10, borderRadius: 8, fontWeight: 700, fontSize: '0.83rem' }}>{downloadToast}</div>}
            {renderSpecialFeature()}
          </div>
        );

      case 'branches':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>Lab Branches & WhatsApp Concierge</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 14 }}>
              {cfg.branches.map((b) => (
                <div key={b.id} style={{ ...cardStyle, padding: 18 }}>
                  <h2 style={{ margin: '0 0 6px', fontSize: '1.05rem' }}>{b.name}</h2>
                  <div style={{ fontSize: '0.82rem', color: cfg.theme.muted }}>{b.address}</div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: cfg.theme.accent, marginTop: 6 }}>{b.phone} · {b.hours}</div>
                </div>
              ))}
            </div>
            <button type="button" onClick={() => setWaModalOpen(true)} style={{ alignSelf: 'flex-start', background: '#16A34A', color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '10px 16px', fontWeight: 700, cursor: 'pointer' }}>
              {cfg.whatsappLabel}
            </button>
          </div>
        );

      case 'about':
        return (
          <div style={{ ...cardStyle, padding: 24 }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.primary }}>QUALITY & SAMPLE ACCREDITATIONS</span>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '6px 0 8px' }}>About {cfg.brandName}</h1>
            <p style={{ color: cfg.theme.muted, lineHeight: 1.65 }}>
              Daily calibrator runs, temperature-logged specimen boxes, and automated barcoded vacutainer processing. All NABL/CAP/ISO accreditations and accuracy figures shown here are Sample Data.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14, marginTop: 14 }}>
              <div style={{ ...cardStyle, overflow: 'hidden' }}>{renderSlotMedia(imgs.homeCollection, 'Home Collection Kit', 165)}</div>
              <div style={{ ...cardStyle, overflow: 'hidden' }}>{renderSlotMedia(imgs.analysers, 'Lab Analysers', 165)}</div>
              <div style={{ ...cardStyle, overflow: 'hidden' }}>{renderSlotMedia(imgs.reception, 'Patient Reception', 165)}</div>
            </div>
          </div>
        );

      case 'help':
        return (
          <div style={{ ...cardStyle, padding: 24, maxWidth: 820, margin: '0 auto' }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 8px' }}>Help, Cart & Contact</h1>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
              <button type="button" onClick={() => navigate('cart-payment')} style={{ background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>Open Cart ({cart.length})</button>
              <button type="button" onClick={() => setWaModalOpen(true)} style={{ background: '#16A34A', color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>{cfg.whatsappLabel}</button>
            </div>
            <button type="button" onClick={() => setHelpSent(true)} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '9px 16px', fontWeight: 700, cursor: 'pointer' }}>Request Demo Callback</button>
            {helpSent && <div style={{ marginTop: 10, color: '#10B981', fontWeight: 700, fontSize: '0.83rem' }}>Demo callback saved locally.</div>}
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
      ctaLabel="Book Collection"
      activeNavId={page}
      onNavigate={(id) => navigate(NAV_MAP[id] || (id as LabPageId) || 'home')}
    >
      <style>{`.lab-hero h1 { color: ${cfg.theme.heroText} !important; }`}</style>
      <div style={{ fontFamily: cfg.theme.bodyFont, background: cfg.theme.bg, color: cfg.theme.text, minHeight: '100vh' }}>
        {/* Top Utility Bar */}
        <div style={{ background: cfg.theme.primary, color: '#FFFFFF', padding: '8px 20px', fontSize: '0.78rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <strong>Lab Helpline: {cfg.helpline}</strong>
            <span>· Sample Data & Reports Do Not Diagnose</span>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <input type="search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search tests or packages..." style={{ padding: '5px 10px', borderRadius: 6, border: 'none', fontSize: '0.78rem', color: '#0F172A' }} />
            <button type="button" onClick={() => setWaModalOpen(true)} style={{ background: '#16A34A', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '5px 10px', fontSize: '0.74rem', fontWeight: 700, cursor: 'pointer' }}>WhatsApp</button>
            <button type="button" onClick={() => navigate('cart-payment')} style={{ background: 'rgba(255,255,255,0.2)', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '5px 10px', fontSize: '0.74rem', fontWeight: 700, cursor: 'pointer' }}>Cart ({cart.length})</button>
          </div>
        </div>

        {/* Breadcrumbs */}
        {page !== 'home' && (
          <div style={{ background: cfg.theme.surface, borderBottom: `1px solid ${cfg.theme.border}`, padding: '8px 24px', fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <button type="button" onClick={() => navigate('home')} style={{ background: 'none', border: 'none', color: cfg.theme.accent, fontWeight: 700, cursor: 'pointer', padding: 0 }}>{cfg.brandName}</button>
              <span style={{ margin: '0 8px' }}>/</span>
              <strong>{page}</strong>
            </div>
            <span style={{ fontSize: '0.74rem', color: cfg.theme.muted }}>Demo Lab Portal · Sample Reports Are Not a Diagnosis</span>
          </div>
        )}

        <main style={{ maxWidth: 1180, margin: '0 auto', padding: '24px 20px' }}>{renderPage()}</main>

        {/* 12-Page Footer */}
        <footer style={{ background: '#090E20', color: '#CBD5E1', padding: '28px 20px', marginTop: 28 }}>
          <div style={{ maxWidth: 1180, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: 18 }}>
            <div>
              <div style={{ fontWeight: 800, color: '#FFFFFF', marginBottom: 6 }}>{cfg.brandName}</div>
              <div style={{ fontSize: '0.76rem', color: '#94A3B8' }}>{cfg.tagline}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {(['home', 'tests', 'test-detail', 'packages', 'book-collection', 'upload-rx'] as LabPageId[]).map((pid) => (
                <button key={`lf1-${pid}`} type="button" onClick={() => navigate(pid)} style={{ background: 'none', border: 'none', color: '#CBD5E1', textAlign: 'left', padding: 0, fontSize: '0.79rem', cursor: 'pointer' }}>{pid}</button>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {(['cart-payment', 'track-booking', 'reports', 'branches', 'about', 'help'] as LabPageId[]).map((pid) => (
                <button key={`lf2-${pid}`} type="button" onClick={() => navigate(pid)} style={{ background: 'none', border: 'none', color: '#CBD5E1', textAlign: 'left', padding: 0, fontSize: '0.79rem', cursor: 'pointer' }}>{pid}</button>
              ))}
            </div>
          </div>
        </footer>

        {waModalOpen && (
          <div role="dialog" aria-modal="true" aria-label={cfg.whatsappLabel} style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 60, padding: 16 }}>
            <div style={{ background: '#FFFFFF', color: '#0F172A', borderRadius: 14, padding: 22, maxWidth: 400, width: '100%' }}>
              <h2 style={{ margin: '0 0 8px', fontSize: '1.15rem' }}>{cfg.whatsappLabel}</h2>
              <p style={{ fontSize: '0.82rem', color: '#475569' }}>Simulated WhatsApp home collection desk — collects no real patient details.</p>
              {waSent && <div style={{ color: '#15803D', fontWeight: 700, fontSize: '0.82rem', marginBottom: 10 }}>Demo WhatsApp pickup ping sent locally!</div>}
              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <button type="button" onClick={() => { setWaModalOpen(false); setWaSent(false); }} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #CBD5E1', background: '#F8FAFC', cursor: 'pointer' }}>Close</button>
                <button type="button" onClick={() => setWaSent(true)} style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: '#16A34A', color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>Send Demo Ping</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </NavigationShell>
  );
};
