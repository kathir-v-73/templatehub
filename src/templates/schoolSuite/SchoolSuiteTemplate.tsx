import React, { useEffect, useMemo, useState } from 'react';
import { ensureGoogleFontsLoaded } from '../../engine/fontLoader';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import {
  clampText,
  getTodayIso,
  isNotPastDate,
  isValidEmail,
  isValidPhone,
  usePersistedTemplatePage,
} from '../shared/templateUtils';
import { SCHOOL_TEMPLATES, SchoolPageId, SchoolTemplateId } from './schoolData';
import { SCHOOL_LANG_LABELS, SchoolLang, T5_I18N } from './schoolI18n';
import { SCHOOL_IMAGES } from './schoolImages';
import { SchoolPortalsSection } from './SchoolPortalsSection';
import { SchoolSignatureModules } from './SchoolSignatureModules';

interface SchoolSuiteProps {
  doc: TemplateDocument;
  schoolId: SchoolTemplateId;
}

const SCHOOL_PAGES: readonly SchoolPageId[] = [
  'home',
  'about',
  'academics',
  'admissions',
  'faculty',
  'facilities',
  'student-life',
  'gallery',
  'news-events',
  'fees-transport',
  'portals',
  'contact',
];

const NAV_FALLBACK_MAP: Record<string, SchoolPageId> = {
  features: 'academics',
  interactive: 'admissions',
  reviews: 'student-life',
  faq: 'contact',
};

