import React, { useState } from 'react';
import { APEX_DEPARTMENTS, APEX_DOCTORS, ApexPageId } from '../apexData';
import { T1_IMAGES } from '../apexImages';

interface ApexAboutAndSpecialtiesProps {
  page: 'about' | 'specialties' | 'specialty-detail';
  selectedDeptId?: string;
  onNavigate: (page: ApexPageId, payload?: string) => void;
}

export const ApexAboutAndSpecialties: React.FC<ApexAboutAndSpecialtiesProps> = ({
  page,
  selectedDeptId,
  onNavigate,
}) => {
  const [search, setSearch] = useState('');

  if (page === 'about') {
    const facilities = [
      { title: 'Main Atrium & Reception', img: T1_IMAGES.reception, desc: '24/7 digital check-in desks and dedicated patient relations.' },
      { title: 'Private & ICU Wards', img: T1_IMAGES.ward, desc: '1,200+ beds with HEPA air filtration and family suites (Sample Data).' },
      { title: 'Modular Operation Theatres', img: T1_IMAGES.operationTheatre, desc: '22 laminar-flow robotic & cardiac surgical theatres.' },
      { title: 'NABL Diagnostic Lab', img: T1_IMAGES.diagnosticLab, desc: 'Automated pathology & molecular genetics with 6-hour reports.' },
      { title: '24/7 ACLS Ambulance Fleet', img: T1_IMAGES.ambulance, desc: 'GPS-dispatched mobile ICUs connected to ER trauma bays.' },
      { title: 'Compassionate Nursing Care', img: T1_IMAGES.nursingCare, desc: '1:2 ICU nurse ratio and bilingual bedside coordinators.' },
    ];

    return (
      <section className="th-section">
        <div className="th-container" style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          <div className="th-grid-2" style={{ alignItems: 'center' }}>
            <div>
              <span className="th-eyebrow">About {`Apex Medical Center`}</span>
              <h1 className="th-section-title">Clinical Excellence Since 1998 (Sample Story)</h1>
              <p style={{ color: 'var(--th-muted)', lineHeight: 1.7, marginBottom: 14 }}>
                Founded to make quaternary cardiac, neuro, and oncology care accessible without compromise, Apex Medical Center operates flagship hospitals across Bengaluru and Chennai.
              </p>
              <p style={{ color: 'var(--th-muted)', lineHeight: 1.7 }}>
                <strong>Mission:</strong> Deliver ethical, transparent, evidence-based medicine supported by continuous clinical research and digital health records.
              </p>
            </div>
            <div className="th-card" style={{ padding: 28 }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 12 }}>Accreditations (Sample Data)</h2>
              <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 8, color: 'var(--th-muted)' }}>
                <li><strong>NABH Accredited Hospital</strong> — Patient safety &amp; clinical quality (Sample)</li>
                <li><strong>JCI International Gold Seal</strong> — Global surgical &amp; infection protocols (Sample)</li>
                <li><strong>NABL Certified Central Lab</strong> — ISO 15189 diagnostic accuracy (Sample)</li>
                <li><strong>Green OT Platinum</strong> — Eco-safe anesthesia &amp; sterilization (Sample)</li>
              </ul>
            </div>
          </div>

          <div>
            <h2 className="th-section-title" style={{ marginBottom: 20 }}>Hospital Facilities &amp; Infrastructure</h2>
            <div className="th-grid-3">
              {facilities.map((f) => (
                <div key={f.title} className="th-card" style={{ padding: 0, overflow: 'hidden' }}>
                  <img src={f.img} alt={f.title} style={{ width: '100%', height: 180, objectFit: 'cover' }} loading="lazy" />
                  <div style={{ padding: 18 }}>
                    <h3 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: 6 }}>{f.title}</h3>
                    <p style={{ fontSize: '0.86rem', color: 'var(--th-muted)' }}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (page === 'specialty-detail') {
    const dept = APEX_DEPARTMENTS.find((d) => d.id === selectedDeptId) || APEX_DEPARTMENTS[0];
    const deptDocs = APEX_DOCTORS.filter((doc) => doc.departmentId === dept.id);
    return (
      <section className="th-section">
        <div className="th-container" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <button type="button" onClick={() => onNavigate('specialties')} className="th-btn th-btn-secondary" style={{ alignSelf: 'flex-start' }}>
            ← All Specialties
          </button>

          <div className="th-card" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="th-grid-2" style={{ gap: 0 }}>
              <img src={dept.image} alt={dept.name} style={{ width: '100%', height: '100%', minHeight: 280, objectFit: 'cover' }} />
              <div style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <span className="th-tag">Center of Excellence</span>
                <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>{dept.name}</h1>
                <p style={{ color: 'var(--th-muted)' }}>{dept.summary}</p>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Helpline: {dept.phone} (Sample)</div>
                <button type="button" onClick={() => onNavigate('appointments')} className="th-btn th-btn-primary" style={{ alignSelf: 'flex-start', marginTop: 8 }}>
                  Book {dept.name} Appointment
                </button>
              </div>
            </div>
          </div>

          <div className="th-grid-2">
            <div className="th-card">
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 12 }}>Conditions Treated</h2>
              <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--th-muted)', display: 'flex', flexDirection: 'column', gap: 6 }}>
                {dept.conditions.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
            <div className="th-card">
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 12 }}>Procedures &amp; Treatments</h2>
              <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--th-muted)', display: 'flex', flexDirection: 'column', gap: 6 }}>
                {dept.treatments.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </div>

          {deptDocs.length > 0 && (
            <div>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: 14 }}>Specialists in {dept.name}</h2>
              <div className="th-grid-3">
                {deptDocs.map((d) => (
                  <div key={d.id} className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <img src={d.image} alt={d.name} className="th-apex-avatar" />
                      <div>
                        <strong>{d.name}</strong>
                        <div style={{ fontSize: '0.8rem', color: 'var(--th-muted)' }}>{d.credentials}</div>
                      </div>
                    </div>
                    <button type="button" onClick={() => onNavigate('doctor-profile', d.id)} className="th-btn th-btn-secondary">
                      View Doctor Profile
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="th-card">
            <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 10 }}>Department FAQs</h2>
            {dept.faqs.map((f) => (
              <div key={f.q}>
                <strong>{f.q}</strong>
                <p style={{ color: 'var(--th-muted)', fontSize: '0.9rem', marginTop: 4 }}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const filtered = APEX_DEPARTMENTS.filter((d) =>
    !search.trim() || d.name.toLowerCase().includes(search.toLowerCase()) || d.summary.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="th-section">
      <div className="th-container">
        <div className="th-section-header">
          <span className="th-eyebrow">All Clinical Institutes</span>
          <h1 className="th-section-title">Specialties &amp; Departments</h1>
          <p className="th-section-subtitle">Search any specialty to view conditions treated, procedures, and specialists.</p>
        </div>
        <div className="th-filter-bar">
          <input className="th-input" style={{ maxWidth: 340 }} placeholder="Search specialty (e.g. Cardiology, Ortho)..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="th-grid-4">
          {filtered.map((dept) => (
            <div key={dept.id} className="th-card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <img src={dept.image} alt={dept.name} style={{ width: '100%', height: 150, objectFit: 'cover' }} loading="lazy" />
              <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                <h3 style={{ fontSize: '1.08rem', fontWeight: 700 }}>{dept.name}</h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--th-muted)' }}>{dept.summary}</p>
                <button type="button" onClick={() => onNavigate('specialty-detail', dept.id)} className="th-btn th-btn-secondary" style={{ marginTop: 'auto' }}>
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
