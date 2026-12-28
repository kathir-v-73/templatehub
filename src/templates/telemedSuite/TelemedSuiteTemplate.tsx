import React, { useMemo, useState } from 'react';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { usePersistedTemplatePage } from '../shared/templateUtils';
import {
  RURAL_I18N,
  RuralLang,
  TELEMED_CHAINS,
  TelemedDoctor,
  TelemedPageId,
  TelemedTemplateId,
} from './telemedData';
import { TELEMED_IMAGES } from './telemedImages';

interface TelemedSuiteTemplateProps {
  doc: TemplateDocument;
  chainId: TelemedTemplateId;
}

const NAV_MAP: Record<string, TelemedPageId> = {
  home: 'home',
  specialities: 'specialities',
  'find-doctor': 'find-doctor',
  'booking-consent': 'booking-consent',
  'waiting-room': 'waiting-room',
  'consultation-room': 'consultation-room',
  prescription: 'prescription',
  'patient-dashboard': 'patient-dashboard',
  'doctor-dashboard': 'doctor-dashboard',
  'health-records': 'health-records',
  'help-privacy-emergency': 'help-privacy-emergency',
  features: 'specialities',
  interactive: 'booking-consent',
  reviews: 'patient-dashboard',
  faq: 'help-privacy-emergency',
};

const TELEMED_PAGES: readonly TelemedPageId[] = [
  'home', 'specialities', 'find-doctor', 'doctor-profile', 'booking-consent',
  'waiting-room', 'consultation-room', 'prescription', 'patient-dashboard',
  'doctor-dashboard', 'health-records', 'help-privacy-emergency',
];