export const SchoolSuiteTemplate: React.FC<SchoolSuiteProps> = ({ doc, schoolId }) => {
  const cfg = SCHOOL_TEMPLATES[schoolId];
  const imgs = SCHOOL_IMAGES[schoolId];

  const [page, setPage] = usePersistedTemplatePage<SchoolPageId>(doc.id, 'home', SCHOOL_PAGES);

  // T5 Language Switcher (English / Tamil / Hindi) persisted per template
  const [lang, setLang] = useState<SchoolLang>(() => {
    if (schoolId !== 'school-app-style') return 'en';
    try {
      const saved = localStorage.getItem('th_verdant_school_lang_v1');
      if (saved === 'en' || saved === 'ta' || saved === 'hi') return saved;
    } catch {
      // ignore
    }
    return 'en';
  });

  const handleSetLang = (next: SchoolLang) => {
    setLang(next);
    try {
      localStorage.setItem('th_verdant_school_lang_v1', next);
    } catch {
      // ignore
    }
  };

  // Faculty & News & Gallery filters
  const [facultyDept, setFacultyDept] = useState<string>('All');
  const [newsMonth, setNewsMonth] = useState<string>('All');
  const [newsType, setNewsType] = useState<string>('All');
  const [rsvpEventIds, setRsvpEventIds] = useState<string[]>([]);
  const [galleryFilter, setGalleryFilter] = useState<'All' | 'Honors & Heritage' | 'Science & Creative'>('All');
  const [lightboxItem, setLightboxItem] = useState<{ src: string; title: string; tag: string } | null>(null);

  // Admissions Enquiry & Status Tracker state
  const [appRecords, setAppRecords] = useState<
    { id: string; studentName: string; grade: string; status: string; date: string }[]
  >([
    { id: 'ADM-2026-104', studentName: 'Sample Applicant #01', grade: 'Grade 4', status: 'Document Verification Complete · Interaction Scheduled', date: '2026-12-20' },
  ]);
  const [appStudentName, setAppStudentName] = useState('');
  const [appParentName, setAppParentName] = useState('');
  const [appGrade, setAppGrade] = useState(cfg.gradeBands[0].grades);
  const [appPhone, setAppPhone] = useState('');
  const [appEmail, setAppEmail] = useState('');
  const [appVisitDate, setAppVisitDate] = useState(getTodayIso());
  const [appError, setAppError] = useState<string | null>(null);
  const [appSuccess, setAppSuccess] = useState<string | null>(null);
  const [appSubmitting, setAppSubmitting] = useState(false);
  const [trackIdQuery, setTrackIdQuery] = useState('ADM-2026-104');

  // Fee Structure & Simulated Payment state
  const [feeTierIdx, setFeeTierIdx] = useState(0);
  const [includeBusRoute, setIncludeBusRoute] = useState<string>('none');
  const [feeStudentId, setFeeStudentId] = useState(cfg.portals.student.id);
  const [feePayerName, setFeePayerName] = useState('');
  const [feeError, setFeeError] = useState<string | null>(null);
  const [feeReceipt, setFeeReceipt] = useState<{ ref: string; total: number; studentId: string; grade: string } | null>(null);
  const [feePaying, setFeePaying] = useState(false);
  const [busSearch, setBusSearch] = useState('');

  // Contact, FAQ & Toast states
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactDone, setContactDone] = useState<string | null>(null);
  const [contactBusy, setContactBusy] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    ensureGoogleFontsLoaded([cfg.theme.headingFont, cfg.theme.bodyFont]);
  }, [cfg.theme.headingFont, cfg.theme.bodyFont]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem]);

  const navigate = (next: SchoolPageId) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const t5Text = schoolId === 'school-app-style' ? T5_I18N[lang] : null;
  const pageTitle = (id: SchoolPageId, fallback: string) =>
    t5Text?.navLabels[id] || fallback;

  const navItems = [
    { id: 'home', label: pageTitle('home', 'Home'), href: '#home', icon: 'home' },
    { id: 'about', label: pageTitle('about', 'About & Principal'), href: '#about', icon: 'book' },
    { id: 'academics', label: pageTitle('academics', 'Academics'), href: '#academics', icon: 'layers' },
    { id: 'admissions', label: pageTitle('admissions', 'Admissions'), href: '#admissions', icon: 'sparkles' },
    { id: 'faculty', label: pageTitle('faculty', 'Faculty'), href: '#faculty', icon: 'users' },
    { id: 'facilities', label: pageTitle('facilities', 'Facilities'), href: '#facilities', icon: 'shield' },
    { id: 'student-life', label: pageTitle('student-life', 'Student Life'), href: '#student-life', icon: 'heart' },
    { id: 'gallery', label: pageTitle('gallery', 'Gallery'), href: '#gallery', icon: 'grid' },
    { id: 'news-events', label: pageTitle('news-events', 'News & Calendar'), href: '#news', icon: 'calendar' },
    { id: 'fees-transport', label: pageTitle('fees-transport', 'Fees & Transport'), href: '#fees', icon: 'tag' },
    { id: 'portals', label: pageTitle('portals', 'Portals'), href: '#portals', icon: 'lock' },
    { id: 'contact', label: pageTitle('contact', 'Contact & Safety'), href: '#contact', icon: 'phone' },
  ];

  // Filtered Lists
  const filteredFaculty = useMemo(() => {
    if (facultyDept === 'All') return cfg.faculty;
    return cfg.faculty.filter((f) => f.department === facultyDept);
  }, [cfg.faculty, facultyDept]);

  const filteredNews = useMemo(() => {
    return cfg.newsEvents.filter((n) => {
      if (newsMonth !== 'All' && n.month !== newsMonth) return false;
      if (newsType !== 'All' && n.type !== newsType) return false;
      return true;
    });
  }, [cfg.newsEvents, newsMonth, newsType]);

  const filteredRoutes = useMemo(() => {
    const q = busSearch.trim().toLowerCase();
    if (!q) return cfg.busRoutes;
    return cfg.busRoutes.filter(
      (r) =>
        r.routeNo.toLowerCase().includes(q) ||
        r.zone.toLowerCase().includes(q) ||
        r.stops.some((s) => s.toLowerCase().includes(q))
    );
  }, [cfg.busRoutes, busSearch]);

  const galleryItems = useMemo(
    () => [
      { id: 'g1', src: imgs.gallery1, title: `${cfg.shortName} Honors & Showcase Day`, category: 'Honors & Heritage' as const, tag: 'Illustration · Student Event' },
      { id: 'g2', src: imgs.gallery2, title: `${cfg.shortName} Science & Discovery Fair`, category: 'Science & Creative' as const, tag: 'Illustration · Student Activity' },
      { id: 'g3', src: imgs.gallery3, title: `${cfg.shortName} Cultural & Creative Evening`, category: 'Science & Creative' as const, tag: 'Illustration · Creative Arts' },
    ],
    [cfg.shortName, imgs]
  );

  const visibleGallery =
    galleryFilter === 'All'
      ? galleryItems
      : galleryItems.filter((g) => g.category === galleryFilter);

  // Handlers with strict validation & double-click lock
  const submitAdmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (appSubmitting) return;
    if (appStudentName.trim().length < 2) {
      setAppError('Enter the applicant sample full name (at least 2 characters).');
      return;
    }
    if (appParentName.trim().length < 2) {
      setAppError('Enter a parent/guardian contact name (at least 2 characters).');
      return;
    }
    if (!isValidPhone(appPhone)) {
      setAppError('Enter a valid 8–15 digit phone number.');
      return;
    }
    if (!appEmail.trim() || !isValidEmail(appEmail)) {
      setAppError('Enter a valid contact email address.');
      return;
    }
    if (!isNotPastDate(appVisitDate)) {
      setAppError('Campus interaction date cannot be in the past.');
      return;
    }
    setAppError(null);
    setAppSubmitting(true);
    setTimeout(() => {
      const refId = `ADM-2027-${Math.floor(100 + Math.random() * 899)}`;
      setAppRecords((prev) => [
        { id: refId, studentName: clampText(appStudentName.trim(), 80), grade: appGrade, status: 'Enquiry Received · Admissions Review Pending (Demo)', date: appVisitDate },
        ...prev,
      ]);
      setTrackIdQuery(refId);
      setAppSuccess(`Demo Application "${refId}" created for ${clampText(appStudentName.trim(), 40)} (${appGrade}). Track it below!`);
      setAppSubmitting(false);
    }, 180);
  };

  const trackedApp = appRecords.find(
    (r) => r.id.toLowerCase() === trackIdQuery.trim().toLowerCase()
  );

  const selectedFeeTier = cfg.fees[feeTierIdx] || cfg.fees[0];
  const selectedBusObj = cfg.busRoutes.find((b) => b.routeNo === includeBusRoute);
  const feeGrandTotal =
    selectedFeeTier.termFeeInr +
    selectedFeeTier.labTechFeeInr +
    (selectedBusObj ? Math.round(selectedBusObj.annualTransportInr / 2) : 0);

  const submitSimulatedFee = (e: React.FormEvent) => {
    e.preventDefault();
    if (feePaying) return;
    if (!feeStudentId.trim() || feeStudentId.trim().length < 3) {
      setFeeError('Enter a sample Student Roll / ID (e.g. STU-101).');
      return;
    }
    if (feePayerName.trim().length < 2) {
      setFeeError('Enter a guardian payer name for the demo receipt.');
      return;
    }
    setFeeError(null);
    setFeePaying(true);
    setTimeout(() => {
      const receiptRef = `RCPT-${cfg.shortName.slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 8999)}`;
      setFeeReceipt({
        ref: receiptRef,
        total: feeGrandTotal,
        studentId: clampText(feeStudentId.trim(), 24),
        grade: selectedFeeTier.gradeGroup,
      });
      setFeePaying(false);
    }, 180);
  };

  const submitContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactBusy) return;
    if (contactName.trim().length < 2) {
      setContactError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!isValidPhone(contactPhone)) {
      setContactError('Please enter a valid 8–15 digit phone number.');
      return;
    }
    if (!contactEmail.trim() || !isValidEmail(contactEmail)) {
      setContactError('Please enter a valid email address.');
      return;
    }
    if (contactMsg.trim().length < 10) {
      setContactError('Please write a message of at least 10 characters.');
      return;
    }
    setContactError(null);
    setContactBusy(true);
    setTimeout(() => {
      setContactDone(`Demo inquiry logged (#CNT-${Math.floor(200 + Math.random() * 799)}). Our school office responds within 1 working day.`);
      setContactBusy(false);
    }, 180);
  };

  const rootStyle: React.CSSProperties = {
    background: cfg.theme.bg,
    color: cfg.theme.text,
    fontFamily: cfg.theme.bodyFont,
    minHeight: '100vh',
    overflowX: 'hidden',
  };

  const containerStyle: React.CSSProperties = {
    maxWidth: 1180,
    margin: '0 auto',
    padding: '24px 18px',
  };

  const cardStyle: React.CSSProperties = {
    background: cfg.theme.surface,
    border: `1px solid ${cfg.theme.border}`,
    borderRadius: `${cfg.theme.radius}px`,
    padding: 18,
  };

  const btnPrimary: React.CSSProperties = {
    padding: '10px 18px',
    borderRadius: `${Math.min(12, cfg.theme.radius)}px`,
    border: 'none',
    background: cfg.theme.primary,
    color: '#FFFFFF',
    fontWeight: 700,
    fontSize: '0.88rem',
    cursor: 'pointer',
    fontFamily: 'inherit',
  };

  const btnOutline: React.CSSProperties = {
    padding: '10px 18px',
    borderRadius: `${Math.min(12, cfg.theme.radius)}px`,
    border: `1.5px solid ${cfg.theme.primary}`,
    background: 'transparent',
    color: cfg.theme.primary,
    fontWeight: 700,
    fontSize: '0.88rem',
    cursor: 'pointer',
    fontFamily: 'inherit',
  };

  return (
    <NavigationShell
      navMode={doc.navMode}
      brandName={cfg.schoolName}
      logoIcon="graduation"
      navItems={navItems}
      ctaLabel={t5Text ? t5Text.applyNow : 'Apply / Enquire'}
      activeNavId={page}
      onNavigate={(id) => {
        const mapped = NAV_FALLBACK_MAP[id] || (SCHOOL_PAGES.includes(id as SchoolPageId) ? (id as SchoolPageId) : 'home');
        navigate(mapped);
      }}
      extraActions={
        <button
          type="button"
          onClick={() => navigate('portals')}
          style={{
            padding: '6px 11px',
            borderRadius: 999,
            border: `1px solid ${cfg.theme.border}`,
            background: cfg.theme.surfaceAlt,
            color: cfg.theme.text,
            fontSize: '0.76rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Portals
        </button>
      }
    >
      <div style={rootStyle} data-school-template={schoolId}>
        {/* Top Sample Data + Helpline Utility Strip (+ Always-Visible Language Switcher on International School) */}
        <div
          style={{
            background: cfg.theme.primary,
            color: '#FFFFFF',
            padding: '8px 18px',
            fontSize: '0.78rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <div>
            <strong>{cfg.boardTag}</strong> · {cfg.established} · Helpline: {cfg.helpline}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            {schoolId === 'school-app-style' && (
              <div style={{ display: 'inline-flex', gap: 4, background: 'rgba(255,255,255,0.14)', padding: 3, borderRadius: 999, border: '1px solid rgba(255,255,255,0.28)' }}>
                {(['en', 'ta', 'hi'] as SchoolLang[]).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => handleSetLang(l)}
                    style={{
                      padding: '4px 9px',
                      borderRadius: 999,
                      border: 'none',
                      background: lang === l ? '#FFFFFF' : 'transparent',
                      color: lang === l ? '#14532D' : '#FFFFFF',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    {SCHOOL_LANG_LABELS[l]}
                  </button>
                ))}
              </div>
            )}
            <span style={{ opacity: 0.94 }}>
              {t5Text ? t5Text.sampleBanner : 'Sample Demo School Portal · No real children’s records, photos, or live payments.'}
            </span>
          </div>
        </div>

        {/* Sub-page Breadcrumb Header when not on Home */}
        {page !== 'home' && (
          <div style={{ background: cfg.theme.surfaceAlt, borderBottom: `1px solid ${cfg.theme.border}`, padding: '10px 18px' }}>
            <div style={{ maxWidth: 1180, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <div style={{ fontSize: '0.84rem', color: cfg.theme.muted }}>
                <button
                  type="button"
                  onClick={() => navigate('home')}
                  style={{ background: 'none', border: 'none', padding: 0, color: cfg.theme.primary, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}
                >
                  {cfg.schoolName}
                </button>
                <span style={{ margin: '0 8px' }}>/</span>
                <strong style={{ color: cfg.theme.text }}>{navItems.find((n) => n.id === page)?.label || page}</strong>
              </div>
              <button type="button" onClick={() => navigate('home')} style={{ ...btnOutline, padding: '6px 12px', fontSize: '0.78rem' }}>
                ← Back to Home
              </button>
            </div>
          </div>
        )}

        {toast && (
          <div
            role="status"
            style={{
              position: 'fixed',
              bottom: 20,
              right: 20,
              zIndex: 60,
              background: '#0F172A',
              color: '#FFFFFF',
              padding: '12px 18px',
              borderRadius: 12,
              boxShadow: '0 12px 30px rgba(0,0,0,0.22)',
              fontSize: '0.84rem',
              fontWeight: 600,
              maxWidth: 340,
            }}
          >
            {toast}
          </div>
        )}

        {/* ==================== 1. HOME PAGE ==================== */}
        {page === 'home' && (
          <div>
            {/* Band 1: Distinct Architectural Hero Per School Template */}
            {schoolId === 'school-visual' ? (
              <section
                style={{
                  position: 'relative',
                  minHeight: 430,
                  display: 'flex',
                  alignItems: 'center',
                  color: '#FFFFFF',
                  background: `linear-gradient(95deg, rgba(17,24,39,0.92) 0%, rgba(17,24,39,0.72) 56%, rgba(234,88,12,0.52) 100%), url(${imgs.heroCampus}) center/cover no-repeat`,
                  padding: '52px 18px',
                }}
              >
                <div style={{ maxWidth: 1180, margin: '0 auto', width: '100%' }}>
                  <span style={{ display: 'inline-block', padding: '6px 14px', borderRadius: 999, background: cfg.theme.primary, color: '#FFFFFF', fontSize: '0.76rem', fontWeight: 800, letterSpacing: '0.08em', marginBottom: 14 }}>
                    ATHLETICS + CONSERVATORY · FULL-BLEED EDITION
                  </span>
                  <h1 style={{ margin: '0 0 14px', maxWidth: 680, fontFamily: cfg.theme.headingFont, fontSize: 'clamp(2.1rem, 4.5vw, 3.4rem)', lineHeight: 1.06, fontWeight: 800, color: '#FFFFFF', textTransform: 'uppercase' }}>
                    {cfg.heroTitle}
                  </h1>
                  <p style={{ margin: '0 0 22px', maxWidth: 600, fontSize: '1.04rem', lineHeight: 1.6, color: '#F3F4F6' }}>
                    {cfg.heroSubtitle}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    <button type="button" onClick={() => navigate('admissions')} style={btnPrimary}>Online Admission Enquiry</button>
                    <button type="button" onClick={() => navigate('student-life')} style={{ ...btnOutline, borderColor: '#FFFFFF', color: '#FFFFFF' }}>{cfg.specialTitle}</button>
                    <button type="button" onClick={() => navigate('portals')} style={{ ...btnOutline, borderColor: '#FDBA74', color: '#FED7AA' }}>Athlete &amp; Parent Portal</button>
                  </div>
                </div>
              </section>
            ) : schoolId === 'school-editorial' ? (
              <section style={{ background: cfg.theme.heroBg, color: cfg.theme.heroText, padding: '44px 18px 36px' }}>
                <div style={{ maxWidth: 1040, margin: '0 auto', textAlign: 'center' }}>
                  <span style={{ display: 'inline-block', padding: '5px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.14)', color: '#5EEAD4', fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.08em', marginBottom: 12 }}>
                    MODERN STEM JOURNAL · EDITORIAL WORKSPACE
                  </span>
                  <h1 style={{ margin: '0 auto 12px', maxWidth: 820, fontFamily: cfg.theme.headingFont, fontSize: 'clamp(1.9rem, 4vw, 3rem)', lineHeight: 1.12, fontWeight: 800, color: '#FFFFFF' }}>
                    {cfg.heroTitle}
                  </h1>
                  <p style={{ margin: '0 auto 20px', maxWidth: 690, fontSize: '1rem', lineHeight: 1.6, color: '#CCFBF1' }}>
                    {cfg.heroSubtitle}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 24 }}>
                    <button type="button" onClick={() => navigate('student-life')} style={{ ...btnPrimary, background: '#14B8A6', color: '#042F2E' }}>{cfg.specialTitle}</button>
                    <button type="button" onClick={() => navigate('admissions')} style={{ ...btnOutline, borderColor: '#FFFFFF', color: '#FFFFFF' }}>Online Admission Enquiry</button>
                    <button type="button" onClick={() => navigate('portals')} style={{ ...btnOutline, borderColor: '#5EEAD4', color: '#5EEAD4' }}>LMS &amp; Portals</button>
                  </div>
                  <img
                    src={imgs.heroCampus}
                    alt={`${cfg.schoolName} STEM dome campus`}
                    style={{ width: '100%', height: 290, objectFit: 'cover', borderRadius: 14, border: '2px solid rgba(94,234,212,0.35)' }}
                  />
                </div>
              </section>
            ) : schoolId === 'school-dashboard' ? (
              <section style={{ background: cfg.theme.heroBg, color: cfg.theme.heroText, padding: '38px 18px 42px' }}>
                <div style={{ maxWidth: 1180, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 22, alignItems: 'center' }}>
                  <div style={{ background: '#FFFFFF', padding: 24, borderRadius: 24, border: `2px solid ${cfg.theme.border}` }}>
                    <span style={{ display: 'inline-block', padding: '5px 12px', borderRadius: 999, background: '#FFEDD5', color: '#C2410C', fontSize: '0.75rem', fontWeight: 800, marginBottom: 10 }}>
                      {cfg.boardTag}
                    </span>
                    <h1 style={{ margin: '0 0 12px', fontFamily: cfg.theme.headingFont, fontSize: 'clamp(1.8rem, 3.5vw, 2.7rem)', lineHeight: 1.14, color: '#0F172A' }}>
                      {cfg.heroTitle}
                    </h1>
                    <p style={{ margin: '0 0 18px', fontSize: '0.96rem', lineHeight: 1.6, color: '#475569' }}>
                      {cfg.heroSubtitle}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      <button type="button" onClick={() => navigate('student-life')} style={btnPrimary}>{cfg.specialTitle}</button>
                      <button type="button" onClick={() => navigate('admissions')} style={btnOutline}>Enquire Online</button>
                    </div>
                  </div>
                  <img
                    src={imgs.heroCampus}
                    alt={`${cfg.schoolName} campus exterior illustration`}
                    style={{ width: '100%', height: 310, objectFit: 'cover', borderRadius: 24, border: '4px solid #FFFFFF' }}
                  />
                </div>
              </section>
            ) : schoolId === 'school-app-style' ? (
              <section style={{ background: '#F0FDF4', color: '#0F172A', padding: '32px 18px 40px', borderBottom: '1px solid #BBF7D0' }}>
                <div style={{ maxWidth: 1180, margin: '0 auto', display: 'grid', gap: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                    <span style={{ display: 'inline-block', padding: '5px 12px', borderRadius: 999, background: '#DCFCE7', color: '#14532D', fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.05em' }}>
                      {t5Text ? t5Text.heroEyebrow : cfg.boardTag}
                    </span>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      <button type="button" onClick={() => navigate('student-life')} style={{ ...btnPrimary, padding: '8px 14px', fontSize: '0.8rem' }}>{t5Text ? t5Text.exploreTour : cfg.specialTitle}</button>
                      <button type="button" onClick={() => navigate('admissions')} style={{ ...btnOutline, padding: '8px 14px', fontSize: '0.8rem' }}>{t5Text ? t5Text.applyNow : 'Enquire'}</button>
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 24, alignItems: 'center' }}>
                    <div>
                      <h1 style={{ margin: '0 0 12px', fontFamily: cfg.theme.headingFont, fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)', lineHeight: 1.14, fontWeight: 700, color: '#052E16' }}>
                        {t5Text ? t5Text.heroTitle : cfg.heroTitle}
                      </h1>
                      <p style={{ margin: '0 0 18px', fontSize: '0.98rem', lineHeight: 1.62, color: '#166534' }}>
                        {t5Text ? t5Text.heroSub : cfg.heroSubtitle}
                      </p>
                      <button type="button" onClick={() => navigate('portals')} style={btnPrimary}>
                        {t5Text ? t5Text.openPortal : 'Open Portals'}
                      </button>
                    </div>
                    <img
                      src={imgs.heroCampus}
                      alt={`${cfg.schoolName} green eco-glasshouse campus`}
                      style={{ width: '100%', height: 290, objectFit: 'cover', borderRadius: 18, border: '1px solid #A7F3D0' }}
                    />
                  </div>
                </div>
              </section>
            ) : (
              <section style={{ background: cfg.theme.heroBg, color: cfg.theme.heroText, padding: '44px 18px 48px' }}>
                <div style={{ maxWidth: 1180, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 28, alignItems: 'center' }}>
                  <div>
                    <span style={{ display: 'inline-block', padding: '5px 12px', borderRadius: 999, background: 'rgba(255,255,255,0.14)', color: cfg.theme.heroText, fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.06em', marginBottom: 14 }}>
                      {t5Text ? t5Text.heroEyebrow : `${cfg.boardTag.toUpperCase()} · "${cfg.motto}"`}
                    </span>
                    <h1 style={{ margin: '0 0 14px', fontFamily: cfg.theme.headingFont, fontSize: 'clamp(1.85rem, 3.8vw, 2.95rem)', lineHeight: 1.12, fontWeight: 800, color: cfg.theme.heroText }}>
                      {t5Text ? t5Text.heroTitle : cfg.heroTitle}
                    </h1>
                    <p style={{ margin: '0 0 22px', fontSize: '1.02rem', lineHeight: 1.62, opacity: 0.92, color: cfg.theme.heroText }}>
                      {t5Text ? t5Text.heroSub : cfg.heroSubtitle}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                      <button
                        type="button"
                        onClick={() => navigate('admissions')}
                        style={{ ...btnPrimary, background: cfg.theme.accent, color: schoolId === 'school-corporate' ? '#0F172A' : '#FFFFFF' }}
                      >
                        {t5Text ? t5Text.applyNow : 'Online Admission Enquiry'}
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('student-life')}
                        style={{ ...btnOutline, borderColor: cfg.theme.heroText, color: cfg.theme.heroText }}
                      >
                        {t5Text ? t5Text.exploreTour : cfg.specialTitle}
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('portals')}
                        style={{ ...btnOutline, borderColor: cfg.theme.heroText, color: cfg.theme.heroText }}
                      >
                        {t5Text ? t5Text.openPortal : 'Student / Parent / Teacher Login'}
                      </button>
                    </div>
                  </div>

                  <div>
                    <img
                      src={imgs.heroCampus}
                      alt={`${cfg.schoolName} campus view`}
                      style={{ width: '100%', height: 320, objectFit: 'cover', borderRadius: `${Math.min(20, cfg.theme.radius + 4)}px`, border: '3px solid rgba(255,255,255,0.22)' }}
                    />
                  </div>
                </div>
              </section>
            )}

            {/* Band 2: Key Proof Stats & Quick Action Jump Grid */}
            <div style={containerStyle}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: 14, marginBottom: 28 }}>
                {cfg.heroMetrics.map((m) => (
                  <div key={m.label} style={{ ...cardStyle, textAlign: 'center', background: cfg.theme.surfaceAlt }}>
                    <div style={{ fontSize: '1.55rem', fontWeight: 800, color: cfg.theme.primary, fontFamily: cfg.theme.headingFont }}>{m.value}</div>
                    <div style={{ fontSize: '0.82rem', color: cfg.theme.muted, fontWeight: 600 }}>{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Band 3: Quick Journeys */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))', gap: 14, marginBottom: 34 }}>
                {[
                  { title: 'Online Admission & Tracking', desc: 'Enquire online, choose grade band & track ID status.', target: 'admissions' as SchoolPageId, cta: 'Apply / Track' },
                  { title: cfg.specialTitle, desc: 'Launch this template’s signature interactive school workspace.', target: 'student-life' as SchoolPageId, cta: 'Open Signature Feature' },
                  { title: 'Fee Structure & Bus Routes', desc: 'Simulated demo tuition payment + GPS bus route finder.', target: 'fees-transport' as SchoolPageId, cta: 'Fees & Transport' },
                  { title: 'Role-Isolated Portals', desc: 'Demo view for single Student, Parent, or Teacher records.', target: 'portals' as SchoolPageId, cta: 'Open Portals' },
                ].map((q) => (
                  <div key={q.title} style={{ ...cardStyle, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
                    <div>
                      <h2 style={{ margin: '0 0 6px', fontSize: '1.05rem', fontFamily: cfg.theme.headingFont, color: cfg.theme.text }}>{q.title}</h2>
                      <p style={{ margin: 0, fontSize: '0.84rem', color: cfg.theme.muted, lineHeight: 1.5 }}>{q.desc}</p>
                    </div>
                    <button type="button" onClick={() => navigate(q.target)} style={{ ...btnPrimary, width: '100%' }}>
                      {q.cta}
                    </button>
                  </div>
                ))}
              </div>

              {/* Band 4: Signature Interactive Module Embedded Live (text/interactive controls only so uniqueFeatureVisual renders exclusively on Student Life) */}
              <div style={{ marginBottom: 36 }}>
                <SchoolSignatureModules cfg={cfg} imgs={imgs} lang={lang} showVisual={false} />
              </div>

              {/* Band 5: Principal's Message & Achievements Spotlight */}
              <section style={{ ...cardStyle, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 22, alignItems: 'center', marginBottom: 34 }}>
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: cfg.theme.primary }}>
                    Leadership &amp; Vision
                  </span>
                  <h2 style={{ margin: '6px 0 8px', fontFamily: cfg.theme.headingFont, fontSize: '1.45rem', color: cfg.theme.text }}>
                    {t5Text ? t5Text.sectionTitles.principalHeading : `Principal's Message — ${cfg.principal.name}`}
                  </h2>
                  <div style={{ fontSize: '0.82rem', color: cfg.theme.muted, marginBottom: 10 }}>{cfg.principal.credentials}</div>
                  <p style={{ margin: '0 0 14px', fontSize: '0.94rem', lineHeight: 1.65, color: cfg.theme.text }}>"{cfg.principal.message}"</p>
                  <button type="button" onClick={() => navigate('about')} style={btnOutline}>
                    Read Full Vision, Story &amp; Achievements →
                  </button>
                </div>
                <div style={{ display: 'grid', gap: 10 }}>
                  {cfg.achievements.map((a) => (
                    <div key={a.title} style={{ padding: 12, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
                      <div style={{ fontSize: '0.76rem', fontWeight: 800, color: cfg.theme.primary }}>{a.year} · {a.metric}</div>
                      <div style={{ fontWeight: 700, fontSize: '0.88rem', color: cfg.theme.text }}>{a.title}</div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Band 6: Academics & Faculty Teaser */}
              <section style={{ marginBottom: 34 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
                  <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont, fontSize: '1.45rem', color: cfg.theme.text }}>
                    {t5Text ? t5Text.sectionTitles.academics : 'Curriculum & Grade Wings'}
                  </h2>
                  <button type="button" onClick={() => navigate('academics')} style={btnOutline}>All Syllabi &amp; Classes →</button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: 14 }}>
                  {cfg.gradeBands.map((gb) => (
                    <div key={gb.band} style={cardStyle}>
                      <div style={{ fontSize: '0.75rem', fontWeight: 800, color: cfg.theme.primary }}>{gb.grades} · Ratio {gb.ratio}</div>
                      <h3 style={{ margin: '4px 0 6px', fontFamily: cfg.theme.headingFont, fontSize: '1.12rem', color: cfg.theme.text }}>{gb.band}</h3>
                      <p style={{ margin: '0 0 10px', fontSize: '0.84rem', color: cfg.theme.muted }}>{gb.curriculum}</p>
                      <div style={{ fontSize: '0.78rem', color: cfg.theme.text }}><strong>Core:</strong> {gb.subjects.slice(0, 3).join(' · ')}</div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Band 7: Campus Exploration & Safe Environment */}
              <section style={{ ...cardStyle, marginBottom: 34, background: cfg.theme.surfaceAlt }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
                  <div style={{ maxWidth: 660 }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: cfg.theme.primary }}>
                      Sample Student Life · Illustrated Event Scenes (Zero Real Child Photos)
                    </span>
                    <h2 style={{ margin: '6px 0 8px', fontFamily: cfg.theme.headingFont, fontSize: '1.4rem', color: cfg.theme.text }}>
                      {t5Text ? t5Text.sectionTitles.exploreBandTitle : 'Explore Labs, Faculty, Illustrated Gallery & Safe Policy'}
                    </h2>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: cfg.theme.muted, lineHeight: 1.55 }}>
                      Inspect unique educator profiles, dedicated science laboratories, library wings, GPS school buses, and illustrated annual highlights.
                    </p>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    <button type="button" onClick={() => navigate('facilities')} style={btnPrimary}>Facilities</button>
                    <button type="button" onClick={() => navigate('faculty')} style={btnOutline}>Faculty</button>
                    <button type="button" onClick={() => navigate('gallery')} style={btnOutline}>Gallery</button>
                    <button type="button" onClick={() => navigate('contact')} style={btnOutline}>Safety &amp; Map</button>
                  </div>
                </div>
              </section>

              {/* Band 8: News, Calendar Highlights & Transport Teaser */}
              <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 18 }}>
                <div style={cardStyle}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <h3 style={{ margin: 0, fontFamily: cfg.theme.headingFont, color: cfg.theme.text }}>
                      {t5Text ? t5Text.sectionTitles.noticesTitle : 'Latest Notices & Calendar'}
                    </h3>
                    <button type="button" onClick={() => navigate('news-events')} style={{ ...btnOutline, padding: '5px 10px', fontSize: '0.75rem' }}>All Events</button>
                  </div>
                  <div style={{ display: 'grid', gap: 10 }}>
                    {cfg.newsEvents.slice(0, 3).map((ne) => (
                      <div key={ne.id} style={{ padding: 10, borderRadius: 8, background: cfg.theme.surfaceAlt }}>
                        <div style={{ fontSize: '0.74rem', fontWeight: 800, color: cfg.theme.primary }}>{ne.type} · {ne.date}</div>
                        <div style={{ fontWeight: 700, fontSize: '0.88rem', color: cfg.theme.text }}>{ne.title}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={cardStyle}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <h3 style={{ margin: 0, fontFamily: cfg.theme.headingFont, color: cfg.theme.text }}>
                      {t5Text ? t5Text.sectionTitles.transitTitle : 'Safe Campus Transit & FAQs'}
                    </h3>
                    <button type="button" onClick={() => navigate('fees-transport')} style={{ ...btnOutline, padding: '5px 10px', fontSize: '0.75rem' }}>Fees &amp; Buses</button>
                  </div>
                  <div style={{ display: 'grid', gap: 8, marginBottom: 12 }}>
                    {cfg.busRoutes.map((r) => (
                      <div key={r.routeNo} style={{ padding: 9, borderRadius: 8, background: cfg.theme.surfaceAlt, fontSize: '0.82rem', color: cfg.theme.text }}>
                        <strong>{r.routeNo} · {r.zone}</strong> ({r.pickupTime})
                      </div>
                    ))}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: cfg.theme.muted }}>
                    {cfg.busRoutes.length} GPS corridors active · Attendant verified · {cfg.address}
                  </div>
                </div>
              </section>
            </div>
          </div>
        )}

        {/* ==================== 2. ABOUT & PRINCIPAL PAGE ==================== */}
        {page === 'about' && (
          <div style={containerStyle}>
            <h2 style={{ fontFamily: cfg.theme.headingFont, fontSize: '1.85rem', margin: '0 0 18px', color: cfg.theme.text }}>
              {t5Text ? t5Text.sectionTitles.about : `About ${cfg.schoolName}`}
            </h2>
            <div style={{ ...cardStyle, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 22, alignItems: 'center', marginBottom: 22 }}>
              <img src={imgs.principalPortrait} alt={cfg.principal.name} style={{ width: '100%', maxWidth: 280, borderRadius: 16, margin: '0 auto', display: 'block' }} />
              <div>
                <span style={{ fontSize: '0.76rem', fontWeight: 800, color: cfg.theme.primary }}>{cfg.established} · {cfg.boardTag}</span>
                <h3 style={{ margin: '6px 0 6px', fontFamily: cfg.theme.headingFont, fontSize: '1.4rem', color: cfg.theme.text }}>{cfg.principal.name}</h3>
                <div style={{ fontSize: '0.84rem', color: cfg.theme.muted, marginBottom: 10 }}>{cfg.principal.credentials}</div>
                <p style={{ margin: '0 0 14px', lineHeight: 1.65, color: cfg.theme.text }}>{cfg.principal.message}</p>
                <div style={{ padding: 12, borderRadius: 10, background: cfg.theme.surfaceAlt, fontSize: '0.86rem', color: cfg.theme.text }}>
                  <strong>School Motto:</strong> "{cfg.motto}"
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 16, marginBottom: 22 }}>
              <div style={cardStyle}>
                <h3 style={{ margin: '0 0 8px', color: cfg.theme.primary, fontFamily: cfg.theme.headingFont }}>Our Vision</h3>
                <p style={{ margin: 0, color: cfg.theme.text, lineHeight: 1.6 }}>{cfg.vision}</p>
              </div>
              <div style={cardStyle}>
                <h3 style={{ margin: '0 0 8px', color: cfg.theme.primary, fontFamily: cfg.theme.headingFont }}>Our Mission</h3>
                <p style={{ margin: 0, color: cfg.theme.text, lineHeight: 1.6 }}>{cfg.mission}</p>
              </div>
            </div>

            <h3 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 12px', color: cfg.theme.text }}>Honors &amp; Achievements (Sample Data)</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 14 }}>
              {cfg.achievements.map((a) => (
                <div key={a.title} style={{ ...cardStyle, background: cfg.theme.surfaceAlt }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 800, color: cfg.theme.primary }}>{a.year} · {a.metric}</div>
                  <div style={{ fontWeight: 700, marginTop: 4, color: cfg.theme.text }}>{a.title}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== 3. ACADEMICS BY CLASS PAGE ==================== */}
        {page === 'academics' && (
          <div style={containerStyle}>
            <h2 style={{ fontFamily: cfg.theme.headingFont, fontSize: '1.85rem', margin: '0 0 18px', color: cfg.theme.text }}>
              {t5Text ? t5Text.sectionTitles.academics : 'Academics, Curriculum & Classroom Studio'}
            </h2>
            <div style={{ ...cardStyle, marginBottom: 22, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 18, alignItems: 'center' }}>
              <img src={imgs.classroom} alt={`${cfg.schoolName} learning studio`} style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 12 }} />
              <div>
                <h3 style={{ margin: '0 0 8px', fontFamily: cfg.theme.headingFont, color: cfg.theme.text }}>Balanced Class Progression &amp; Small Cohorts</h3>
                <p style={{ margin: '0 0 12px', fontSize: '0.92rem', color: cfg.theme.muted, lineHeight: 1.6 }}>
                  Every wing maintains strict student-teacher ratios and inquiry-based formative assessments rather than rote pressure.
                </p>
                <button type="button" onClick={() => navigate('admissions')} style={btnPrimary}>Enquire About Grade Eligibility</button>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 16 }}>
              {cfg.gradeBands.map((gb) => (
                <div key={gb.band} style={cardStyle}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 10 }}>
                    <div>
                      <span style={{ fontSize: '0.76rem', fontWeight: 800, color: cfg.theme.primary }}>{gb.grades}</span>
                      <h3 style={{ margin: '2px 0 0', fontFamily: cfg.theme.headingFont, color: cfg.theme.text }}>{gb.band}</h3>
                    </div>
                    <span style={{ padding: '5px 12px', borderRadius: 999, background: cfg.theme.surfaceAlt, color: cfg.theme.text, fontWeight: 700, fontSize: '0.8rem', alignSelf: 'center' }}>
                      Teacher Ratio {gb.ratio}
                    </span>
                  </div>
                  <p style={{ margin: '0 0 10px', fontSize: '0.88rem', color: cfg.theme.muted }}><strong>Framework:</strong> {gb.curriculum}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                    {gb.subjects.map((sub) => (
                      <span key={sub} style={{ padding: '5px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, fontSize: '0.8rem', color: cfg.theme.text }}>
                        {sub}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setToast(`Sample download started: ${gb.syllabusDoc}`)}
                    style={btnOutline}
                  >
                    Download Syllabus ({gb.syllabusDoc})
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== 4. ADMISSIONS ENQUIRY & TRACKING ==================== */}
        {page === 'admissions' && (
          <div style={containerStyle}>
            <h2 style={{ fontFamily: cfg.theme.headingFont, fontSize: '1.85rem', margin: '0 0 18px', color: cfg.theme.text }}>
              {t5Text ? t5Text.sectionTitles.admissions : 'Online Admission Enquiry & Status Tracking'}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 20, alignItems: 'start' }}>
              <form onSubmit={submitAdmission} style={cardStyle}>
                <h3 style={{ margin: '0 0 12px', fontFamily: cfg.theme.headingFont, color: cfg.theme.text }}>Submit Admission Application (Sample Demo)</h3>
                <div style={{ display: 'grid', gap: 10 }}>
                  <input
                    type="text"
                    aria-label="Applicant Sample Full Name"
                    placeholder="Applicant Sample Name *"
                    maxLength={80}
                    value={appStudentName}
                    onChange={(e) => setAppStudentName(e.target.value)}
                    style={{ padding: '10px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, background: cfg.theme.bg }}
                  />
                  <input
                    type="text"
                    aria-label="Guardian Contact Name"
                    placeholder="Parent / Guardian Name *"
                    maxLength={80}
                    value={appParentName}
                    onChange={(e) => setAppParentName(e.target.value)}
                    style={{ padding: '10px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, background: cfg.theme.bg }}
                  />
                  <select
                    aria-label="Class Applying For"
                    value={appGrade}
                    onChange={(e) => setAppGrade(e.target.value)}
                    style={{ padding: '10px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, background: cfg.theme.bg }}
                  >
                    {cfg.gradeBands.map((g) => (
                      <option key={g.band} value={g.grades}>{g.band} ({g.grades})</option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    aria-label="Guardian Phone Number"
                    placeholder="Guardian Phone (8–15 digits) *"
                    maxLength={20}
                    value={appPhone}
                    onChange={(e) => setAppPhone(e.target.value)}
                    style={{ padding: '10px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, background: cfg.theme.bg }}
                  />
                  <input
                    type="email"
                    aria-label="Guardian Email"
                    placeholder="Guardian Email *"
                    maxLength={80}
                    value={appEmail}
                    onChange={(e) => setAppEmail(e.target.value)}
                    style={{ padding: '10px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, background: cfg.theme.bg }}
                  />
                  <label style={{ fontSize: '0.8rem', color: cfg.theme.muted }}>
                    Preferred Campus Interaction Date:
                    <input
                      type="date"
                      min={getTodayIso()}
                      value={appVisitDate}
                      onChange={(e) => setAppVisitDate(e.target.value)}
                      style={{ display: 'block', width: '100%', marginTop: 4, padding: '9px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, background: cfg.theme.bg }}
                    />
                  </label>
                  {appError && <div role="alert" style={{ padding: 10, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontSize: '0.82rem', fontWeight: 600 }}>{appError}</div>}
                  {appSuccess && <div role="status" style={{ padding: 10, borderRadius: 8, background: '#D1FAE5', color: '#065F46', fontSize: '0.82rem', fontWeight: 700 }}>{appSuccess}</div>}
                  <button type="submit" disabled={appSubmitting} style={btnPrimary}>
                    {appSubmitting ? 'Generating Application ID...' : 'Submit Admission Enquiry (Demo)'}
                  </button>
                </div>
              </form>

              <div style={cardStyle}>
                <h3 style={{ margin: '0 0 12px', fontFamily: cfg.theme.headingFont, color: cfg.theme.text }}>Application Status Tracker</h3>
                <p style={{ margin: '0 0 10px', fontSize: '0.84rem', color: cfg.theme.muted }}>
                  Enter sample ID <code>ADM-2026-104</code> or any newly submitted Application ID above.
                </p>
                <input
                  type="text"
                  aria-label="Search Application ID"
                  value={trackIdQuery}
                  maxLength={32}
                  onChange={(e) => setTrackIdQuery(e.target.value)}
                  placeholder="Enter Reference ID (e.g. ADM-2026-104)"
                  style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, background: cfg.theme.bg, marginBottom: 14 }}
                />
                {trackedApp ? (
                  <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt, border: `1px solid ${cfg.theme.primary}` }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 800, color: cfg.theme.primary }}>{trackedApp.id} · Visit {trackedApp.date}</div>
                    <div style={{ fontWeight: 700, fontSize: '1.05rem', color: cfg.theme.text, margin: '4px 0' }}>{trackedApp.studentName} ({trackedApp.grade})</div>
                    <div style={{ fontSize: '0.86rem', color: '#065F46', fontWeight: 700 }}>Status: {trackedApp.status}</div>
                  </div>
                ) : (
                  <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt, color: cfg.theme.muted, fontSize: '0.85rem' }}>
                    No application matched "{trackIdQuery}". Try <code>ADM-2026-104</code> or submit the form.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==================== 5. FACULTY DIRECTORY ==================== */}
        {page === 'faculty' && (
          <div style={containerStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
              <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont, fontSize: '1.85rem', color: cfg.theme.text }}>
                {t5Text ? t5Text.sectionTitles.faculty : 'Academic Faculty Directory'}
              </h2>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {['All', 'Sciences', 'Humanities & Languages', 'Mathematics & Tech', 'Arts & Athletics'].map((dept) => (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setFacultyDept(dept)}
                    style={{
                      padding: '7px 12px',
                      borderRadius: 999,
                      border: `1px solid ${facultyDept === dept ? cfg.theme.primary : cfg.theme.border}`,
                      background: facultyDept === dept ? cfg.theme.primary : cfg.theme.surface,
                      color: facultyDept === dept ? '#FFFFFF' : cfg.theme.text,
                      fontWeight: 700,
                      fontSize: '0.78rem',
                      cursor: 'pointer',
                    }}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>

            {filteredFaculty.length === 0 ? (
              <div style={cardStyle}>
                <p style={{ margin: '0 0 10px', color: cfg.theme.muted }}>No faculty listed under "{facultyDept}" at this campus.</p>
                <button type="button" onClick={() => setFacultyDept('All')} style={btnPrimary}>Show All Faculty</button>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 18 }}>
                {filteredFaculty.map((f) => (
                  <div key={f.id} style={cardStyle}>
                    <img
                      src={imgs[f.photoKey]}
                      alt={f.name}
                      loading="lazy"
                      decoding="async"
                      style={{ width: '100%', height: 230, objectFit: 'cover', borderRadius: 12, marginBottom: 12 }}
                    />
                    <div style={{ fontSize: '0.74rem', fontWeight: 800, color: cfg.theme.primary }}>{f.department} · {f.experienceYears} Yrs Exp</div>
                    <h3 style={{ margin: '4px 0', fontFamily: cfg.theme.headingFont, color: cfg.theme.text }}>{f.name}</h3>
                    <div style={{ fontSize: '0.82rem', fontWeight: 700, color: cfg.theme.muted, marginBottom: 6 }}>{f.designation} · {f.qualifications}</div>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: cfg.theme.muted, lineHeight: 1.5 }}>{f.bio}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ==================== 6. FACILITIES & LABS ==================== */}
        {page === 'facilities' && (
          <div style={containerStyle}>
            <h2 style={{ fontFamily: cfg.theme.headingFont, fontSize: '1.85rem', margin: '0 0 18px', color: cfg.theme.text }}>
              {t5Text ? t5Text.sectionTitles.facilities : 'Campus Facilities, Labs & Studios'}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 18 }}>
              {cfg.facilities.map((fac) => (
                <div key={fac.id} style={cardStyle}>
                  <img
                    src={imgs[fac.imageKey]}
                    alt={fac.name}
                    loading="lazy"
                    decoding="async"
                    style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 10, marginBottom: 12 }}
                  />
                  <div style={{ fontSize: '0.76rem', fontWeight: 800, color: cfg.theme.primary }}>{fac.category} · {fac.capacity}</div>
                  <h3 style={{ margin: '4px 0 6px', fontFamily: cfg.theme.headingFont, color: cfg.theme.text }}>{fac.name}</h3>
                  <p style={{ margin: 0, fontSize: '0.86rem', color: cfg.theme.muted, lineHeight: 1.55 }}>{fac.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== 7. STUDENT LIFE & SIGNATURE FEATURE ==================== */}
        {page === 'student-life' && (
          <div style={containerStyle}>
            <h2 style={{ fontFamily: cfg.theme.headingFont, fontSize: '1.85rem', margin: '0 0 18px', color: cfg.theme.text }}>
              {t5Text ? t5Text.sectionTitles.studentLife : `Student Life & ${cfg.specialTitle}`}
            </h2>
            <div style={{ marginBottom: 22 }}>
              <SchoolSignatureModules cfg={cfg} imgs={imgs} lang={lang} />
            </div>
            <div style={{ ...cardStyle, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 18, alignItems: 'center', background: cfg.theme.surfaceAlt }}>
              <img
                src={imgs.studentLifeIllus}
                alt="Student Life Illustrated Activities"
                loading="lazy"
                decoding="async"
                style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 12 }}
              />
              <div>
                <h3 style={{ margin: '0 0 8px', fontFamily: cfg.theme.headingFont, color: cfg.theme.text }}>Wellbeing, Mentorship &amp; Safe Community</h3>
                <p style={{ margin: '0 0 12px', fontSize: '0.9rem', color: cfg.theme.muted, lineHeight: 1.6 }}>
                  Every learner participates in structured clubs, peer reading mentors, and outdoor movement daily—backed by strict privacy and illustration-only public representation.
                </p>
                <button type="button" onClick={() => navigate('portals')} style={btnPrimary}>Open Student / Parent / Teacher Portal</button>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 8. GALLERY PAGE ==================== */}
        {page === 'gallery' && (
          <div style={containerStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
              <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont, fontSize: '1.85rem', color: cfg.theme.text }}>
                {t5Text ? t5Text.sectionTitles.gallery : 'Campus & Illustrated Event Gallery'}
              </h2>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {(['All', 'Honors & Heritage', 'Science & Creative'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setGalleryFilter(cat)}
                    style={{
                      padding: '7px 12px',
                      borderRadius: 999,
                      border: `1px solid ${galleryFilter === cat ? cfg.theme.primary : cfg.theme.border}`,
                      background: galleryFilter === cat ? cfg.theme.primary : cfg.theme.surface,
                      color: galleryFilter === cat ? '#FFFFFF' : cfg.theme.text,
                      fontWeight: 700,
                      fontSize: '0.78rem',
                      cursor: 'pointer',
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 18 }}>
              {visibleGallery.map((g) => (
                <div key={g.id} style={cardStyle}>
                  <img
                    src={g.src}
                    alt={g.title}
                    loading="lazy"
                    decoding="async"
                    style={{ width: '100%', height: 195, objectFit: 'cover', borderRadius: 10, marginBottom: 10 }}
                  />
                  <div style={{ fontSize: '0.74rem', fontWeight: 800, color: cfg.theme.primary }}>{g.tag}</div>
                  <h3 style={{ margin: '4px 0 10px', fontSize: '1rem', fontFamily: cfg.theme.headingFont, color: cfg.theme.text }}>{g.title}</h3>
                  <button type="button" onClick={() => setLightboxItem(g)} style={{ ...btnOutline, padding: '6px 12px', fontSize: '0.78rem' }}>
                    Inspect Full View
                  </button>
                </div>
              ))}
            </div>

            {lightboxItem && (
              <div
                role="dialog"
                aria-modal="true"
                style={{
                  position: 'fixed',
                  inset: 0,
                  zIndex: 80,
                  background: 'rgba(15, 23, 42, 0.82)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 16,
                }}
              >
                <div style={{ maxWidth: 680, width: '100%', background: cfg.theme.surface, borderRadius: 16, padding: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <strong style={{ color: cfg.theme.text }}>{lightboxItem.title} ({lightboxItem.tag})</strong>
                    <button type="button" onClick={() => setLightboxItem(null)} style={btnPrimary}>Close</button>
                  </div>
                  <img src={lightboxItem.src} alt={lightboxItem.title} style={{ width: '100%', maxHeight: '70vh', objectFit: 'contain', borderRadius: 10 }} />
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== 9. NEWS, EVENTS, NOTICES & CALENDAR ==================== */}
        {page === 'news-events' && (
          <div style={containerStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
              <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont, fontSize: '1.85rem', color: cfg.theme.text }}>
                {t5Text ? t5Text.sectionTitles.newsEvents : 'News, Circulars & Academic Calendar'}
              </h2>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <select aria-label="Filter by month" value={newsMonth} onChange={(e) => setNewsMonth(e.target.value)} style={{ padding: '7px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, background: cfg.theme.surface }}>
                  <option value="All">All Months</option>
                  <option value="Jan">January 2027</option>
                  <option value="Feb">February 2027</option>
                  <option value="Mar">March 2027</option>
                </select>
                <select aria-label="Filter by notice type" value={newsType} onChange={(e) => setNewsType(e.target.value)} style={{ padding: '7px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, background: cfg.theme.surface }}>
                  <option value="All">All Categories</option>
                  <option value="Notice">Pinned Notices</option>
                  <option value="Event">Campus Events</option>
                  <option value="News">School News</option>
                </select>
              </div>
            </div>

            {filteredNews.length === 0 ? (
              <div style={cardStyle}>
                <p style={{ margin: '0 0 10px', color: cfg.theme.muted }}>No calendar items matched this month &amp; category filter.</p>
                <button type="button" onClick={() => { setNewsMonth('All'); setNewsType('All'); }} style={btnPrimary}>Reset Calendar Filters</button>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: 14 }}>
                {filteredNews.map((n) => {
                  const rsvped = rsvpEventIds.includes(n.id);
                  return (
                    <div key={n.id} style={{ ...cardStyle, borderLeft: `5px solid ${n.pinned ? cfg.theme.primary : cfg.theme.accent}`, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
                      <div style={{ flex: '1 1 260px' }}>
                        <div style={{ fontSize: '0.76rem', fontWeight: 800, color: cfg.theme.primary }}>{n.type.toUpperCase()} · {n.date}</div>
                        <h3 style={{ margin: '4px 0', fontFamily: cfg.theme.headingFont, color: cfg.theme.text }}>{n.title}</h3>
                        <p style={{ margin: 0, fontSize: '0.86rem', color: cfg.theme.muted }}>{n.summary}</p>
                      </div>
                      {n.type === 'Event' && (
                        <button
                          type="button"
                          onClick={() => setRsvpEventIds((p) => (rsvped ? p.filter((x) => x !== n.id) : [...p, n.id]))}
                          style={rsvped ? { ...btnPrimary, background: '#065F46' } : btnOutline}
                        >
                          {rsvped ? '✓ Attending (Demo)' : 'RSVP (Demo)'}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ==================== 10. FEES, PAYMENT, TRANSPORT & DOWNLOADS ==================== */}
        {page === 'fees-transport' && (
          <div style={containerStyle}>
            <h2 style={{ fontFamily: cfg.theme.headingFont, fontSize: '1.85rem', margin: '0 0 18px', color: cfg.theme.text }}>
              {t5Text ? t5Text.sectionTitles.feesTransport : 'Fee Structure, Simulated Payment, Bus Routes & Downloads'}
            </h2>

            {/* Fee Matrix */}
            <div style={{ ...cardStyle, marginBottom: 22, overflowX: 'auto' }}>
              <h3 style={{ margin: '0 0 12px', fontFamily: cfg.theme.headingFont, color: cfg.theme.text }}>Sample Tuition &amp; Fee Structure (INR)</h3>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem', minWidth: 520 }}>
                <thead>
                  <tr style={{ borderBottom: `2px solid ${cfg.theme.border}`, textAlign: 'left', color: cfg.theme.muted }}>
                    <th style={{ padding: 10 }}>Grade Wing</th>
                    <th style={{ padding: 10 }}>Annual Tuition</th>
                    <th style={{ padding: 10 }}>Term 1 Payable</th>
                    <th style={{ padding: 10 }}>Lab &amp; Tech</th>
                    <th style={{ padding: 10 }}>Due Date</th>
                  </tr>
                </thead>
                <tbody>
                  {cfg.fees.map((f, idx) => (
                    <tr key={f.gradeGroup} style={{ borderBottom: `1px solid ${cfg.theme.border}`, background: feeTierIdx === idx ? cfg.theme.surfaceAlt : 'transparent' }}>
                      <td style={{ padding: 10, fontWeight: 700 }}>{f.gradeGroup}</td>
                      <td style={{ padding: 10 }}>₹{f.annualTuitionInr.toLocaleString('en-IN')}</td>
                      <td style={{ padding: 10 }}>₹{f.termFeeInr.toLocaleString('en-IN')}</td>
                      <td style={{ padding: 10 }}>₹{f.labTechFeeInr.toLocaleString('en-IN')}</td>
                      <td style={{ padding: 10 }}>{f.dueDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 20, marginBottom: 22 }}>
              {/* Simulated Fee Checkout */}
              <form onSubmit={submitSimulatedFee} style={cardStyle}>
                <h3 style={{ margin: '0 0 6px', fontFamily: cfg.theme.headingFont, color: cfg.theme.text }}>Simulated Fee Payment (Demo Only)</h3>
                <p style={{ margin: '0 0 12px', fontSize: '0.8rem', color: cfg.theme.muted }}>
                  Strictly a UI demo—never asks for real card numbers, UPI PINs, or bank credentials.
                </p>
                <div style={{ display: 'grid', gap: 10 }}>
                  <select aria-label="Select fee wing" value={feeTierIdx} onChange={(e) => setFeeTierIdx(Number(e.target.value))} style={{ padding: '9px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, background: cfg.theme.bg }}>
                    {cfg.fees.map((f, i) => (
                      <option key={f.gradeGroup} value={i}>{f.gradeGroup} (₹{f.termFeeInr.toLocaleString('en-IN')} + Lab ₹{f.labTechFeeInr.toLocaleString('en-IN')})</option>
                    ))}
                  </select>
                  <select aria-label="Include bus route" value={includeBusRoute} onChange={(e) => setIncludeBusRoute(e.target.value)} style={{ padding: '9px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, background: cfg.theme.bg }}>
                    <option value="none">No School Bus (Parent Drop)</option>
                    {cfg.busRoutes.map((b) => (
                      <option key={b.routeNo} value={b.routeNo}>Bus {b.routeNo}: {b.zone} (+₹{Math.round(b.annualTransportInr / 2).toLocaleString('en-IN')} / term)</option>
                    ))}
                  </select>
                  <input type="text" aria-label="Sample student roll ID" value={feeStudentId} maxLength={24} onChange={(e) => setFeeStudentId(e.target.value)} placeholder="Sample Student ID (e.g. STU-101) *" style={{ padding: '9px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, background: cfg.theme.bg }} />
                  <input type="text" aria-label="Guardian payer name" value={feePayerName} maxLength={80} onChange={(e) => setFeePayerName(e.target.value)} placeholder="Guardian Name for Demo Receipt *" style={{ padding: '9px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, background: cfg.theme.bg }} />
                  <div style={{ padding: 10, borderRadius: 8, background: cfg.theme.surfaceAlt, fontWeight: 800, color: cfg.theme.primary }}>
                    Term Total Payable (Sample): ₹{feeGrandTotal.toLocaleString('en-IN')}
                  </div>
                  {feeError && <div role="alert" style={{ padding: 9, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontSize: '0.82rem', fontWeight: 600 }}>{feeError}</div>}
                  <button type="submit" disabled={feePaying} style={btnPrimary}>
                    {feePaying ? 'Generating Receipt...' : 'Simulate Term Fee Payment (Demo)'}
                  </button>
                  {feeReceipt && (
                    <div role="status" style={{ padding: 12, borderRadius: 10, background: '#D1FAE5', color: '#065F46', fontSize: '0.84rem' }}>
                      <strong>Demo Receipt #{feeReceipt.ref}</strong><br />
                      Student {feeReceipt.studentId} ({feeReceipt.grade}) — ₹{feeReceipt.total.toLocaleString('en-IN')} Simulated Paid.
                    </div>
                  )}
                </div>
              </form>

              {/* Bus Routes & Downloads */}
              <div style={{ display: 'grid', gap: 16 }}>
                <div style={cardStyle}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                    <h3 style={{ margin: 0, fontFamily: cfg.theme.headingFont, color: cfg.theme.text }}>GPS Transport Routes</h3>
                    <input
                      type="text"
                      aria-label="Filter bus stops"
                      placeholder="Search stop or zone..."
                      value={busSearch}
                      onChange={(e) => setBusSearch(e.target.value)}
                      style={{ padding: '6px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, fontSize: '0.8rem', color: cfg.theme.text, background: cfg.theme.bg }}
                    />
                  </div>
                  <img
                    src={imgs.transportBus}
                    alt={`${cfg.schoolName} GPS bus fleet`}
                    loading="lazy"
                    decoding="async"
                    style={{ width: '100%', height: 165, objectFit: 'cover', borderRadius: 10, marginBottom: 12 }}
                  />
                  <div style={{ display: 'grid', gap: 8 }}>
                    {filteredRoutes.length === 0 ? (
                      <div style={{ padding: 12, borderRadius: 8, background: cfg.theme.surfaceAlt, fontSize: '0.84rem', color: cfg.theme.muted }}>
                        No bus stop matched "{busSearch}".{' '}
                        <button type="button" onClick={() => setBusSearch('')} style={{ background: 'none', border: 'none', color: cfg.theme.primary, fontWeight: 700, cursor: 'pointer', textDecoration: 'underline', padding: 0 }}>
                          Clear Filter
                        </button>
                      </div>
                    ) : (
                      filteredRoutes.map((r) => (
                        <div key={r.routeNo} style={{ padding: 10, borderRadius: 8, background: cfg.theme.surfaceAlt, fontSize: '0.82rem', color: cfg.theme.text }}>
                          <strong>{r.routeNo} · {r.zone}</strong> ({r.pickupTime})<br />
                          Stops: {r.stops.join(' → ')}
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div style={cardStyle}>
                  <h3 style={{ margin: '0 0 10px', fontFamily: cfg.theme.headingFont, color: cfg.theme.text }}>Circulars &amp; Handbooks (Downloads)</h3>
                  <div style={{ display: 'grid', gap: 8 }}>
                    {cfg.downloads.map((d) => (
                      <div key={d.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, padding: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, fontSize: '0.82rem' }}>
                        <span style={{ color: cfg.theme.text }}><strong>{d.name}</strong> ({d.size})</span>
                        <button type="button" onClick={() => setToast(`Sample download started: ${d.name}`)} style={{ ...btnOutline, padding: '5px 10px', fontSize: '0.75rem' }}>
                          Download
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 11. ROLE-ISOLATED PORTALS ==================== */}
        {page === 'portals' && (
          <div style={containerStyle}>
            <h2 style={{ fontFamily: cfg.theme.headingFont, fontSize: '1.85rem', margin: '0 0 18px', color: cfg.theme.text }}>
              {t5Text ? t5Text.sectionTitles.portals : 'Student, Parent & Teacher Portals (Sample Data)'}
            </h2>
            <SchoolPortalsSection cfg={cfg} />
          </div>
        )}

        {/* ==================== 12. CONTACT, MAP, FAQs & SAFETY POLICY ==================== */}
        {page === 'contact' && (
          <div style={containerStyle}>
            <h2 style={{ fontFamily: cfg.theme.headingFont, fontSize: '1.85rem', margin: '0 0 18px', color: cfg.theme.text }}>
              {t5Text ? t5Text.sectionTitles.contact : 'Contact Us, Campus Map, FAQs & Child Safety Policy'}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 20, marginBottom: 22 }}>
              <form onSubmit={submitContact} style={cardStyle}>
                <h3 style={{ margin: '0 0 12px', fontFamily: cfg.theme.headingFont, color: cfg.theme.text }}>Send Message to Admissions Desk</h3>
                <div style={{ display: 'grid', gap: 10 }}>
                  <input type="text" aria-label="Your Name" placeholder="Your Name *" maxLength={80} value={contactName} onChange={(e) => setContactName(e.target.value)} style={{ padding: '10px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, background: cfg.theme.bg }} />
                  <input type="tel" aria-label="Phone Number" placeholder="Phone Number (8–15 digits) *" maxLength={20} value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} style={{ padding: '10px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, background: cfg.theme.bg }} />
                  <input type="email" aria-label="Email Address" placeholder="Email Address *" maxLength={80} value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} style={{ padding: '10px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, background: cfg.theme.bg }} />
                  <textarea aria-label="Enquiry Message" rows={3} maxLength={400} placeholder="How can our admissions or safety coordinator help you? *" value={contactMsg} onChange={(e) => setContactMsg(e.target.value)} style={{ padding: '10px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, background: cfg.theme.bg, fontFamily: 'inherit' }} />
                  {contactError && <div role="alert" style={{ padding: 9, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontSize: '0.82rem', fontWeight: 600 }}>{contactError}</div>}
                  {contactDone && <div role="status" style={{ padding: 9, borderRadius: 8, background: '#D1FAE5', color: '#065F46', fontSize: '0.82rem', fontWeight: 700 }}>{contactDone}</div>}
                  <button type="submit" disabled={contactBusy} style={btnPrimary}>{contactBusy ? 'Sending...' : 'Send Demo Enquiry'}</button>
                </div>
              </form>

              <div style={cardStyle}>
                <h3 style={{ margin: '0 0 10px', fontFamily: cfg.theme.headingFont, color: cfg.theme.text }}>Campus Locator Schematic &amp; Safety Charter</h3>
                <svg viewBox="0 0 420 155" width="100%" style={{ borderRadius: 10, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.surfaceAlt, marginBottom: 12 }} role="img" aria-label="School campus access schematic map">
                  <path d="M24 120 Q 190 36 396 112" fill="none" stroke={cfg.theme.primary} strokeWidth="6" strokeDasharray="10 6" />
                  <circle cx="95" cy="92" r="10" fill={cfg.theme.accent} />
                  <circle cx="215" cy="68" r="12" fill={cfg.theme.primary} />
                  <circle cx="335" cy="94" r="10" fill={cfg.theme.accent} />
                  <text x="95" y="138" textAnchor="middle" fontSize="11" fill={cfg.theme.text} fontWeight="700">Main Gate Security</text>
                  <text x="215" y="45" textAnchor="middle" fontSize="12" fill={cfg.theme.text} fontWeight="800">{cfg.shortName} Main Campus</text>
                  <text x="335" y="138" textAnchor="middle" fontSize="11" fill={cfg.theme.text} fontWeight="700">GPS Bus Bay</text>
                </svg>
                <div style={{ fontSize: '0.84rem', color: cfg.theme.text, marginBottom: 12 }}>
                  <strong>Address:</strong> {cfg.address}<br />
                  <strong>Phone:</strong> {cfg.helpline} · <strong>Email:</strong> {cfg.email}
                </div>
                <h4 style={{ margin: '0 0 6px', color: cfg.theme.primary, fontSize: '0.92rem' }}>Mandatory Child Safety &amp; Cyber Policy</h4>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.8rem', color: cfg.theme.muted, display: 'grid', gap: 5 }}>
                  {cfg.safetyPolicies.map((pol) => (
                    <li key={pol}>{pol}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div style={cardStyle}>
              <h3 style={{ margin: '0 0 12px', fontFamily: cfg.theme.headingFont, color: cfg.theme.text }}>Frequently Asked Questions</h3>
              <div style={{ display: 'grid', gap: 8 }}>
                {cfg.faqs.map((faq, i) => (
                  <div key={faq.q} style={{ border: `1px solid ${cfg.theme.border}`, borderRadius: 10, padding: 12 }}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', padding: 0, fontWeight: 700, fontSize: '0.92rem', color: cfg.theme.text, cursor: 'pointer', display: 'flex', justifyContent: 'space-between' }}
                    >
                      <span>{faq.q}</span>
                      <span>{openFaq === i ? '−' : '+'}</span>
                    </button>
                    {openFaq === i && <p style={{ margin: '8px 0 0', fontSize: '0.86rem', color: cfg.theme.muted, lineHeight: 1.5 }}>{faq.a}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer style={{ marginTop: 44, background: '#0F172A', color: '#E2E8F0', padding: '28px 18px', fontSize: '0.82rem' }}>
          <div style={{ maxWidth: 1180, margin: '0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <strong style={{ color: '#FFFFFF', fontSize: '1rem' }}>{cfg.schoolName}</strong> · {cfg.established}<br />
              <span>{cfg.address} · {cfg.helpline}</span>
            </div>
            <div>
              Sample School Website Template ({cfg.id}) · All student, parent, fee, and timetable records are fictional demo data.
            </div>
          </div>
        </footer>
      </div>
    </NavigationShell>
  );
};
