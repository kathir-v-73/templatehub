import React, { useMemo, useState } from 'react';
import {
  SURYA_DOCTORS,
  SURYA_SPECIALTIES,
  SuryaPageId,
} from '../suryaData';
import { T2_IMAGES } from '../suryaImages';

interface NavProps {
  onNavigate: (page: SuryaPageId, id?: string) => void;
}

export const SuryaAboutPage: React.FC<NavProps> = ({ onNavigate }) => {
  const facilities = [
    { title: 'Main Clinical Tower', img: T2_IMAGES.heroBuilding, desc: 'Multi-wing tertiary care complex with dedicated trauma elevator shafts (Sample).' },
    { title: 'Digital Reception & Triage', img: T2_IMAGES.reception, desc: 'QR-assisted check-in and multilingual helpdesks for English, Tamil, and Hindi.' },
    { title: 'Negative-Pressure ICU Wards', img: T2_IMAGES.ward, desc: 'HEPA-filtered intensive care cubicles with central telemetry monitoring.' },
    { title: 'Modular Robotic OT Suites', img: T2_IMAGES.operationTheatre, desc: 'Class-100 laminar airflow theatres equipped for cardiac & neuro microsurgery.' },
    { title: '24×7 NABL-Model Diagnostic Lab', img: T2_IMAGES.diagnosticLab, desc: 'Automated haematology, molecular PCR, and 3-Tesla MRI workflows (Sample).' },
    { title: 'Dedicated Nursing Command', img: T2_IMAGES.nursingCare, desc: '1:1 ICU nurse-to-patient staffing protocol across critical care units.' },
  ];

  return (
    <div style={{ maxWidth: 1120, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
      <section style={{ background: '#FFFFFF', borderRadius: 14, border: '1px solid #E2E8F0', padding: 24 }}>
        <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#0D9488' }}>ABOUT SURYAMED · SAMPLE DATA</span>
        <h1 style={{ margin: '6px 0 10px', fontSize: '1.8rem', fontWeight: 800 }}>Clinical Precision, Built Around Indian Families</h1>
        <p style={{ color: '#475569', lineHeight: 1.7, margin: 0 }}>
          SuryaMed Super Speciality is a demonstration hospital network spanning Chennai, Bengaluru, and Hyderabad. Our mission is to unite
          real-time clinical coordination, transparent package pricing, and accessible care in English, Tamil, and Hindi.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
          {['NABH Model Accredited (Sample)', 'JCI Clinical Safety Standards (Sample)', 'NABL Lab Quality (Sample)'].map((acc) => (
            <span
              key={acc}
              style={{
                background: '#ECFDF5',
                color: '#065F46',
                border: '1px solid #A7F3D0',
                borderRadius: 999,
                padding: '6px 12px',
                fontSize: '0.78rem',
                fontWeight: 700,
              }}
            >
              ✓ {acc}
            </span>
          ))}
        </div>
      </section>

      <section>
        <h2 style={{ margin: '0 0 14px', fontSize: '1.35rem', fontWeight: 800 }}>Hospital Facilities & Infrastructure</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: 16 }}>
          {facilities.map((fac) => (
            <div key={fac.title} style={{ background: '#FFFFFF', borderRadius: 12, border: '1px solid #E2E8F0', overflow: 'hidden' }}>
              <img src={fac.img} alt={fac.title} style={{ width: '100%', height: 170, objectFit: 'cover' }} />
              <div style={{ padding: 14 }}>
                <h3 style={{ margin: '0 0 6px', fontSize: '1rem', fontWeight: 800 }}>{fac.title}</h3>
                <p style={{ margin: 0, fontSize: '0.82rem', color: '#475569', lineHeight: 1.5 }}>{fac.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div style={{ display: 'flex', gap: 10 }}>
        <button
          type="button"
          onClick={() => onNavigate('doctors')}
          style={{ background: '#0D9488', color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '10px 18px', fontWeight: 700, cursor: 'pointer' }}
        >
          Meet Our Specialists
        </button>
        <button
          type="button"
          onClick={() => onNavigate('appointments')}
          style={{ background: '#0F172A', color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '10px 18px', fontWeight: 700, cursor: 'pointer' }}
        >
          Book an Appointment
        </button>
      </div>
    </div>
  );
};

export const SuryaSpecialtiesPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [search, setSearch] = useState('');
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return SURYA_SPECIALTIES;
    return SURYA_SPECIALTIES.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.tagline.toLowerCase().includes(q) ||
        s.conditions.some((c) => c.toLowerCase().includes(q))
    );
  }, [search]);

  return (
    <div style={{ maxWidth: 1120, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.65rem', fontWeight: 800 }}>Clinical Specialties (Sample)</h1>
          <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: '#475569' }}>Search all 8 departments, conditions, and procedures.</p>
        </div>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter by specialty or condition..."
          style={{ padding: '9px 14px', borderRadius: 8, border: '1px solid #CBD5E1', minWidth: 260, fontSize: '0.85rem' }}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
        {filtered.map((sp) => (
          <div key={sp.id} style={{ background: '#FFFFFF', borderRadius: 12, border: '1px solid #E2E8F0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <img src={sp.image} alt={sp.name} style={{ width: '100%', height: 155, objectFit: 'cover' }} />
            <div style={{ padding: 16, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
              <div>
                <h2 style={{ margin: '0 0 6px', fontSize: '1.05rem', fontWeight: 800 }}>{sp.name}</h2>
                <p style={{ margin: '0 0 8px', fontSize: '0.82rem', color: '#475569' }}>{sp.tagline}</p>
                <div style={{ fontSize: '0.74rem', color: '#0D9488', fontWeight: 700 }}>{sp.opdHours}</div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('specialty-detail', sp.id)}
                style={{ background: '#0F172A', color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 12px', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}
              >
                View Department Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const SuryaSpecialtyDetailPage: React.FC<{
  specialtyId: string;
  onNavigate: (page: SuryaPageId, id?: string) => void;
}> = ({ specialtyId, onNavigate }) => {
  const sp = SURYA_SPECIALTIES.find((s) => s.id === specialtyId) || SURYA_SPECIALTIES[0];
  const deptDoctors = SURYA_DOCTORS.filter((d) => d.specialtyId === sp.id);

  return (
    <div style={{ maxWidth: 1120, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
      <section style={{ background: '#FFFFFF', borderRadius: 14, border: '1px solid #E2E8F0', overflow: 'hidden', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
        <img src={sp.image} alt={sp.name} style={{ width: '100%', height: '100%', minHeight: 240, objectFit: 'cover' }} />
        <div style={{ padding: 24 }}>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0D9488' }}>CENTRE OF EXCELLENCE · SAMPLE DATA</span>
          <h1 style={{ margin: '6px 0 10px', fontSize: '1.75rem', fontWeight: 800 }}>{sp.name}</h1>
          <p style={{ color: '#475569', lineHeight: 1.6 }}>{sp.tagline}</p>
          <div style={{ fontSize: '0.82rem', color: '#064E3B', fontWeight: 700, marginBottom: 16 }}>OPD Hours: {sp.opdHours}</div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => onNavigate('appointments')}
              style={{ background: '#0D9488', color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '10px 16px', fontWeight: 700, cursor: 'pointer' }}
            >
              Book Department OPD
            </button>
            <button
              type="button"
              onClick={() => onNavigate('specialties')}
              style={{ background: '#F1F5F9', color: '#0F172A', border: '1px solid #CBD5E1', borderRadius: 8, padding: '10px 16px', fontWeight: 700, cursor: 'pointer' }}
            >
              All Specialties
            </button>
          </div>
        </div>
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
        <div style={{ background: '#FFFFFF', borderRadius: 12, border: '1px solid #E2E8F0', padding: 20 }}>
          <h2 style={{ margin: '0 0 10px', fontSize: '1.1rem', fontWeight: 800 }}>Conditions Treated</h2>
          <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.8, color: '#334155', fontSize: '0.88rem' }}>
            {sp.conditions.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div style={{ background: '#FFFFFF', borderRadius: 12, border: '1px solid #E2E8F0', padding: 20 }}>
          <h2 style={{ margin: '0 0 10px', fontSize: '1.1rem', fontWeight: 800 }}>Key Procedures & Treatments</h2>
          <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.8, color: '#334155', fontSize: '0.88rem' }}>
            {sp.treatments.map((tr) => (
              <li key={tr}>{tr}</li>
            ))}
          </ul>
        </div>
      </div>

      {deptDoctors.length > 0 && (
        <section>
          <h2 style={{ margin: '0 0 12px', fontSize: '1.25rem', fontWeight: 800 }}>Department Specialists (Sample)</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
            {deptDoctors.map((d) => (
              <div key={d.id} style={{ background: '#FFFFFF', borderRadius: 12, border: '1px solid #E2E8F0', padding: 16, display: 'flex', gap: 12, alignItems: 'center' }}>
                <img src={d.photo} alt={d.name} style={{ width: 64, height: 64, borderRadius: 10, objectFit: 'cover' }} />
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.96rem' }}>{d.name}</div>
                  <div style={{ fontSize: '0.78rem', color: '#475569' }}>{d.qualifications}</div>
                  <button
                    type="button"
                    onClick={() => onNavigate('doctor-profile', d.id)}
                    style={{ marginTop: 6, background: 'none', border: 'none', padding: 0, color: '#0D9488', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}
                  >
                    View Profile →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section style={{ background: '#FFFFFF', borderRadius: 12, border: '1px solid #E2E8F0', padding: 20 }}>
        <h2 style={{ margin: '0 0 10px', fontSize: '1.15rem', fontWeight: 800 }}>Department FAQs</h2>
        {sp.faqs.map((f) => (
          <div key={f.q} style={{ marginBottom: 10 }}>
            <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{f.q}</div>
            <div style={{ fontSize: '0.83rem', color: '#475569' }}>{f.a}</div>
          </div>
        ))}
      </section>
    </div>
  );
};

export const SuryaDoctorsPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [search, setSearch] = useState('');
  const [specFilter, setSpecFilter] = useState('all');
  const [langFilter, setLangFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'rating' | 'exp'>('rating');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SURYA_DOCTORS.filter((d) => {
      if (specFilter !== 'all' && d.specialtyId !== specFilter) return false;
      if (langFilter !== 'all' && !d.languages.includes(langFilter)) return false;
      if (q && !d.name.toLowerCase().includes(q) && !d.specialty.toLowerCase().includes(q) && !d.campus.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    }).sort((a, b) => (sortBy === 'rating' ? b.rating - a.rating : b.experienceYears - a.experienceYears));
  }, [search, specFilter, langFilter, sortBy]);

  return (
    <div style={{ maxWidth: 1120, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <h1 style={{ margin: 0, fontSize: '1.65rem', fontWeight: 800 }}>Find a Doctor (Sample Directory)</h1>
        <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: '#475569' }}>Filter by specialty, spoken language (English / Tamil / Hindi), or sort by experience.</p>
      </div>

      <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 12, padding: 14, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search doctor or campus..."
          style={{ flex: '1 1 200px', padding: '8px 12px', borderRadius: 8, border: '1px solid #CBD5E1', fontSize: '0.84rem' }}
        />
        <select value={specFilter} onChange={(e) => setSpecFilter(e.target.value)} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #CBD5E1', fontSize: '0.84rem' }}>
          <option value="all">All Specialties</option>
          {SURYA_SPECIALTIES.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
        <select value={langFilter} onChange={(e) => setLangFilter(e.target.value)} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #CBD5E1', fontSize: '0.84rem' }}>
          <option value="all">All Languages</option>
          <option value="English">English</option>
          <option value="Tamil">Tamil</option>
          <option value="Hindi">Hindi</option>
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value as 'rating' | 'exp')} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #CBD5E1', fontSize: '0.84rem' }}>
          <option value="rating">Sort: Highest Rating</option>
          <option value="exp">Sort: Experience</option>
        </select>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
        {filtered.map((d) => (
          <div key={d.id} style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 12, padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <img src={d.photo} alt={d.name} style={{ width: 70, height: 70, borderRadius: 12, objectFit: 'cover' }} />
              <div>
                <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 800 }}>{d.name}</h2>
                <div style={{ fontSize: '0.8rem', color: '#0D9488', fontWeight: 700 }}>{d.specialty}</div>
                <div style={{ fontSize: '0.74rem', color: '#64748B' }}>{d.experienceYears} yrs · ★ {d.rating} ({d.reviewsCount} sample)</div>
              </div>
            </div>
            <div style={{ fontSize: '0.8rem', color: '#334155' }}>
              <div><strong>Campus:</strong> {d.campus}</div>
              <div><strong>Languages:</strong> {d.languages.join(', ')}</div>
              <div><strong>Fee:</strong> {d.consultationFee}</div>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
              <button
                type="button"
                onClick={() => onNavigate('doctor-profile', d.id)}
                style={{ flex: 1, background: '#F1F5F9', color: '#0F172A', border: '1px solid #CBD5E1', borderRadius: 8, padding: '8px 10px', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}
              >
                Profile
              </button>
              <button
                type="button"
                onClick={() => onNavigate('appointments', d.id)}
                style={{ flex: 1, background: '#0D9488', color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 10px', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}
              >
                Book Slot
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const SuryaDoctorProfilePage: React.FC<{
  doctorId: string;
  onNavigate: (page: SuryaPageId, id?: string) => void;
}> = ({ doctorId, onNavigate }) => {
  const doc = SURYA_DOCTORS.find((d) => d.id === doctorId) || SURYA_DOCTORS[0];

  return (
    <div style={{ maxWidth: 940, margin: '0 auto', background: '#FFFFFF', borderRadius: 14, border: '1px solid #E2E8F0', padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center' }}>
        <img src={doc.photo} alt={doc.name} style={{ width: 130, height: 130, borderRadius: 16, objectFit: 'cover' }} />
        <div style={{ flex: 1, minWidth: 240 }}>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0D9488' }}>SAMPLE DOCTOR PROFILE</span>
          <h1 style={{ margin: '4px 0', fontSize: '1.7rem', fontWeight: 800 }}>{doc.name}</h1>
          <div style={{ fontWeight: 700, color: '#0F172A', marginBottom: 6 }}>{doc.specialty} · {doc.qualifications}</div>
          <div style={{ fontSize: '0.84rem', color: '#475569' }}>
            {doc.experienceYears} Years Experience · ★ {doc.rating} ({doc.reviewsCount} sample reviews) · {doc.campus}
          </div>
        </div>
      </div>

      <p style={{ margin: 0, color: '#334155', lineHeight: 1.65 }}>{doc.bio}</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, background: '#F8FAFC', padding: 16, borderRadius: 10, border: '1px solid #E2E8F0' }}>
        <div><strong>OPD Timings:</strong><div style={{ fontSize: '0.84rem', color: '#475569' }}>{doc.timings}</div></div>
        <div><strong>Languages:</strong><div style={{ fontSize: '0.84rem', color: '#475569' }}>{doc.languages.join(', ')}</div></div>
        <div><strong>Consultation Fee:</strong><div style={{ fontSize: '0.84rem', color: '#064E3B', fontWeight: 700 }}>{doc.consultationFee}</div></div>
      </div>

      <div>
        <div style={{ fontWeight: 700, marginBottom: 8, fontSize: '0.9rem' }}>Available Today (Demo Slots)</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {doc.slots.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => onNavigate('appointments', doc.id)}
              style={{ background: '#ECFDF5', color: '#065F46', border: '1px solid #A7F3D0', borderRadius: 8, padding: '8px 14px', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}
            >
              {slot} · Book
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
