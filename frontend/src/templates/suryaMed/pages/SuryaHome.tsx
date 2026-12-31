import React, { useState } from 'react';
import {
  SURYA_DOCTORS,
  SURYA_FAQS,
  SURYA_KEY_NUMBERS,
  SURYA_PACKAGES,
  SURYA_SPECIALTIES,
  SURYA_STORIES,
  SuryaPageId,
} from '../suryaData';
import { SURYA_I18N, SuryaLang } from '../suryaI18n';
import { T2_IMAGES } from '../suryaImages';

interface SuryaHomeProps {
  lang: SuryaLang;
  onNavigate: (page: SuryaPageId, id?: string) => void;
}

export const SuryaHome: React.FC<SuryaHomeProps> = ({ lang, onNavigate }) => {
  const t = SURYA_I18N[lang];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 36, maxWidth: 1180, margin: '0 auto' }}>
      <style>{`#surya-hero-title { color: #FFFFFF !important; }`}</style>
      {/* 1. Clinical Command Hero */}
      <section
        style={{
          background: 'linear-gradient(135deg, #064E3B 0%, #0F172A 100%)',
          color: '#FFFFFF',
          borderRadius: 16,
          padding: 28,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: 24,
          alignItems: 'center',
        }}
      >
        <div>
          <span
            style={{
              display: 'inline-block',
              background: 'rgba(13, 148, 136, 0.35)',
              border: '1px solid #2DD4BF',
              color: '#99F6E4',
              fontSize: '0.72rem',
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: 999,
              marginBottom: 12,
              letterSpacing: '0.04em',
            }}
          >
            {t.heroTag}
          </span>
          <h1 id="surya-hero-title" style={{ fontSize: 'clamp(1.7rem, 3vw, 2.45rem)', fontWeight: 800, lineHeight: 1.15, margin: '0 0 12px', color: '#FFFFFF' }}>
            {t.heroTitle}
          </h1>
          <p style={{ color: '#CBD5E1', fontSize: '0.95rem', lineHeight: 1.6, margin: '0 0 20px' }}>{t.heroSub}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button
              type="button"
              onClick={() => onNavigate('appointments')}
              style={{
                background: '#F59E0B',
                color: '#0F172A',
                border: 'none',
                borderRadius: 9,
                padding: '11px 18px',
                fontWeight: 800,
                fontSize: '0.88rem',
                cursor: 'pointer',
              }}
            >
              {t.bookAppointment}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('doctors')}
              style={{
                background: '#0D9488',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: 9,
                padding: '11px 18px',
                fontWeight: 700,
                fontSize: '0.88rem',
                cursor: 'pointer',
              }}
            >
              {t.findDoctor}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('emergency')}
              style={{
                background: 'rgba(220, 38, 38, 0.2)',
                color: '#FECACA',
                border: '1px solid #EF4444',
                borderRadius: 9,
                padding: '11px 16px',
                fontWeight: 700,
                fontSize: '0.88rem',
                cursor: 'pointer',
              }}
            >
              {t.emergencyCall}
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <img
            src={T2_IMAGES.heroBuilding}
            alt="SuryaMed Super Speciality Hospital Campus (Sample)"
            style={{ width: '100%', height: 240, objectFit: 'cover', borderRadius: 12, border: '1px solid rgba(255,255,255,0.16)' }}
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 8, padding: '8px 10px' }}>
              <div style={{ fontSize: '0.68rem', color: '#94A3B8' }}>ER Triage (Sample)</div>
              <div style={{ fontWeight: 800, color: '#5EEAD4', fontSize: '0.92rem' }}>4 min avg</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 8, padding: '8px 10px' }}>
              <div style={{ fontSize: '0.68rem', color: '#94A3B8' }}>OPD Active</div>
              <div style={{ fontWeight: 800, color: '#FBBF24', fontSize: '0.92rem' }}>38 Clinics</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 8, padding: '8px 10px' }}>
              <div style={{ fontSize: '0.68rem', color: '#94A3B8' }}>Languages</div>
              <div style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '0.92rem' }}>EN · தமிழ் · हिं</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Actions */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 14 }}>
        {[
          { title: t.bookAppointment, desc: 'OPD & specialist slot booking (Demo)', page: 'appointments' as SuryaPageId, accent: '#0D9488' },
          { title: t.findDoctor, desc: 'Filter 6 senior consultants by campus', page: 'doctors' as SuryaPageId, accent: '#0284C7' },
          { title: t.healthCheck, desc: 'Preventive wellness packages in INR', page: 'packages' as SuryaPageId, accent: '#D97706' },
          { title: t.videoConsult, desc: 'Online specialist video clinic (Demo)', page: 'video-consult' as SuryaPageId, accent: '#7C3AED' },
        ].map((qa) => (
          <button
            key={qa.title}
            type="button"
            onClick={() => onNavigate(qa.page)}
            style={{
              background: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderTop: `4px solid ${qa.accent}`,
              borderRadius: 12,
              padding: 16,
              textAlign: 'left',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(15,23,42,0.04)',
            }}
          >
            <div style={{ fontWeight: 800, fontSize: '0.96rem', color: '#0F172A', marginBottom: 4 }}>{qa.title}</div>
            <div style={{ fontSize: '0.8rem', color: '#475569' }}>{qa.desc}</div>
          </button>
        ))}
      </section>

      {/* 3. Key Numbers Telemetry */}
      <section
        style={{
          background: '#FFFFFF',
          border: '1px solid #D1FAE5',
          borderRadius: 14,
          padding: 22,
        }}
      >
        <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#0D9488', marginBottom: 12, textTransform: 'uppercase' }}>
          {t.keyNumbersTitle}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
          {SURYA_KEY_NUMBERS.map((k) => (
            <div key={k.code} style={{ background: '#F8FAFC', borderRadius: 10, padding: 14, border: '1px solid #E2E8F0' }}>
              <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.7rem', color: '#64748B' }}>{k.code}</div>
              <div style={{ fontSize: '1.65rem', fontWeight: 800, color: '#064E3B', margin: '4px 0' }}>{k.value}</div>
              <div style={{ fontSize: '0.8rem', color: '#334155' }}>{k.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. 8 Centres of Clinical Excellence */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, gap: 12, flexWrap: 'wrap' }}>
          <h2 style={{ margin: 0, fontSize: '1.45rem', fontWeight: 800 }}>{t.specialtiesTitle}</h2>
          <button
            type="button"
            onClick={() => onNavigate('specialties')}
            style={{ background: '#ECFDF5', color: '#065F46', border: '1px solid #A7F3D0', borderRadius: 8, padding: '7px 14px', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}
          >
            {t.viewAll} →
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
          {SURYA_SPECIALTIES.map((sp) => (
            <div
              key={sp.id}
              style={{
                background: '#FFFFFF',
                borderRadius: 12,
                border: '1px solid #E2E8F0',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <img src={sp.image} alt={sp.name} style={{ width: '100%', height: 145, objectFit: 'cover' }} />
              <div style={{ padding: 15, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 10 }}>
                <div>
                  <h3 style={{ margin: '0 0 6px', fontSize: '1rem', fontWeight: 800 }}>{sp.name}</h3>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: '#475569', lineHeight: 1.5 }}>{sp.tagline}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('specialty-detail', sp.id)}
                  style={{
                    alignSelf: 'flex-start',
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    color: '#0D9488',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    cursor: 'pointer',
                  }}
                >
                  Explore Department →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Health Packages (Sample INR) */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
          <h2 style={{ margin: 0, fontSize: '1.45rem', fontWeight: 800 }}>{t.packagesTitle}</h2>
          <button
            type="button"
            onClick={() => onNavigate('packages')}
            style={{ background: '#FFFBEB', color: '#92400E', border: '1px solid #FDE68A', borderRadius: 8, padding: '7px 14px', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}
          >
            Compare Packages →
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          {SURYA_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              style={{
                background: '#FFFFFF',
                borderRadius: 14,
                border: '1px solid #E2E8F0',
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 14,
              }}
            >
              <div>
                <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#0D9488' }}>
                  {pkg.testsCount} TESTS · {pkg.fasting}
                </div>
                <h3 style={{ margin: '6px 0', fontSize: '1.08rem', fontWeight: 800 }}>{pkg.name}</h3>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 10 }}>
                  <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#064E3B' }}>{pkg.priceInr}</span>
                  <span style={{ fontSize: '0.85rem', color: '#94A3B8', textDecoration: 'line-through' }}>{pkg.originalInr}</span>
                  <span style={{ fontSize: '0.72rem', color: '#64748B' }}>(Sample)</span>
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.82rem', color: '#334155', lineHeight: 1.7 }}>
                  {pkg.inclusions.map((inc) => (
                    <li key={inc}>{inc}</li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('packages')}
                style={{
                  background: '#0F172A',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: 8,
                  padding: '10px 14px',
                  fontWeight: 700,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                }}
              >
                {t.bookNow}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Featured Doctors */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
          <h2 style={{ margin: 0, fontSize: '1.45rem', fontWeight: 800 }}>{t.doctorsTitle}</h2>
          <button
            type="button"
            onClick={() => onNavigate('doctors')}
            style={{ background: '#ECFDF5', color: '#065F46', border: '1px solid #A7F3D0', borderRadius: 8, padding: '7px 14px', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}
          >
            {t.viewAll} →
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          {SURYA_DOCTORS.map((doc) => (
            <div
              key={doc.id}
              style={{
                background: '#FFFFFF',
                borderRadius: 12,
                border: '1px solid #E2E8F0',
                padding: 16,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <img
                  src={doc.photo}
                  alt={doc.name}
                  style={{ width: 68, height: 68, borderRadius: 12, objectFit: 'cover' }}
                />
                <div>
                  <h3 style={{ margin: 0, fontSize: '0.98rem', fontWeight: 800 }}>{doc.name}</h3>
                  <div style={{ fontSize: '0.8rem', color: '#0D9488', fontWeight: 700 }}>{doc.specialty}</div>
                  <div style={{ fontSize: '0.74rem', color: '#64748B' }}>{doc.experienceYears} yrs exp · ★ {doc.rating}</div>
                </div>
              </div>
              <div style={{ fontSize: '0.78rem', color: '#475569' }}>
                <div>{doc.qualifications}</div>
                <div style={{ marginTop: 3 }}>Languages: {doc.languages.join(', ')}</div>
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
                <button
                  type="button"
                  onClick={() => onNavigate('doctor-profile', doc.id)}
                  style={{
                    flex: 1,
                    background: '#F1F5F9',
                    color: '#0F172A',
                    border: '1px solid #CBD5E1',
                    borderRadius: 7,
                    padding: '8px 10px',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                  }}
                >
                  {t.viewProfile}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('appointments', doc.id)}
                  style={{
                    flex: 1,
                    background: '#0D9488',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: 7,
                    padding: '8px 10px',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                  }}
                >
                  {t.bookNow}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Patient Recovery Stories */}
      <section>
        <h2 style={{ margin: '0 0 16px', fontSize: '1.45rem', fontWeight: 800 }}>{t.storiesTitle}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 16 }}>
          {SURYA_STORIES.map((st) => (
            <div
              key={st.id}
              style={{
                background: '#FFFFFF',
                borderRadius: 12,
                border: '1px solid #E2E8F0',
                overflow: 'hidden',
                display: 'grid',
                gridTemplateColumns: '130px 1fr',
              }}
            >
              <img src={st.photo} alt={st.patient} style={{ width: '100%', height: '100%', minHeight: 150, objectFit: 'cover' }} />
              <div style={{ padding: 16 }}>
                <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#0D9488', marginBottom: 6 }}>{st.department}</div>
                <p style={{ margin: '0 0 10px', fontSize: '0.85rem', color: '#334155', lineHeight: 1.55 }}>“{st.quote}”</p>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#0F172A' }}>{st.patient}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. FAQs */}
      <section style={{ background: '#FFFFFF', borderRadius: 14, border: '1px solid #E2E8F0', padding: 22 }}>
        <h2 style={{ margin: '0 0 14px', fontSize: '1.35rem', fontWeight: 800 }}>{t.faqTitle}</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {SURYA_FAQS.map((f, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={f.q} style={{ border: '1px solid #E2E8F0', borderRadius: 10, overflow: 'hidden' }}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '12px 16px',
                    background: isOpen ? '#ECFDF5' : '#F8FAFC',
                    border: 'none',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    color: '#0F172A',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>{f.q}</span>
                  <span>{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && <div style={{ padding: '12px 16px', fontSize: '0.84rem', color: '#475569', background: '#FFFFFF' }}>{f.a}</div>}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
