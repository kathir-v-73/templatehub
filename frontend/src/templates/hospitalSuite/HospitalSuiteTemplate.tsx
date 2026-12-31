import React, { useMemo, useState } from 'react';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { clampText, isValidPhone, usePersistedTemplatePage } from '../shared/templateUtils';
import {
  AvailabilityFilter,
  HOSPITAL_SUITE_CONFIGS,
  HospitalSuiteConfig,
  SuiteDoctor,
  SuitePageId,
  VisitType,
} from './hospitalSuiteData';

interface HospitalSuiteTemplateProps {
  doc: TemplateDocument;
  suiteId: 'hospital-editorial' | 'hospital-visual' | 'hospital-app-style';
}

const NAV_MAP: Record<string, SuitePageId> = {
  home: 'home',
  about: 'about',
  specialties: 'specialties',
  doctors: 'doctors',
  appointments: 'appointments',
  'video-consult': 'video-consult',
  packages: 'packages',
  portal: 'portal',
  international: 'international',
  emergency: 'emergency',
  features: 'specialties',
  interactive: 'appointments',
  reviews: 'doctors',
  faq: 'emergency',
};

const SUITE_PAGES: readonly SuitePageId[] = [
  'home', 'about', 'specialties', 'specialty-detail', 'doctors', 'doctor-profile',
  'appointments', 'video-consult', 'packages', 'portal', 'international', 'emergency',
];

