import React, { useState } from 'react';
import {
  APEX_DEPARTMENTS,
  APEX_DOCTORS,
  APEX_HEALTH_PACKAGES,
  APEX_PATIENT_STORIES,
  ApexPageId,
} from '../apexData';
import { T1_IMAGES } from '../apexImages';
import { renderIconSvg } from '../../../data/presets';

interface ApexHomeProps {
  brandName: string;
  onNavigate: (page: ApexPageId, payload?: string) => void;
}

export const ApexHome: React.FC<ApexHomeProps> = ({ brandName, onNavigate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    { q: 'How do I book an OPD or Video Consultation?', a: 'Use the Book Appointment or Video Consultation page—all bookings in this demo are simulated in your browser.' },
    { q: 'Are health checkup reports synced to the Personal Health Record Timeline?', a: 'Yes! Visit Patient Portal (Prism) to view your chronological lab, imaging, and prescription timeline.' },
    { q: 'Is emergency ambulance available 24/7?', a: 'Yes, call 1066 (sample helpline) or open Emergency & Contact for GPS ambulance request simulation.' },
  ];

  return (
    <div>
      {/* 1. Hero */}
      <section className="th-section th-hero-section th-anim-fade-up">
        <div className="th-container">
          <div className="th-hero-grid">
            <div>
              <span className="th-eyebrow">NABH &amp; JCI Accredited (Sample Data) · 24/7 Emergency 1066</span>
              <h1 className="th-hero-title">Trusted Multispecialty Care Across Every Stage of Life.</h1>
              <p className="th-hero-desc">
                {brandName} brings together 220+ senior specialists, robotic surgical suites, preventive health checkups, and your personal Prism Health Timeline.
              </p>
              <div className="th-hero-actions">
                <button type="button" onClick={() => onNavigate('appointments')} className="th-btn th-btn-primary">
                  Book Appointment
                </button>
                <button type="button" onClick={() => onNavigate('find-doctor')} className="th-btn th-btn-secondary">
                  Find a Doctor
                </button>
                <button type="button" onClick={() => onNavigate('myhealth')} className="th-btn th-btn-secondary">
                  Prism Health Timeline
                </button>
              </div>
            </div>
            <div className="th-hero-media">
              <img src={T1_IMAGES.heroBuilding} alt="Apex Medical Center Flagship Building" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Actions */}
      <section className="th-section" style={{ paddingTop: 32, paddingBottom: 32 }}>
        <div className="th-container">
          <div className="th-grid-4">
            {[
              { label: 'Book Appointment', desc: 'OPD slots & instant confirmation (Demo)', page: 'appointments' as ApexPageId, icon: 'calendar' },
              { label: 'Find a Doctor', desc: 'Filter by specialty, language & availability', page: 'find-doctor' as ApexPageId, icon: 'stethoscope' },
              { label: 'Health Checkups', desc: 'Master & Cardiac packages from ₹1,999', page: 'health-packages' as ApexPageId, icon: 'heart' },
              { label: 'Call 1066 / Emergency', desc: '24/7 Trauma, Ambulance & Locations', page: 'emergency-contact' as ApexPageId, icon: 'phone' },
            ].map((q) => (
              <button
                key={q.label}
                type="button"
                onClick={() => onNavigate(q.page)}
                className="th-card"
                style={{ textAlign: 'left', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                <span className="th-icon-box" dangerouslySetInnerHTML={{ __html: renderIconSvg(q.icon, 20) }} />
                <strong style={{ fontSize: '1.02rem' }}>{q.label}</strong>
                <span style={{ fontSize: '0.84rem', color: 'var(--th-muted)' }}>{q.desc}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Key Numbers (Sample Data) */}
      <section className="th-section" style={{ paddingTop: 24, paddingBottom: 24 }}>
        <div className="th-container">
          <div className="th-stats-bar">
            {[
              { value: '220+', label: 'Senior Specialists (Sample)' },
              { value: '1,200+', label: 'Hospital Beds (Sample)' },
              { value: '99.1%', label: 'Cardiac Success Rate (Sample)' },
              { value: '45+ Countries', label: 'International Patients Served (Sample)' },
            ].map((s) => (
              <div key={s.label} className="th-stat-card th-card">
                <div className="th-stat-value">{s.value}</div>
                <div className="th-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 8 Specialties with Unique Images */}
      <section className="th-section">
        <div className="th-container">
          <div className="th-section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', maxWidth: '100%', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <span className="th-eyebrow">Centers of Excellence</span>
              <h2 className="th-section-title">8 Core Medical Specialties</h2>
            </div>
            <button type="button" onClick={() => onNavigate('specialties')} className="th-btn th-btn-secondary">
              View All Specialties →
            </button>
          </div>
          <div className="th-grid-4">
            {APEX_DEPARTMENTS.map((dept) => (
              <div key={dept.id} className="th-card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <img src={dept.image} alt={dept.name} style={{ width: '100%', height: 150, objectFit: 'cover' }} loading="lazy" />
                <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                  <span className="th-tag">{dept.highlights[0]}</span>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{dept.name}</h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--th-muted)' }}>{dept.summary}</p>
                  <button
                    type="button"
                    onClick={() => onNavigate('specialty-detail', dept.id)}
                    className="th-btn th-btn-secondary"
                    style={{ marginTop: 'auto', padding: '7px 12px', fontSize: '0.8rem' }}
                  >
                    Explore Specialty
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Health Packages with Sample Prices */}
      <section className="th-section" style={{ background: 'color-mix(in srgb, var(--th-primary) 4%, var(--th-bg))' }}>
        <div className="th-container">
          <div className="th-section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', maxWidth: '100%', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <span className="th-eyebrow">Preventive Care</span>
              <h2 className="th-section-title">Master Health Check Packages (Sample Prices)</h2>
            </div>
            <button type="button" onClick={() => onNavigate('health-packages')} className="th-btn th-btn-secondary">
              Compare All Packages →
            </button>
          </div>
          <div className="th-grid-3">
            {APEX_HEALTH_PACKAGES.map((pkg) => (
              <div key={pkg.id} className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 12, borderColor: pkg.highlighted ? 'var(--th-primary)' : undefined }}>
                <span className="th-tag">{pkg.testsCount} Parameters · {pkg.fasting}</span>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{pkg.name}</h3>
                <div style={{ fontSize: '1.55rem', fontWeight: 800, color: 'var(--th-primary)' }}>{pkg.priceInr}</div>
                <p style={{ fontSize: '0.84rem', color: 'var(--th-muted)' }}>{pkg.recommendedFor}</p>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.84rem', color: 'var(--th-muted)' }}>
                  {pkg.inclusions.slice(0, 4).map((inc) => <li key={inc}>{inc}</li>)}
                </ul>
                <button type="button" onClick={() => onNavigate('health-packages')} className="th-btn th-btn-primary" style={{ marginTop: 'auto' }}>
                  Book Package (Demo)
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Doctors (Unique Photo Per Doctor) */}
      <section className="th-section">
        <div className="th-container">
          <div className="th-section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', maxWidth: '100%', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <span className="th-eyebrow">Clinical Leadership (Sample Profiles)</span>
              <h2 className="th-section-title">Featured Specialists</h2>
            </div>
            <button type="button" onClick={() => onNavigate('find-doctor')} className="th-btn th-btn-secondary">
              Find a Doctor →
            </button>
          </div>
          <div className="th-grid-3">
            {APEX_DOCTORS.slice(0, 3).map((doc) => (
              <div key={doc.id} className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <img src={doc.image} alt={doc.name} className="th-apex-avatar" loading="lazy" />
                  <div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{doc.name}</h3>
                    <div style={{ fontSize: '0.82rem', color: 'var(--th-primary)', fontWeight: 600 }}>
                      {doc.specialty} · {doc.experience}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#f59e0b' }}>
                      ★ {doc.rating} ({doc.reviewCount} sample reviews)
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: '0.86rem', color: 'var(--th-muted)' }}>{doc.bio}</p>
                <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
                  <button type="button" onClick={() => onNavigate('doctor-profile', doc.id)} className="th-btn th-btn-secondary" style={{ flex: 1 }}>
                    Profile
                  </button>
                  <button type="button" onClick={() => onNavigate('appointments', doc.id)} className="th-btn th-btn-primary" style={{ flex: 1 }}>
                    Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Patient Stories (Unique Photos) */}
      <section className="th-section" style={{ background: 'color-mix(in srgb, var(--th-primary) 4%, var(--th-bg))' }}>
        <div className="th-container">
          <div className="th-section-header th-center">
            <span className="th-eyebrow">Patient Stories (Sample Data)</span>
            <h2 className="th-section-title">Real Journeys of Recovery</h2>
          </div>
          <div className="th-grid-2">
            {APEX_PATIENT_STORIES.map((st) => (
              <div key={st.name} className="th-card" style={{ display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap' }}>
                <img src={st.image} alt={st.name} style={{ width: 140, height: 140, borderRadius: 12, objectFit: 'cover' }} loading="lazy" />
                <div style={{ flex: 1, minWidth: 200 }}>
                  <span className="th-tag">{st.department} · {st.city}</span>
                  <p style={{ fontSize: '0.94rem', margin: '10px 0' }}>“{st.quote}”</p>
                  <strong style={{ fontSize: '0.86rem' }}>{st.name}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQs */}
      <section className="th-section">
        <div className="th-container">
          <div className="th-section-header th-center">
            <span className="th-eyebrow">Quick Answers</span>
            <h2 className="th-section-title">Frequently Asked Questions</h2>
          </div>
          <div className="th-faq-list">
            {faqs.map((f, idx) => (
              <div key={f.q} className="th-faq-item">
                <button type="button" className="th-faq-trigger" onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                  <span>{f.q}</span><span>{openFaq === idx ? '−' : '+'}</span>
                </button>
                {openFaq === idx && <div className="th-faq-body">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