export const TelemedSuiteTemplate: React.FC<TelemedSuiteTemplateProps> = ({ doc, chainId }) => {
  const cfg = TELEMED_CHAINS[chainId];
  const imgs = TELEMED_IMAGES[chainId];

  const [page, setPage] = usePersistedTemplatePage<TelemedPageId>(doc.id, 'home', TELEMED_PAGES);
  const [selectedDocId, setSelectedDocId] = useState<string>(cfg.doctors[0].id);

  // Find Doctor filters
  const [specFilter, setSpecFilter] = useState('All');
  const [langFilter, setLangFilter] = useState('All');
  const [availFilter, setAvailFilter] = useState('All');
  const [maxFee, setMaxFee] = useState<number>(800);

  // T5 Rural Reach: Tamil/Hindi/English & Audio-Only mode
  const [ruralLang, setRuralLang] = useState<RuralLang>('en');
  const [audioOnlyMode, setAudioOnlyMode] = useState<boolean>(chainId === 'telemedicine-app-style');

  // Booking, Consent, Symptoms & Payment Demo
  const [selectedSlot, setSelectedSlot] = useState(cfg.doctors[0].slots[0]);
  const [symptomsNote, setSymptomsNote] = useState('');
  const [medicalHistory, setMedicalHistory] = useState('No major prior surgeries (Sample Note)');
  const [uploadedReport, setUploadedReport] = useState<string | null>(null);
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [paidDemo, setPaidDemo] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);

  // Waiting Room & Consult Room (Video / Audio / Chat)
  const [queueNum, setQueueNum] = useState(3);
  const [consultMode, setConsultMode] = useState<'Video' | 'Audio' | 'Chat'>(audioOnlyMode ? 'Audio' : 'Video');
  const [chatInput, setChatInput] = useState('');
  const [chatLog, setChatLog] = useState<{ who: string; text: string }[]>([
    { who: 'Doctor Desk (Sample)', text: 'Hello! Please share what symptoms you would like to discuss today (Demo).' },
  ]);

  // T2 Family Health switcher
  const [familyProfile, setFamilyProfile] = useState<'Self (Ananya)' | 'Child (Diya)' | 'Parent (Mohan)'>('Self (Ananya)');

  // T3 Second-Opinion state
  const [secondOpinionTopic, setSecondOpinionTopic] = useState('Cardiac / Blood Pressure Second Opinion (Sample)');
  const [secondOpinionSent, setSecondOpinionSent] = useState(false);

  // T4 Care Continuity Timeline & Follow-Up state
  const [reminders, setReminders] = useState([
    { id: 'tm1', date: '18 Dec 2026', title: 'Initial Tele-Consult Review (Sample)', status: 'Completed' },
    { id: 'tm2', date: '02 Jan 2027', title: 'Lab Parameter Follow-Up Check (Sample)', status: 'Scheduled' },
  ]);
  const [newReminderTitle, setNewReminderTitle] = useState('');

  // Doctor Dashboard note entry
  const [clinicianNote, setClinicianNote] = useState('Routine tele-follow-up discussed; follow up if symptoms persist. Seek ER for red flags (Sample).');
  const [rxDownloadToast, setRxDownloadToast] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const navigate = (next: TelemedPageId, docId?: string) => {
    setPage(next);
    if (docId) setSelectedDocId(docId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { id: 'home', label: 'Home', href: '#home', icon: 'home' },
    { id: 'specialities', label: 'Specialities', href: '#specialities', icon: 'layers' },
    { id: 'find-doctor', label: 'Find Doctor', href: '#find-doctor', icon: 'stethoscope' },
    { id: 'booking-consent', label: 'Book & Consent', href: '#booking', icon: 'calendar' },
    { id: 'waiting-room', label: 'Waiting Room', href: '#waiting', icon: 'clock' },
    { id: 'consultation-room', label: 'Consult Room', href: '#consult', icon: 'video' },
    { id: 'prescription', label: 'Sample Rx', href: '#rx', icon: 'shield' },
    { id: 'patient-dashboard', label: 'Patient Portal', href: '#patient', icon: 'heart' },
    { id: 'doctor-dashboard', label: 'Doctor Desk', href: '#doctor', icon: 'book' },
    { id: 'help-privacy-emergency', label: 'Emergency & Privacy', href: '#help', icon: 'phone' },
  ];

  const activeDoc: TelemedDoctor = cfg.doctors.find((d) => d.id === selectedDocId) || cfg.doctors[0];

  const filteredDoctors = useMemo(() => {
    return cfg.doctors.filter((d) => {
      if (specFilter !== 'All' && d.speciality !== specFilter) return false;
      if (langFilter !== 'All' && !d.languages.includes(langFilter)) return false;
      if (availFilter !== 'All' && d.availability !== availFilter) return false;
      if (d.feeInr > maxFee) return false;
      return true;
    });
  }, [cfg.doctors, specFilter, langFilter, availFilter, maxFee]);

  const cardStyle: React.CSSProperties = {
    background: cfg.theme.surface,
    border: `1px solid ${cfg.theme.border}`,
    borderRadius: cfg.theme.radius,
  };

  const rt = RURAL_I18N[ruralLang];
  const isRural = cfg.specialFeature === 'rural-audio-multilingual';
  const btnPad = isRural ? '13px 20px' : '9px 15px';

  const renderSlotMedia = (url: string | null, label: string, height = 160) => {
    if (url) {
      return <img src={url} alt={label} style={{ width: '100%', height, objectFit: 'cover', display: 'block' }} />;
    }
    return (
      <div style={{ width: '100%', height, background: cfg.theme.bg, borderBottom: `1px solid ${cfg.theme.border}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 12, textAlign: 'center', fontSize: '0.76rem', color: cfg.theme.muted }}>
        <strong style={{ color: cfg.theme.primary, marginBottom: 4 }}>{label}</strong>
        <span>(Missing photo listed in report — zero duplicates)</span>
      </div>
    );
  };

  const downloadSampleRx = () => {
    const body = [
      `${cfg.brandName} — SAMPLE DIGITAL PRESCRIPTION (FOR DEMONSTRATION ONLY)`,
      `Patient Profile: ${familyProfile} (Sample Data)`,
      `Consulted Physician: ${activeDoc.name} (${activeDoc.qualifications})`,
      'Safety Note: No AI diagnosis or automatic prescribing used. Always seek emergency care (108 / 112) for severe symptoms.',
      `Clinician Summary Note: ${clinicianNote}`,
    ].join('\n');
    try {
      const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${cfg.id}-sample-rx.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      // ignore in restricted environments
    }
    setRxDownloadToast('Sample e-Prescription downloaded locally (Demo only).');
  };

  const renderSpecialFeature = () => {
    if (cfg.specialFeature === 'virtual-waiting-room') {
      return (
        <section style={{ ...cardStyle, padding: 20, borderLeft: `5px solid ${cfg.theme.primary}` }}>
          <div style={{ fontSize: '0.73rem', fontWeight: 700, color: cfg.theme.primary }}>SPECIAL FEATURE · VIRTUAL WAITING ROOM (DEMO)</div>
          <h2 style={{ margin: '4px 0 8px', fontFamily: cfg.theme.headingFont, fontSize: '1.3rem' }}>Queue Position: #{queueNum} (Est. {queueNum * 2} mins)</h2>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" onClick={() => setQueueNum((q) => (q > 1 ? q - 1 : 3))} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>Simulate Queue Progress</button>
            <button type="button" onClick={() => navigate('consultation-room')} style={{ background: '#0F172A', color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>Enter Consult Room →</button>
          </div>
        </section>
      );
    }

    if (cfg.specialFeature === 'family-profiles-records') {
      return (
        <section style={{ ...cardStyle, padding: 20, borderLeft: `5px solid ${cfg.theme.primary}` }}>
          <div style={{ fontSize: '0.73rem', fontWeight: 700, color: cfg.theme.primary }}>SPECIAL FEATURE · FAMILY PROFILES & RECORDS (SAMPLE)</div>
          <h2 style={{ margin: '4px 0 10px', fontFamily: cfg.theme.headingFont, fontSize: '1.3rem' }}>Active Profile: {familyProfile}</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {(['Self (Ananya)', 'Child (Diya)', 'Parent (Mohan)'] as const).map((fp) => (
              <button key={fp} type="button" onClick={() => setFamilyProfile(fp)} style={{ padding: '8px 14px', borderRadius: 999, border: `1px solid ${cfg.theme.border}`, background: familyProfile === fp ? cfg.theme.primary : '#FFFFFF', color: familyProfile === fp ? '#FFFFFF' : cfg.theme.text, fontWeight: 700, cursor: 'pointer' }}>{fp}</button>
            ))}
          </div>
        </section>
      );
    }

    if (cfg.specialFeature === 'second-opinion-request') {
      return (
        <section style={{ ...cardStyle, padding: 20, borderLeft: `5px solid ${cfg.theme.primary}` }}>
          <div style={{ fontSize: '0.73rem', fontWeight: 700, color: cfg.theme.accent }}>SPECIAL FEATURE · SPECIALIST SECOND-OPINION REQUEST (DEMO)</div>
          <h2 style={{ margin: '4px 0 8px', fontFamily: cfg.theme.headingFont, fontSize: '1.3rem' }}>Academic Consultant Second Review</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
            <select value={secondOpinionTopic} onChange={(e) => setSecondOpinionTopic(e.target.value)} style={{ padding: '8px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
              <option>Cardiac / Blood Pressure Second Opinion (Sample)</option>
              <option>Dermatology Biopsy Review (Sample)</option>
              <option>Paediatric Allergy Second Opinion (Sample)</option>
            </select>
            <button type="button" onClick={() => setSecondOpinionSent(true)} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '9px 15px', fontWeight: 700, cursor: 'pointer' }}>Submit Second-Opinion Request (Demo)</button>
          </div>
          {secondOpinionSent && <div style={{ marginTop: 8, color: '#059669', fontSize: '0.82rem', fontWeight: 700 }}>Demo Second-Opinion Case Created for {secondOpinionTopic}.</div>}
        </section>
      );
    }

    if (cfg.specialFeature === 'follow-up-timeline') {
      return (
        <section style={{ ...cardStyle, padding: 20, borderLeft: `5px solid ${cfg.theme.primary}` }}>
          <div style={{ fontSize: '0.73rem', fontWeight: 700, color: cfg.theme.primary }}>SPECIAL FEATURE · CARE CONTINUITY TIMELINE & REMINDERS (DEMO)</div>
          <h2 style={{ margin: '4px 0 10px', fontFamily: cfg.theme.headingFont, fontSize: '1.3rem' }}>Chronological Follow-Up Planner</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 10 }}>
            {reminders.map((r) => (
              <div key={r.id} style={{ padding: '8px 12px', background: cfg.theme.bg, borderRadius: 8, display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                <span><strong>{r.date}:</strong> {r.title}</span>
                <strong style={{ color: cfg.theme.primary }}>{r.status}</strong>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <input type="text" value={newReminderTitle} onChange={(e) => setNewReminderTitle(e.target.value)} placeholder="Add follow-up note (demo)..." style={{ padding: '7px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, flex: '1 1 200px' }} />
            <button type="button" onClick={() => { if (newReminderTitle.trim()) { setReminders((p) => [...p, { id: `rm-${p.length + 1}`, date: '15 Jan 2027', title: newReminderTitle.trim(), status: 'Reminder Set' }]); setNewReminderTitle(''); } }} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>Add Follow-Up</button>
          </div>
        </section>
      );
    }

    // T5: Rural Reach (Tamil/Hindi/English + Audio-Only Mode + Large Buttons)
    return (
      <section style={{ ...cardStyle, padding: 20, borderLeft: `6px solid ${cfg.theme.accent}`, background: '#FFFFFF' }}>
        <div style={{ fontSize: '0.76rem', fontWeight: 800, color: cfg.theme.primary }}>RURAL REACH · TAMIL / HINDI / ENGLISH + AUDIO-ONLY MODE</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 10, alignItems: 'center' }}>
          {(['en', 'ta', 'hi'] as RuralLang[]).map((l) => (
            <button key={l} type="button" onClick={() => setRuralLang(l)} style={{ padding: btnPad, borderRadius: 10, border: '2px solid #0F172A', background: ruralLang === l ? '#F59E0B' : '#FFFFFF', color: '#0F172A', fontWeight: 800, fontSize: '0.95rem', cursor: 'pointer' }}>
              {l === 'en' ? 'English' : l === 'ta' ? 'தமிழ்' : 'हिन्दी'}
            </button>
          ))}
          <button type="button" onClick={() => { const next = !audioOnlyMode; setAudioOnlyMode(next); setConsultMode(next ? 'Audio' : 'Video'); }} style={{ padding: btnPad, borderRadius: 10, border: 'none', background: audioOnlyMode ? '#0F766E' : '#334155', color: '#FFFFFF', fontWeight: 800, fontSize: '0.92rem', cursor: 'pointer' }}>
            {audioOnlyMode ? '✓ Audio-Only Low-Data Mode ON' : 'Switch to Audio-Only Mode'}
          </button>
        </div>
      </section>
    );
  };

  const renderHome = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
      {/* Emergency Warning Strip */}
      <div style={{ background: '#991B1B', color: '#FFFFFF', padding: '12px 16px', borderRadius: 10, fontSize: '0.84rem', fontWeight: 700, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <span>{isRural ? rt.emergencyBanner : 'Emergency Warning: Telemedicine is NOT for emergencies. Seek 108 / 112 ER care immediately for chest pain, stroke signs, or severe bleeding.'}</span>
        <button type="button" onClick={() => navigate('help-privacy-emergency')} style={{ background: '#FFFFFF', color: '#991B1B', border: 'none', borderRadius: 6, padding: '5px 10px', fontWeight: 800, fontSize: '0.78rem', cursor: 'pointer' }}>Emergency Info</button>
      </div>

      {/* Hero */}
      <section className="tm-hero" style={{ background: cfg.theme.heroBg, color: cfg.theme.heroText, borderRadius: cfg.theme.radius, padding: 28, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 24, alignItems: 'center' }}>
        <div>
          <span style={{ display: 'inline-block', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.05em', opacity: 0.9, marginBottom: 10 }}>{cfg.tagline.toUpperCase()}</span>
          <h1 style={{ fontFamily: cfg.theme.headingFont, fontSize: 'clamp(1.7rem, 3vw, 2.35rem)', lineHeight: 1.15, margin: '0 0 12px', color: cfg.theme.heroText }}>
            {isRural ? rt.heroTitle : cfg.heroTitle}
          </h1>
          <p style={{ opacity: 0.92, fontSize: '0.94rem', lineHeight: 1.6, margin: '0 0 18px' }}>
            {isRural ? rt.heroSub : cfg.heroSub}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button type="button" onClick={() => navigate('booking-consent')} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 9, padding: btnPad, fontWeight: 800, cursor: 'pointer' }}>
              {isRural ? rt.bookCta : 'Book & Give Consent (Demo)'}
            </button>
            <button type="button" onClick={() => navigate('find-doctor')} style={{ background: '#FFFFFF', color: '#0F172A', border: 'none', borderRadius: 9, padding: btnPad, fontWeight: 800, cursor: 'pointer' }}>
              Find a Doctor
            </button>
          </div>
        </div>
        <div style={{ borderRadius: cfg.theme.radius, overflow: 'hidden' }}>
          {renderSlotMedia(imgs.clinic || imgs.villageHealth || imgs.heroVideoCall, `${cfg.brandName} Care Center`, 240)}
        </div>
      </section>

      {renderSpecialFeature()}

      {/* Specialities */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont, fontSize: '1.4rem' }}>Tele-Specialities (Sample)</h2>
          <button type="button" onClick={() => navigate('specialities')} style={{ background: 'none', border: 'none', color: cfg.theme.primary, fontWeight: 700, cursor: 'pointer' }}>All Specialities →</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
          {cfg.specialities.map((sp) => (
            <div key={sp.id} style={{ ...cardStyle, overflow: 'hidden' }}>
              {renderSlotMedia(imgs[sp.imgKey], sp.name, 140)}
              <div style={{ padding: 14 }}>
                <h3 style={{ margin: '0 0 4px', fontSize: '1rem', fontWeight: 800 }}>{sp.name}</h3>
                <p style={{ margin: '0 0 10px', fontSize: '0.8rem', color: cfg.theme.muted }}>{sp.desc}</p>
                <button type="button" onClick={() => { setSpecFilter(sp.name); navigate('find-doctor'); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 7, padding: '7px 12px', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}>View Doctors</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Online Doctors */}
      <section>
        <h2 style={{ margin: '0 0 12px', fontFamily: cfg.theme.headingFont, fontSize: '1.4rem' }}>Online Physicians (Sample Profiles)</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          {cfg.doctors.map((d) => (
            <div key={d.id} style={{ ...cardStyle, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              {renderSlotMedia(imgs[d.photoKey], d.name, 130)}
              <div style={{ padding: 14, flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#059669' }}>{d.availability} · ₹{d.feeInr} (Sample Fee)</div>
                <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 800 }}>{d.name}</h3>
                <div style={{ fontSize: '0.78rem', color: cfg.theme.muted }}>{d.speciality} · {d.languages.join(', ')}</div>
                <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 8 }}>
                  <button type="button" onClick={() => navigate('doctor-profile', d.id)} style={{ flex: 1, background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, borderRadius: 7, padding: '7px', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>Profile</button>
                  <button type="button" onClick={() => navigate('booking-consent', d.id)} style={{ flex: 1, background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 7, padding: '7px', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>Book</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section style={{ ...cardStyle, padding: 20 }}>
        <h2 style={{ margin: '0 0 12px', fontFamily: cfg.theme.headingFont, fontSize: '1.3rem' }}>Safety, Privacy & Consultation FAQs</h2>
        {[
          { q: 'Does this portal perform AI diagnosis or automatic prescriptions?', a: 'Never. No AI diagnosis or automatic prescribing occurs; sample prescriptions represent clinician-guided workflow demos only.' },
          { q: 'Is patient consent required before joining Waiting/Consultation Room?', a: 'Yes — users must check the simulated Patient Consent box before proceeding to the demo Waiting Room.' },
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
      case 'specialities':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>Telemedicine Specialities</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
              {cfg.specialities.map((sp) => (
                <div key={sp.id} style={{ ...cardStyle, overflow: 'hidden', padding: 16 }}>
                  {renderSlotMedia(imgs[sp.imgKey], sp.name, 145)}
                  <h2 style={{ margin: '10px 0 6px', fontSize: '1.08rem' }}>{sp.name}</h2>
                  <p style={{ fontSize: '0.82rem', color: cfg.theme.muted }}>{sp.desc}</p>
                  <button type="button" onClick={() => { setSpecFilter(sp.name); navigate('find-doctor'); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>Find Specialists</button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'find-doctor':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>Find Online Doctor (Sample Directory)</h1>
            <div style={{ ...cardStyle, padding: 14, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <select value={specFilter} onChange={(e) => setSpecFilter(e.target.value)} style={{ padding: '7px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                <option value="All">All Specialities</option>
                {cfg.specialities.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
              </select>
              <select value={langFilter} onChange={(e) => setLangFilter(e.target.value)} style={{ padding: '7px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                <option value="All">All Languages</option>
                <option value="English">English</option>
                <option value="Tamil">Tamil</option>
                <option value="Hindi">Hindi</option>
              </select>
              <select value={availFilter} onChange={(e) => setAvailFilter(e.target.value)} style={{ padding: '7px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                <option value="All">Any Availability</option>
                <option value="Online Now">Online Now</option>
                <option value="Today">Today</option>
                <option value="Tomorrow">Tomorrow</option>
              </select>
              <label style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                Max Fee: ₹{maxFee}
                <input type="range" min={400} max={800} step={50} value={maxFee} onChange={(e) => setMaxFee(Number(e.target.value))} style={{ marginLeft: 8 }} />
              </label>
            </div>
            {filteredDoctors.length === 0 ? (
              <div style={{ ...cardStyle, padding: 24, textAlign: 'center' }}>
                <p style={{ margin: '0 0 10px', fontWeight: 700 }}>No online doctors match those filters.</p>
                <button type="button" onClick={() => { setSpecFilter('All'); setLangFilter('All'); setAvailFilter('All'); setMaxFee(800); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>Reset Filters</button>
              </div>
            ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 16 }}>
              {filteredDoctors.map((d) => (
                <div key={d.id} style={{ ...cardStyle, padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#059669' }}>{d.availability} · ₹{d.feeInr} (Sample)</div>
                  <h2 style={{ margin: 0, fontSize: '1.04rem' }}>{d.name}</h2>
                  <div style={{ fontSize: '0.8rem', color: cfg.theme.muted }}>{d.speciality} · {d.languages.join(', ')}</div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button type="button" onClick={() => navigate('doctor-profile', d.id)} style={{ flex: 1, background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, borderRadius: 7, padding: '8px', fontWeight: 700, cursor: 'pointer' }}>Profile</button>
                    <button type="button" onClick={() => navigate('booking-consent', d.id)} style={{ flex: 1, background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 7, padding: '8px', fontWeight: 700, cursor: 'pointer' }}>Book Slot</button>
                  </div>
                </div>
              ))}
            </div>
            )}
          </div>
        );

      case 'doctor-profile':
        return (
          <div style={{ ...cardStyle, padding: 24, maxWidth: 820, margin: '0 auto' }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 4px' }}>{activeDoc.name}</h1>
            <div style={{ fontWeight: 700, color: cfg.theme.primary, marginBottom: 8 }}>{activeDoc.speciality} · {activeDoc.qualifications} · ₹{activeDoc.feeInr} (Sample)</div>
            <p style={{ color: cfg.theme.muted }}>{activeDoc.bio}</p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {activeDoc.slots.map((sl) => (
                <button key={sl} type="button" onClick={() => { setSelectedSlot(sl); navigate('booking-consent', activeDoc.id); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '9px 14px', fontWeight: 700, cursor: 'pointer' }}>Book {sl}</button>
              ))}
            </div>
          </div>
        );

      case 'booking-consent':
        return (
          <div style={{ ...cardStyle, padding: 24, maxWidth: 820, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>Booking, Symptoms & Patient Consent (Demo)</h1>
            <div style={{ fontSize: '0.84rem', color: cfg.theme.muted }}>
              Consultant: <strong>{activeDoc.name}</strong> · Slot: <strong>{selectedSlot}</strong> · Sample Fee: <strong>₹{activeDoc.feeInr}</strong>
            </div>
            <textarea rows={3} maxLength={400} aria-label="Symptom Note" value={symptomsNote} onChange={(e) => setSymptomsNote(e.target.value)} placeholder="Optional symptom note (demo — do not enter real personal health details)..." style={{ padding: 10, borderRadius: 8, border: `1px solid ${cfg.theme.border}` }} />
            <input type="text" maxLength={200} aria-label="Medical History Note" value={medicalHistory} onChange={(e) => setMedicalHistory(e.target.value)} style={{ padding: 9, borderRadius: 8, border: `1px solid ${cfg.theme.border}` }} />
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              <label style={{ background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, borderRadius: 8, padding: '7px 12px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}>
                Upload Report (Demo)
                <input type="file" style={{ display: 'none' }} onChange={(e) => { if (e.target.files?.[0]) setUploadedReport(e.target.files[0].name); }} />
              </label>
              <button type="button" onClick={() => setUploadedReport('Sample_Lab_Report.pdf')} style={{ background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, borderRadius: 8, padding: '7px 12px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}>Attach Sample Report</button>
              {uploadedReport && <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#059669' }}>Attached: {uploadedReport}</span>}
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.84rem', fontWeight: 700, background: '#FEF3C7', padding: 10, borderRadius: 8 }}>
              <input type="checkbox" checked={consentAccepted} onChange={(e) => { setConsentAccepted(e.target.checked); setBookingError(null); }} />
              <span>{rt.consentNote}</span>
            </label>
            {bookingError && <div role="alert" style={{ color: '#DC2626', fontSize: '0.82rem', fontWeight: 700 }}>{bookingError}</div>}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => {
                  if (!consentAccepted) {
                    setBookingError('Patient Consent checkbox must be checked before continuing to the Waiting Room.');
                    return;
                  }
                  setPaidDemo(true);
                  navigate('waiting-room');
                }}
                style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: btnPad, fontWeight: 800, cursor: 'pointer' }}
              >
                {paidDemo ? 'Payment Simulated · Enter Waiting Room →' : `Simulate ₹${activeDoc.feeInr} Payment & Enter Waiting Room →`}
              </button>
            </div>
          </div>
        );

      case 'waiting-room':
        return (
          <div style={{ ...cardStyle, padding: 24, maxWidth: 760, margin: '0 auto' }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 8px' }}>Virtual Waiting Room (Demo)</h1>
            <p style={{ fontSize: '0.85rem', color: cfg.theme.muted }}>Queue Ticket: <strong>#Q-10{queueNum}</strong> · Network Check: Good · Audio-Only Option Ready</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button type="button" onClick={() => setQueueNum((q) => (q > 1 ? q - 1 : 3))} style={{ background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, borderRadius: 8, padding: btnPad, fontWeight: 700, cursor: 'pointer' }}>Simulate Next Queue Step</button>
              <button type="button" onClick={() => navigate('consultation-room')} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: btnPad, fontWeight: 800, cursor: 'pointer' }}>Join Consultation Room →</button>
            </div>
          </div>
        );

      case 'consultation-room':
        return (
          <div style={{ ...cardStyle, padding: 24, maxWidth: 880, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>Consultation Room — {consultMode} Mode (Simulated Demo)</h1>
              <div style={{ display: 'flex', gap: 6 }}>
                {(['Video', 'Audio', 'Chat'] as const).map((m) => (
                  <button key={m} type="button" onClick={() => setConsultMode(m)} style={{ padding: '7px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: consultMode === m ? cfg.theme.primary : cfg.theme.bg, color: consultMode === m ? '#FFFFFF' : cfg.theme.text, fontWeight: 700, cursor: 'pointer' }}>{m}</button>
                ))}
              </div>
            </div>
            <div style={{ background: '#0F172A', color: '#FFFFFF', borderRadius: 12, padding: 24, minHeight: 160, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: 6 }}>
                {consultMode === 'Video' ? 'Simulated HD Video Call Surface (No real webcam accessed)' : consultMode === 'Audio' ? 'Simulated Low-Bandwidth Audio Call Active (No microphone accessed)' : 'Simulated Live Clinician Chat Session'}
              </div>
              <div style={{ fontSize: '0.82rem', color: '#94A3B8' }}>Connected with {activeDoc.name} ({activeDoc.speciality} — Sample Demo)</div>
            </div>
            <div style={{ background: cfg.theme.bg, borderRadius: 10, padding: 12, maxHeight: 160, overflowY: 'auto' }}>
              {chatLog.map((c, i) => (
                <div key={i} style={{ marginBottom: 6, fontSize: '0.82rem' }}><strong>{c.who}:</strong> {c.text}</div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Type demo message..." style={{ flex: 1, padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }} />
              <button type="button" onClick={() => { if (chatInput.trim()) { setChatLog((p) => [...p, { who: 'Visitor (Demo)', text: chatInput.trim() }]); setChatInput(''); } }} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>Send</button>
              <button type="button" onClick={() => navigate('prescription')} style={{ background: '#059669', color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>View Sample Rx →</button>
            </div>
          </div>
        );

      case 'prescription':
        return (
          <div style={{ ...cardStyle, padding: 24, maxWidth: 820, margin: '0 auto' }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#B45309' }}>SAMPLE DIGITAL PRESCRIPTION · ZERO AI OR AUTO-PRESCRIBING</span>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '6px 0 8px' }}>Digital Consultation Summary ({familyProfile})</h1>
            <p style={{ fontSize: '0.84rem', color: cfg.theme.muted }}>Physican: {activeDoc.name} · Note: {clinicianNote}</p>
            <button type="button" onClick={downloadSampleRx} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: btnPad, fontWeight: 700, cursor: 'pointer' }}>Download Sample Rx (.txt Demo)</button>
            {rxDownloadToast && <div style={{ marginTop: 10, color: '#059669', fontWeight: 700, fontSize: '0.82rem' }}>{rxDownloadToast}</div>}
          </div>
        );

      case 'patient-dashboard':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>Patient Dashboard ({familyProfile} — Sample)</h1>
            {renderSpecialFeature()}
            <div style={{ ...cardStyle, padding: 18 }}>
              <h2 style={{ margin: '0 0 8px', fontSize: '1.05rem' }}>Sample Consultation History & Follow-Up</h2>
              <div style={{ fontSize: '0.84rem', color: cfg.theme.muted, marginBottom: 10 }}>Last Visit: {activeDoc.name} ({activeDoc.speciality}) · {selectedSlot}</div>
              <button type="button" onClick={() => navigate('booking-consent')} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>Book Follow-Up Visit</button>
            </div>
          </div>
        );

      case 'doctor-dashboard':
        return (
          <div style={{ ...cardStyle, padding: 24, maxWidth: 860, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.primary }}>CLINICIAN WORKSPACE · DEMO QUEUE</span>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>Doctor Dashboard — {activeDoc.name}</h1>
            <div style={{ fontSize: '0.84rem', color: cfg.theme.muted }}>Active Demo Queue: 1 Sample Patient waiting (#Q-10{queueNum})</div>
            <textarea rows={3} value={clinicianNote} onChange={(e) => setClinicianNote(e.target.value)} style={{ padding: 10, borderRadius: 8, border: `1px solid ${cfg.theme.border}` }} />
            <button type="button" onClick={() => navigate('prescription')} style={{ alignSelf: 'flex-start', background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '9px 16px', fontWeight: 700, cursor: 'pointer' }}>Update Sample Consultation Summary</button>
          </div>
        );

      case 'health-records':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>Health Records ({familyProfile} — Sample Data)</h1>
            <div style={{ ...cardStyle, padding: 18 }}>
              <div>Uploaded Demo Report: <strong>{uploadedReport || 'Sample_Routine_Blood_Panel.pdf'}</strong></div>
              <div style={{ marginTop: 8, fontSize: '0.82rem', color: cfg.theme.muted }}>Stored strictly in local browser demo state — never uploaded externally.</div>
            </div>
            {renderSpecialFeature()}
          </div>
        );

      case 'help-privacy-emergency':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ background: '#991B1B', color: '#FFFFFF', borderRadius: 12, padding: 20 }}>
              <h1 style={{ margin: '0 0 6px', color: '#FFFFFF' }}>Medical Emergency Warning</h1>
              <p style={{ margin: 0, fontSize: '0.9rem' }}>If you experience sudden chest pain, severe breathlessness, stroke symptoms, or heavy bleeding, stop using teleconsultation and dial emergency services (108 / 112) or visit the nearest hospital ER immediately.</p>
            </div>
            <div style={{ ...cardStyle, padding: 20 }}>
              <h2 style={{ margin: '0 0 6px', fontSize: '1.15rem' }}>Privacy & Demo Data Policy</h2>
              <p style={{ margin: 0, fontSize: '0.84rem', color: cfg.theme.muted }}>
                All physicians, INR fees, queues, prescriptions, and records shown in {cfg.brandName} are Sample Data. No real patient health data or payment details are collected or transmitted.
              </p>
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
      ctaLabel={isRural ? 'Audio Call' : 'Start Visit'}
      activeNavId={page}
      onNavigate={(id) => navigate(NAV_MAP[id] || (id as TelemedPageId) || 'home')}
    >
      <style>{`.tm-hero h1 { color: ${cfg.theme.heroText} !important; }`}</style>
      <div style={{ fontFamily: cfg.theme.bodyFont, background: cfg.theme.bg, color: cfg.theme.text, minHeight: '100vh' }}>
        {/* Top Utility Bar */}
        <div style={{ background: cfg.theme.primary, color: '#FFFFFF', padding: '8px 20px', fontSize: '0.78rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <span><strong>TeleHelp: {cfg.helpline}</strong> · Sample Profiles & No AI Diagnosis</span>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" onClick={() => navigate('health-records')} style={{ background: 'rgba(255,255,255,0.18)', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '4px 10px', fontSize: '0.74rem', fontWeight: 700, cursor: 'pointer' }}>Health Records</button>
            <button type="button" onClick={() => navigate('doctor-dashboard')} style={{ background: 'rgba(255,255,255,0.18)', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '4px 10px', fontSize: '0.74rem', fontWeight: 700, cursor: 'pointer' }}>Doctor Dashboard</button>
          </div>
        </div>

        {/* Breadcrumbs */}
        {page !== 'home' && (
          <div style={{ background: cfg.theme.surface, borderBottom: `1px solid ${cfg.theme.border}`, padding: '8px 24px', fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <button type="button" onClick={() => navigate('home')} style={{ background: 'none', border: 'none', color: cfg.theme.primary, fontWeight: 700, cursor: 'pointer', padding: 0 }}>{cfg.brandName}</button>
              <span style={{ margin: '0 8px' }}>/</span>
              <strong>{page}</strong>
            </div>
            <span style={{ fontSize: '0.74rem', color: cfg.theme.muted }}>Simulated Telehealth Demo · Not For Emergencies</span>
          </div>
        )}

        <main style={{ maxWidth: 1180, margin: '0 auto', padding: '24px 20px' }}>{renderPage()}</main>

        {/* 12-Page Footer */}
        <footer style={{ background: '#0F172A', color: '#CBD5E1', padding: '28px 20px', marginTop: 28 }}>
          <div style={{ maxWidth: 1180, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: 18 }}>
            <div>
              <div style={{ fontWeight: 800, color: '#FFFFFF', marginBottom: 6 }}>{cfg.brandName}</div>
              <div style={{ fontSize: '0.76rem', color: '#94A3B8' }}>{cfg.tagline}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {(['home', 'specialities', 'find-doctor', 'doctor-profile', 'booking-consent', 'waiting-room'] as TelemedPageId[]).map((pid) => (
                <button key={`tf1-${pid}`} type="button" onClick={() => navigate(pid)} style={{ background: 'none', border: 'none', color: '#CBD5E1', textAlign: 'left', padding: 0, fontSize: '0.79rem', cursor: 'pointer' }}>{pid}</button>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {(['consultation-room', 'prescription', 'patient-dashboard', 'doctor-dashboard', 'health-records', 'help-privacy-emergency'] as TelemedPageId[]).map((pid) => (
                <button key={`tf2-${pid}`} type="button" onClick={() => navigate(pid)} style={{ background: 'none', border: 'none', color: '#CBD5E1', textAlign: 'left', padding: 0, fontSize: '0.79rem', cursor: 'pointer' }}>{pid}</button>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </NavigationShell>
  );
};