export const HospitalSuiteTemplate: React.FC<HospitalSuiteTemplateProps> = ({ doc, suiteId }) => {
  const cfg: HospitalSuiteConfig = HOSPITAL_SUITE_CONFIGS[suiteId];
  const [page, setPage] = usePersistedTemplatePage<SuitePageId>(doc.id, 'home', SUITE_PAGES);
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined);
  const [selectedSlot, setSelectedSlot] = useState<string | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');

  // T3 Manipal-inspired filters
  const [availFilter, setAvailFilter] = useState<'All' | AvailabilityFilter>('All');
  const [visitFilter, setVisitFilter] = useState<'All' | VisitType>('All');

  // T4 Max-inspired WhatsApp + Live Video Queue
  const [waModalOpen, setWaModalOpen] = useState(false);
  const [waPhone, setWaPhone] = useState('');
  const [waSent, setWaSent] = useState(false);
  const [waError, setWaError] = useState<string | null>(null);
  const [queueJoined, setQueueJoined] = useState(false);

  // T5 Narayana-inspired Overseas Medical Report Upload
  const [uploadedReports, setUploadedReports] = useState<{ name: string; status: string }[]>([
    { name: 'Sample_Coronary_Angiogram_Summary.pdf', status: 'Reviewed · Cardiology Board Ready (Sample)' },
  ]);

  // Shared Demo States
  const [bookingMsg, setBookingMsg] = useState<string | null>(null);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [ambulanceSent, setAmbulanceSent] = useState(false);
  const [paidBills, setPaidBills] = useState<string[]>([]);

  const renderMedia = (url: string | null | undefined, alt: string, style: React.CSSProperties) => {
    if (url) {
      return <img src={url} alt={alt} loading="lazy" decoding="async" style={style} />;
    }
    return (
      <div
        style={{
          ...style,
          background: cfg.theme.bg,
          border: `1px solid ${cfg.theme.border}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: 12,
          color: cfg.theme.muted,
          fontSize: '0.76rem',
          fontWeight: 600,
        }}
      >
        {alt} (Unique photo listed in missing inventory)
      </div>
    );
  };

  const navigate = (next: SuitePageId, id?: string, slot?: string) => {
    setPage(next);
    if (id !== undefined) setSelectedId(id);
    if (slot !== undefined) setSelectedSlot(slot);
    setBookingMsg(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { id: 'home', label: 'Home', href: '#home', icon: 'home' },
    { id: 'about', label: 'About', href: '#about', icon: 'book' },
    { id: 'specialties', label: 'Specialties', href: '#specialties', icon: 'layers' },
    { id: 'doctors', label: 'Find a Doctor', href: '#doctors', icon: 'stethoscope' },
    { id: 'appointments', label: 'Appointments', href: '#appointments', icon: 'calendar' },
    { id: 'video-consult', label: 'Video Consult', href: '#video-consult', icon: 'video' },
    { id: 'packages', label: 'Health Packages', href: '#packages', icon: 'heart' },
    { id: 'portal', label: 'Patient Portal', href: '#portal', icon: 'shield' },
    { id: 'international', label: 'International', href: '#international', icon: 'globe' },
    { id: 'emergency', label: 'Emergency', href: '#emergency', icon: 'phone' },
  ];

  const filteredDoctors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return cfg.doctors.filter((d) => {
      if (availFilter !== 'All' && d.availability !== availFilter) return false;
      if (visitFilter !== 'All' && !d.visitTypes.includes(visitFilter)) return false;
      if (q && !d.name.toLowerCase().includes(q) && !d.specialty.toLowerCase().includes(q) && !d.campus.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [cfg.doctors, availFilter, visitFilter, searchQuery]);

  const activeSpec = cfg.specialties.find((s) => s.id === selectedId) || cfg.specialties[0];
  const activeDoc: SuiteDoctor = cfg.doctors.find((d) => d.id === selectedId) || cfg.doctors[0];

  const cardStyle: React.CSSProperties = {
    background: cfg.theme.surface,
    border: `1px solid ${cfg.theme.border}`,
    borderRadius: cfg.theme.radius,
  };

  const renderSpecialFeatureBanner = () => {
    if (cfg.specialFeature === 'manipal-slots') {
      return (
        <div style={{ ...cardStyle, padding: 18, borderLeft: `4px solid ${cfg.theme.primary}` }}>
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: cfg.theme.primary, marginBottom: 6 }}>
            LIVE SLOT & VISIT MODE FILTER (MANIPAL-INSPIRED DEMO)
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
            <select
              value={availFilter}
              onChange={(e) => setAvailFilter(e.target.value as 'All' | AvailabilityFilter)}
              style={{ padding: '8px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, fontSize: '0.84rem' }}
            >
              <option value="All">Availability: All</option>
              <option value="Available Today">Available Today</option>
              <option value="Next 3 Days">Next 3 Days</option>
              <option value="24x7 On-Call">24x7 On-Call</option>
            </select>
            <select
              value={visitFilter}
              onChange={(e) => setVisitFilter(e.target.value as 'All' | VisitType)}
              style={{ padding: '8px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, fontSize: '0.84rem' }}
            >
              <option value="All">Visit Type: All</option>
              <option value="In-Person OPD">In-Person OPD</option>
              <option value="Video Consult">Video Consult</option>
              <option value="Home Visit">Home Visit</option>
            </select>
            <span style={{ fontSize: '0.8rem', color: cfg.theme.muted }}>
              Showing <strong>{filteredDoctors.length}</strong> consultants — click any slot chip below to book.
            </span>
          </div>
        </div>
      );
    }

    if (cfg.specialFeature === 'max-whatsapp-queue') {
      return (
        <div style={{ ...cardStyle, padding: 18, background: '#ECFEFF', border: '1px solid #A5F3FC', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#0E7490' }}>MAX-INSPIRED INSTANT ACCESS (DEMO)</div>
            <div style={{ fontWeight: 800, fontSize: '1.02rem', color: '#0F172A' }}>
              Talk to a Doctor Now (Live Queue: 2 patients · ~4 min wait) or Book via WhatsApp
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => {
                setQueueJoined(true);
                navigate('video-consult');
              }}
              style={{ background: cfg.theme.accent, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '9px 15px', fontWeight: 700, cursor: 'pointer', fontSize: '0.84rem' }}
            >
              Talk to a Doctor Now
            </button>
            <button
              type="button"
              onClick={() => setWaModalOpen(true)}
              style={{ background: '#16A34A', color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '9px 15px', fontWeight: 700, cursor: 'pointer', fontSize: '0.84rem' }}
            >
              WhatsApp Booking (Demo)
            </button>
          </div>
        </div>
      );
    }

    return (
      <div style={{ ...cardStyle, padding: 18, background: '#F0FDF4', border: '1px solid #86EFAC', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#047857' }}>NARAYANA-INSPIRED OVERSEAS REPORT UPLOAD (DEMO)</div>
          <div style={{ fontWeight: 800, fontSize: '1.02rem', color: '#0F172A' }}>
            International Second Opinion: Upload Sample Medical Reports for a 24-hr Treatment Plan
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate('international')}
          style={{ background: '#0284C7', color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '9px 16px', fontWeight: 700, cursor: 'pointer', fontSize: '0.84rem' }}
        >
          Upload Overseas Report →
        </button>
      </div>
    );
  };

  const renderHome = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      {/* 1. Hero */}
      <section
        className="hs-hero"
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
            {cfg.tagline.toUpperCase()} · SAMPLE DATA
          </span>
          <h1 style={{ fontFamily: cfg.theme.headingFont, fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: 1.15, margin: '0 0 12px', color: cfg.theme.heroText }}>
            {cfg.heroTitle}
          </h1>
          <p style={{ opacity: 0.9, fontSize: '0.94rem', lineHeight: 1.6, margin: '0 0 20px' }}>{cfg.heroSub}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button
              type="button"
              onClick={() => navigate('appointments')}
              style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '11px 18px', fontWeight: 700, cursor: 'pointer' }}
            >
              Book Appointment
            </button>
            <button
              type="button"
              onClick={() => navigate('doctors')}
              style={{ background: '#FFFFFF', color: '#0F172A', border: 'none', borderRadius: 8, padding: '11px 18px', fontWeight: 700, cursor: 'pointer' }}
            >
              Find a Doctor
            </button>
            <button
              type="button"
              onClick={() => navigate('emergency')}
              style={{ background: '#DC2626', color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '11px 16px', fontWeight: 700, cursor: 'pointer' }}
            >
              Emergency {cfg.emergencyNumber}
            </button>
          </div>
        </div>
        {renderMedia(cfg.images.heroBuilding, cfg.brandName, { width: '100%', height: 260, objectFit: 'cover', borderRadius: cfg.theme.radius })}
      </section>

      {/* Special Feature Banner */}
      {renderSpecialFeatureBanner()}

      {/* 2. Quick Actions */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
        {[
          { label: 'Book Appointment', sub: 'OPD & Specialist Slots', target: 'appointments' as SuitePageId },
          { label: 'Find a Doctor', sub: 'Filter consultants & slots', target: 'doctors' as SuitePageId },
          { label: 'Health Packages', sub: 'Sample INR preventive checks', target: 'packages' as SuitePageId },
          { label: 'Emergency 1066', sub: '24×7 Ambulance & Trauma', target: 'emergency' as SuitePageId },
        ].map((qa) => (
          <button
            key={qa.label}
            type="button"
            onClick={() => navigate(qa.target)}
            style={{ ...cardStyle, padding: 16, textAlign: 'left', cursor: 'pointer' }}
          >
            <div style={{ fontWeight: 800, fontSize: '0.96rem', color: cfg.theme.primary }}>{qa.label}</div>
            <div style={{ fontSize: '0.8rem', color: cfg.theme.muted, marginTop: 4 }}>{qa.sub}</div>
          </button>
        ))}
      </section>

      {/* 3. Key Numbers */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 14 }}>
        {cfg.keyNumbers.map((k) => (
          <div key={k.label} style={{ ...cardStyle, padding: 18 }}>
            <div style={{ fontSize: '1.65rem', fontWeight: 800, color: cfg.theme.primary }}>{k.value}</div>
            <div style={{ fontSize: '0.8rem', color: cfg.theme.muted }}>{k.label}</div>
          </div>
        ))}
      </section>

      {/* 4. 8 Specialties */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont, fontSize: '1.45rem' }}>Clinical Specialties</h2>
          <button type="button" onClick={() => navigate('specialties')} style={{ background: 'none', border: 'none', color: cfg.theme.primary, fontWeight: 700, cursor: 'pointer' }}>
            View All 8 →
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
          {cfg.specialties.map((sp) => (
            <div key={sp.id} style={{ ...cardStyle, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              {renderMedia(sp.image, sp.name, { width: '100%', height: 140, objectFit: 'cover' })}
              <div style={{ padding: 14, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 8 }}>
                <div>
                  <h3 style={{ margin: '0 0 4px', fontSize: '0.98rem', fontWeight: 800 }}>{sp.name}</h3>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: cfg.theme.muted }}>{sp.tagline}</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('specialty-detail', sp.id)}
                  style={{ alignSelf: 'flex-start', background: 'none', border: 'none', padding: 0, color: cfg.theme.primary, fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}
                >
                  View Department →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Health Packages */}
      <section>
        <h2 style={{ margin: '0 0 14px', fontFamily: cfg.theme.headingFont, fontSize: '1.45rem' }}>Preventive Health Packages (Sample INR)</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
          {cfg.packages.map((pkg) => (
            <div key={pkg.id} style={{ ...cardStyle, padding: 18, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.primary }}>{pkg.testsCount} TESTS · SAMPLE</div>
                <h3 style={{ margin: '4px 0', fontSize: '1.04rem', fontWeight: 800 }}>{pkg.name}</h3>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: cfg.theme.primary, marginBottom: 8 }}>{pkg.priceInr}</div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.8rem', color: cfg.theme.muted, lineHeight: 1.65 }}>
                  {pkg.inclusions.map((inc) => <li key={inc}>{inc}</li>)}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => navigate('packages')}
                style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '9px 12px', fontWeight: 700, cursor: 'pointer' }}
              >
                Book Checkup (Demo)
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Featured Doctors (with clickable slots!) */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont, fontSize: '1.45rem' }}>Featured Consultants (Sample)</h2>
          <button type="button" onClick={() => navigate('doctors')} style={{ background: 'none', border: 'none', color: cfg.theme.primary, fontWeight: 700, cursor: 'pointer' }}>
            All Doctors →
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: 16 }}>
          {filteredDoctors.map((d) => (
            <div key={d.id} style={{ ...cardStyle, padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                {renderMedia(d.photo, d.name, { width: 66, height: 66, borderRadius: 12, objectFit: 'cover', flexShrink: 0 })}
                <div>
                  <h3 style={{ margin: 0, fontSize: '0.96rem', fontWeight: 800 }}>{d.name}</h3>
                  <div style={{ fontSize: '0.78rem', color: cfg.theme.primary, fontWeight: 700 }}>{d.specialty}</div>
                  <div style={{ fontSize: '0.72rem', color: cfg.theme.muted }}>{d.availability} · {d.visitTypes.join(' / ')}</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {d.slots.map((sl) => (
                  <button
                    key={sl}
                    type="button"
                    onClick={() => navigate('appointments', d.id, sl)}
                    style={{ background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, borderRadius: 6, padding: '4px 8px', fontSize: '0.74rem', fontWeight: 700, cursor: 'pointer', color: cfg.theme.text }}
                  >
                    {sl}
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
                <button
                  type="button"
                  onClick={() => navigate('doctor-profile', d.id)}
                  style={{ flex: 1, background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, borderRadius: 7, padding: '7px 10px', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}
                >
                  Profile
                </button>
                <button
                  type="button"
                  onClick={() => navigate('appointments', d.id)}
                  style={{ flex: 1, background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 7, padding: '7px 10px', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}
                >
                  Book Slot
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Patient Stories */}
      <section>
        <h2 style={{ margin: '0 0 14px', fontFamily: cfg.theme.headingFont, fontSize: '1.45rem' }}>Patient Stories (Sample)</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
          {cfg.stories.map((st) => (
            <div key={st.patient} style={{ ...cardStyle, overflow: 'hidden', display: 'grid', gridTemplateColumns: '120px 1fr' }}>
              {renderMedia(st.photo, st.patient, { width: '100%', height: '100%', minHeight: 140, objectFit: 'cover' })}
              <div style={{ padding: 14 }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.primary }}>{st.dept}</div>
                <p style={{ fontSize: '0.84rem', color: cfg.theme.text, lineHeight: 1.5, margin: '6px 0' }}>“{st.quote}”</p>
                <div style={{ fontSize: '0.76rem', fontWeight: 700, color: cfg.theme.muted }}>{st.patient}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. FAQs */}
      <section style={{ ...cardStyle, padding: 20 }}>
        <h2 style={{ margin: '0 0 12px', fontFamily: cfg.theme.headingFont, fontSize: '1.3rem' }}>Frequently Asked Questions</h2>
        {[
          { q: 'Are doctors, prices, and accreditations real?', a: 'No — all profiles, INR prices, reviews, and accreditations are Sample Data for this demonstration.' },
          { q: 'Is any patient or payment data collected?', a: 'No. Bookings, WhatsApp confirmation, video queues, and overseas report uploads run locally as simulated demos.' },
        ].map((f, idx) => (
          <div key={f.q} style={{ borderBottom: `1px solid ${cfg.theme.border}`, padding: '10px 0' }}>
            <button
              type="button"
              onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', color: cfg.theme.text }}
            >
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
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div style={{ ...cardStyle, padding: 24 }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.primary }}>ABOUT {cfg.brandName.toUpperCase()} · SAMPLE DATA</span>
              <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '6px 0 10px' }}>Our Clinical Story & Facilities</h1>
              <p style={{ color: cfg.theme.muted, lineHeight: 1.65, margin: 0 }}>{cfg.heroSub}</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
              {[
                { t: 'Hospital Campus', img: cfg.images.heroBuilding },
                { t: 'Reception & Concierge', img: cfg.images.reception },
                { t: 'ICU & Patient Wards', img: cfg.images.ward },
                { t: 'Modular Operation Theatre', img: cfg.images.operationTheatre },
                { t: '24×7 Diagnostic Lab', img: cfg.images.diagnosticLab },
                { t: 'Nursing Care Station', img: cfg.images.nursingCare },
              ].map((fac) => (
                <div key={fac.t} style={{ ...cardStyle, overflow: 'hidden' }}>
                  {renderMedia(fac.img, fac.t, { width: '100%', height: 165, objectFit: 'cover' })}
                  <div style={{ padding: 14, fontWeight: 800 }}>{fac.t} (Sample)</div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'specialties':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>All Clinical Specialties</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
              {cfg.specialties.map((sp) => (
                <div key={sp.id} style={{ ...cardStyle, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  {renderMedia(sp.image, sp.name, { width: '100%', height: 150, objectFit: 'cover' })}
                  <div style={{ padding: 16, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 10 }}>
                    <div>
                      <h2 style={{ margin: '0 0 6px', fontSize: '1.05rem', fontWeight: 800 }}>{sp.name}</h2>
                      <p style={{ margin: 0, fontSize: '0.82rem', color: cfg.theme.muted }}>{sp.tagline}</p>
                    </div>
                    <button type="button" onClick={() => navigate('specialty-detail', sp.id)} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 12px', fontWeight: 700, cursor: 'pointer' }}>
                      Explore Department
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'specialty-detail':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ ...cardStyle, overflow: 'hidden', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
              {renderMedia(activeSpec.image, activeSpec.name, { width: '100%', height: '100%', minHeight: 220, objectFit: 'cover' })}
              <div style={{ padding: 24 }}>
                <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 8px' }}>{activeSpec.name}</h1>
                <p style={{ color: cfg.theme.muted }}>{activeSpec.tagline}</p>
                <div style={{ fontSize: '0.84rem', marginBottom: 12 }}>
                  <strong>Conditions:</strong> {activeSpec.conditions.join(' · ')}
                </div>
                <div style={{ fontSize: '0.84rem', marginBottom: 16 }}>
                  <strong>Treatments:</strong> {activeSpec.treatments.join(' · ')}
                </div>
                <button type="button" onClick={() => navigate('appointments')} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '10px 16px', fontWeight: 700, cursor: 'pointer' }}>
                  Book Department Consult
                </button>
              </div>
            </div>
          </div>
        );
      case 'doctors':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>Find a Doctor (Sample Directory)</h1>
            {renderSpecialFeatureBanner()}
            {filteredDoctors.length === 0 ? (
              <div style={{ ...cardStyle, padding: 24, textAlign: 'center' }}>
                <p style={{ margin: '0 0 10px', fontWeight: 700 }}>No specialists match these filters.</p>
                <button type="button" onClick={() => { setAvailFilter('All'); setVisitFilter('All'); setSearchQuery(''); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>
                  Reset Filters
                </button>
              </div>
            ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))', gap: 16 }}>
              {filteredDoctors.map((d) => (
                <div key={d.id} style={{ ...cardStyle, padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    {renderMedia(d.photo, d.name, { width: 68, height: 68, borderRadius: 12, objectFit: 'cover', flexShrink: 0 })}
                    <div>
                      <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 800 }}>{d.name}</h2>
                      <div style={{ fontSize: '0.8rem', color: cfg.theme.primary, fontWeight: 700 }}>{d.specialty}</div>
                      <div style={{ fontSize: '0.74rem', color: cfg.theme.muted }}>{d.campus} · ★ {d.rating}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: cfg.theme.muted }}>{d.availability} · {d.visitTypes.join(', ')} · {d.feeInr}</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {d.slots.map((sl) => (
                      <button key={sl} type="button" onClick={() => navigate('appointments', d.id, sl)} style={{ background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, borderRadius: 6, padding: '4px 9px', fontSize: '0.74rem', fontWeight: 700, cursor: 'pointer' }}>
                        {sl}
                      </button>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button type="button" onClick={() => navigate('doctor-profile', d.id)} style={{ flex: 1, background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, borderRadius: 7, padding: '8px', fontWeight: 700, cursor: 'pointer' }}>Profile</button>
                    <button type="button" onClick={() => navigate('appointments', d.id)} style={{ flex: 1, background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 7, padding: '8px', fontWeight: 700, cursor: 'pointer' }}>Book</button>
                  </div>
                </div>
              ))}
            </div>
            )}
          </div>
        );
      case 'doctor-profile':
        return (
          <div style={{ ...cardStyle, padding: 24, maxWidth: 860, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap' }}>
              {renderMedia(activeDoc.photo, activeDoc.name, { width: 118, height: 118, borderRadius: 14, objectFit: 'cover', flexShrink: 0 })}
              <div>
                <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 4px' }}>{activeDoc.name}</h1>
                <div style={{ fontWeight: 700, color: cfg.theme.primary }}>{activeDoc.specialty} · {activeDoc.qualifications}</div>
                <div style={{ fontSize: '0.84rem', color: cfg.theme.muted, marginTop: 4 }}>{activeDoc.experienceYears} yrs exp · {activeDoc.campus} · {activeDoc.feeInr}</div>
              </div>
            </div>
            <p style={{ margin: 0, lineHeight: 1.65 }}>{activeDoc.bio}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {activeDoc.slots.map((sl) => (
                <button key={sl} type="button" onClick={() => navigate('appointments', activeDoc.id, sl)} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>
                  Book {sl}
                </button>
              ))}
            </div>
          </div>
        );
      case 'appointments':
        return (
          <div style={{ ...cardStyle, padding: 24, maxWidth: 760, margin: '0 auto' }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 6px' }}>Book Appointment (Demo)</h1>
            <p style={{ fontSize: '0.84rem', color: cfg.theme.muted, margin: '0 0 16px' }}>
              Doctor: <strong>{activeDoc.name}</strong> {selectedSlot ? `· Selected Slot: ${selectedSlot}` : ''} (Simulated demo — no real patient data stored).
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (isSubmitting) return;
                if (!patientName.trim()) {
                  setBookingError('Please enter a sample visitor name.');
                  setBookingMsg(null);
                  return;
                }
                if (!isValidPhone(patientPhone)) {
                  setBookingError('Please enter a valid 8–15 digit demo phone number.');
                  setBookingMsg(null);
                  return;
                }
                setBookingError(null);
                setIsSubmitting(true);
                setBookingMsg(`Demo Appointment Confirmed for ${clampText(patientName.trim(), 80)} with ${activeDoc.name} (${selectedSlot || activeDoc.slots[0]}).`);
                setTimeout(() => setIsSubmitting(false), 350);
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
            >
              <input type="text" maxLength={80} aria-label="Sample Visitor Name" placeholder="Sample Visitor Name" value={patientName} onChange={(e) => setPatientName(e.target.value)} style={{ padding: '10px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }} />
              <input type="tel" maxLength={15} aria-label="Demo Contact Number" placeholder="Demo Contact Number" value={patientPhone} onChange={(e) => setPatientPhone(e.target.value)} style={{ padding: '10px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }} />
              <button type="submit" disabled={isSubmitting} style={{ alignSelf: 'flex-start', background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '10px 18px', fontWeight: 700, cursor: isSubmitting ? 'wait' : 'pointer', opacity: isSubmitting ? 0.75 : 1 }}>
                Confirm Demo Slot
              </button>
              {bookingError && <div role="alert" style={{ color: '#DC2626', fontWeight: 700, fontSize: '0.84rem' }}>{bookingError}</div>}
              {bookingMsg && <div role="status" style={{ background: '#ECFDF5', color: '#065F46', padding: 10, borderRadius: 8, fontWeight: 700, fontSize: '0.84rem' }}>{bookingMsg}</div>}
            </form>
          </div>
        );
      case 'video-consult':
        return (
          <div style={{ ...cardStyle, padding: 24, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            <div>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.primary }}>SIMULATED VIDEO CONSULTATION</span>
              <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '6px 0 10px' }}>
                {cfg.specialFeature === 'max-whatsapp-queue' ? 'Talk to a Doctor Now — Live Video Queue' : 'Online Video Consultation'}
              </h1>
              <p style={{ color: cfg.theme.muted, lineHeight: 1.6 }}>Simulated video clinic with device readiness check and instant digital prescription preview.</p>
              <button type="button" onClick={() => setQueueJoined((v) => !v)} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '10px 16px', fontWeight: 700, cursor: 'pointer' }}>
                {queueJoined ? 'Leave Demo Video Queue' : 'Join Demo Video Queue'}
              </button>
              {queueJoined && (
                <div style={{ marginTop: 12, background: '#ECFEFF', color: '#0E7490', padding: 10, borderRadius: 8, fontSize: '0.83rem', fontWeight: 700 }}>
                  Demo Video Queue Active: Position #1 · Estimated wait 2 mins (No camera/mic accessed).
                </div>
              )}
            </div>
            {renderMedia(cfg.images.videoConsult, 'Video Consult', { width: '100%', height: 240, objectFit: 'cover', borderRadius: cfg.theme.radius })}
          </div>
        );
      case 'packages':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>Health Packages (Sample INR)</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
              {cfg.packages.map((p) => (
                <div key={p.id} style={{ ...cardStyle, padding: 18 }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.primary }}>{p.testsCount} TESTS</div>
                  <h2 style={{ margin: '6px 0', fontSize: '1.08rem' }}>{p.name}</h2>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: cfg.theme.primary, marginBottom: 10 }}>{p.priceInr}</div>
                  <ul style={{ paddingLeft: 18, fontSize: '0.82rem', color: cfg.theme.muted }}>{p.inclusions.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        );
      case 'portal':
        return (
          <div style={{ ...cardStyle, padding: 24 }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 8px' }}>Patient Portal (Sample Data · Demo)</h1>
            <p style={{ fontSize: '0.84rem', color: cfg.theme.muted }}>Sample Lab Report: Lipid & HbA1c Panel (Normal) · Sample Rx: Wellness Follow-up</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, background: cfg.theme.bg, borderRadius: 8, marginTop: 12 }}>
              <span>Sample OPD Invoice — ₹1,100 ({paidBills.includes('b1') ? 'Paid Demo' : 'Pending Demo'})</span>
              {!paidBills.includes('b1') && (
                <button type="button" onClick={() => setPaidBills(['b1'])} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '6px 12px', fontWeight: 700, cursor: 'pointer' }}>
                  Pay Demo
                </button>
              )}
            </div>
          </div>
        );
      case 'international':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ ...cardStyle, overflow: 'hidden', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
              {renderMedia(cfg.images.internationalDesk, 'International Desk', { width: '100%', height: '100%', minHeight: 220, objectFit: 'cover' })}
              <div style={{ padding: 24 }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.primary }}>OVERSEAS PATIENT DESK · DEMO</span>
                <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '6px 0 8px' }}>International Patients & Medical Report Upload</h1>
                <p style={{ color: cfg.theme.muted, fontSize: '0.86rem' }}>
                  Upload sample reports below (simulated locally; no real patient files are transmitted) for a sample specialist triage & cost estimate.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
                  <label style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8, padding: '9px 14px', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}>
                    Choose Sample File (Demo)
                    <input
                      type="file"
                      style={{ display: 'none' }}
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          setUploadedReports((prev) => [...prev, { name: f.name, status: 'Queued for 24-hr Specialist Review (Demo)' }]);
                        }
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => setUploadedReports((prev) => [...prev, { name: `Sample_MRI_Scan_${prev.length + 1}.dcm`, status: 'Queued for Tumour/Neuro Review (Demo)' }])}
                    style={{ background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, borderRadius: 8, padding: '9px 14px', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}
                  >
                    + Attach Demo MRI Report
                  </button>
                </div>
              </div>
            </div>
            <div style={{ ...cardStyle, padding: 18 }}>
              <h2 style={{ margin: '0 0 10px', fontSize: '1.05rem' }}>Uploaded Overseas Reports (Local Demo Queue)</h2>
              {uploadedReports.map((rep, idx) => (
                <div key={`${rep.name}-${idx}`} style={{ padding: '8px 0', borderBottom: `1px solid ${cfg.theme.border}`, display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem' }}>
                  <strong>{rep.name}</strong>
                  <span style={{ color: '#059669', fontWeight: 700 }}>{rep.status}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case 'emergency':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ background: '#7F1D1D', color: '#FFFFFF', borderRadius: cfg.theme.radius, padding: 24, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18, alignItems: 'center' }}>
              <div>
                <h1 style={{ margin: '0 0 8px', color: '#FFFFFF' }}>24×7 Emergency · Dial {cfg.emergencyNumber}</h1>
                <p style={{ margin: '0 0 14px', opacity: 0.9, fontSize: '0.88rem' }}>Simulated ACLS ambulance dispatch across our hospital campuses.</p>
                <button type="button" onClick={() => setAmbulanceSent(true)} style={{ background: '#F59E0B', color: '#0F172A', border: 'none', borderRadius: 8, padding: '10px 16px', fontWeight: 800, cursor: 'pointer' }}>
                  Simulate Ambulance Dispatch (Demo)
                </button>
                {ambulanceSent && <div style={{ marginTop: 10, fontSize: '0.82rem', fontWeight: 700 }}>Demo Dispatch Active: ACLS Unit ETA 8 mins (Simulated).</div>}
              </div>
              {renderMedia(cfg.images.ambulance, 'Emergency Ambulance', { width: '100%', height: 190, objectFit: 'cover', borderRadius: 10 })}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
              {cfg.locations.map((loc) => (
                <div key={loc.name} style={{ ...cardStyle, padding: 16 }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.primary }}>{loc.beds}</div>
                  <h2 style={{ margin: '4px 0 6px', fontSize: '1rem' }}>{loc.name}</h2>
                  <div style={{ fontSize: '0.82rem', color: cfg.theme.muted }}>{loc.address}</div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, marginTop: 6 }}>{loc.phone}</div>
                </div>
              ))}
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
      ctaLabel={cfg.specialFeature === 'max-whatsapp-queue' ? 'Talk to Doctor Now' : 'Book Appointment'}
      activeNavId={page}
      onNavigate={(navId) => navigate(NAV_MAP[navId] || 'home')}
    >
      <style>{`.hs-hero h1 { color: ${cfg.theme.heroText} !important; }`}</style>
      <div style={{ fontFamily: cfg.theme.bodyFont, background: cfg.theme.bg, color: cfg.theme.text, minHeight: '100vh' }}>
        {/* Emergency & Sample Data Bar */}
        <div style={{ background: cfg.theme.primary, color: '#FFFFFF', padding: '8px 20px', fontSize: '0.78rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <button type="button" onClick={() => navigate('emergency')} style={{ background: '#DC2626', color: '#FFFFFF', border: 'none', borderRadius: 999, padding: '3px 10px', fontWeight: 700, cursor: 'pointer' }}>
              24×7 Emergency: {cfg.emergencyNumber}
            </button>
            <span>Helpline: {cfg.helpline}</span>
            <span style={{ opacity: 0.9 }}>Sample Data · Demo Hospital Portal</span>
          </div>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search doctors or specialties..."
            style={{ padding: '5px 10px', borderRadius: 6, border: 'none', fontSize: '0.78rem', minWidth: 200, color: '#0F172A' }}
          />
        </div>

        {/* Breadcrumbs */}
        {page !== 'home' && (
          <div style={{ background: cfg.theme.surface, borderBottom: `1px solid ${cfg.theme.border}`, padding: '9px 24px', fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <button type="button" onClick={() => navigate('home')} style={{ background: 'none', border: 'none', color: cfg.theme.primary, fontWeight: 700, cursor: 'pointer', padding: 0 }}>
                {cfg.brandName}
              </button>
              <span style={{ margin: '0 8px' }}>/</span>
              <strong>{page}</strong>
            </div>
            <span style={{ color: cfg.theme.muted, fontSize: '0.74rem' }}>Demo Mode · No real patient data collected</span>
          </div>
        )}

        {/* Main Container */}
        <main style={{ maxWidth: 1180, margin: '0 auto', padding: '24px 20px' }}>{renderPage()}</main>

        {/* Footer */}
        <footer style={{ background: '#0F172A', color: '#CBD5E1', padding: '28px 20px', marginTop: 28 }}>
          <div style={{ maxWidth: 1180, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 18 }}>
            <div>
              <div style={{ fontWeight: 800, color: '#FFFFFF', marginBottom: 6 }}>{cfg.brandName}</div>
              <div style={{ fontSize: '0.78rem', color: '#94A3B8' }}>{cfg.tagline}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {navItems.slice(0, 5).map((n) => (
                <button key={`f1-${n.id}`} type="button" onClick={() => navigate(n.id as SuitePageId)} style={{ background: 'none', border: 'none', color: '#CBD5E1', textAlign: 'left', padding: 0, fontSize: '0.8rem', cursor: 'pointer' }}>
                  {n.label}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {navItems.slice(5).map((n) => (
                <button key={`f2-${n.id}`} type="button" onClick={() => navigate(n.id as SuitePageId)} style={{ background: 'none', border: 'none', color: '#CBD5E1', textAlign: 'left', padding: 0, fontSize: '0.8rem', cursor: 'pointer' }}>
                  {n.label}
                </button>
              ))}
            </div>
          </div>
        </footer>

        {/* T4 WhatsApp Booking Demo Modal */}
        {waModalOpen && (
          <div role="dialog" aria-modal="true" aria-label="WhatsApp Booking Demo" style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 60, padding: 16 }}>
            <div style={{ background: '#FFFFFF', borderRadius: 14, padding: 22, maxWidth: 400, width: '100%' }}>
              <h2 style={{ margin: '0 0 8px', fontSize: '1.15rem' }}>WhatsApp Booking (Demo)</h2>
              <p style={{ fontSize: '0.82rem', color: '#475569', margin: '0 0 12px' }}>Simulated WhatsApp slot confirmation — enter any 8+ digit demo number.</p>
              <input type="tel" maxLength={15} aria-label="WhatsApp Demo Phone" value={waPhone} onChange={(e) => { setWaPhone(e.target.value); setWaError(null); }} placeholder="+91 90000 00000" style={{ width: '100%', padding: '9px 10px', borderRadius: 8, border: '1px solid #CBD5E1', marginBottom: 10 }} />
              {waError && <div role="alert" style={{ color: '#DC2626', fontSize: '0.82rem', fontWeight: 700, marginBottom: 10 }}>{waError}</div>}
              {waSent && <div role="status" style={{ color: '#15803D', fontSize: '0.82rem', fontWeight: 700, marginBottom: 10 }}>Demo WhatsApp confirmation triggered locally!</div>}
              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <button type="button" onClick={() => { setWaModalOpen(false); setWaSent(false); setWaError(null); }} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #CBD5E1', background: '#F8FAFC', cursor: 'pointer' }}>Close</button>
                <button type="button" onClick={() => { if (!isValidPhone(waPhone)) { setWaError('Enter a valid 8–15 digit demo phone number.'); return; } setWaError(null); setWaSent(true); }} style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: '#16A34A', color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>Send Demo Ping</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </NavigationShell>
  );
};
