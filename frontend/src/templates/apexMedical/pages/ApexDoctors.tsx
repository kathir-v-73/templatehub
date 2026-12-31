import React, { useMemo, useState } from 'react';
import { APEX_DOCTORS, APEX_LOCATIONS, ApexDoctor, ApexPageId } from '../apexData';

interface ApexDoctorsProps {
  mode: 'find-doctor' | 'doctor-profile';
  selectedDoctorId?: string;
  onSelectDoctor: (doctorId: string) => void;
  onNavigate: (page: ApexPageId, payload?: string) => void;
}

export const ApexDoctors: React.FC<ApexDoctorsProps> = ({
  mode,
  selectedDoctorId,
  onSelectDoctor,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const [specialty, setSpecialty] = useState('All');
  const [locationId, setLocationId] = useState('All');
  const [minRating, setMinRating] = useState(0);
  const [language, setLanguage] = useState('All');
  const [gender, setGender] = useState('All');
  const [virtualOnly, setVirtualOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'rating' | 'name'>('rating');
  const [page, setPage] = useState(1);
  const perPage = 4;

  const specialties = ['All', ...Array.from(new Set(APEX_DOCTORS.map((d) => d.specialty)))];
  const languages = ['All', 'English', 'Spanish', 'Mandarin', 'Hindi', 'French'];

  const filtered = useMemo(() => {
    return APEX_DOCTORS.filter((d) => {
      if (query.trim()) {
        const q = query.toLowerCase();
        if (!d.name.toLowerCase().includes(q) && !d.specialty.toLowerCase().includes(q) && !d.bio.toLowerCase().includes(q)) {
          return false;
        }
      }
      if (specialty !== 'All' && d.specialty !== specialty) return false;
      if (locationId !== 'All' && d.locationId !== locationId) return false;
      if (d.rating < minRating) return false;
      if (language !== 'All' && !d.languages.includes(language)) return false;
      if (gender !== 'All' && d.gender !== gender) return false;
      if (virtualOnly && !d.virtualVisit) return false;
      return true;
    }).sort((a, b) => (sortBy === 'rating' ? b.rating - a.rating : a.name.localeCompare(b.name)));
  }, [query, specialty, locationId, minRating, language, gender, virtualOnly, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  if (mode === 'doctor-profile') {
    const doc: ApexDoctor =
      APEX_DOCTORS.find((d) => d.id === selectedDoctorId) || APEX_DOCTORS[0];

    return (
      <section className="th-section">
        <div className="th-container">
          <button
            type="button"
            onClick={() => onNavigate('find-doctor')}
            className="th-btn th-btn-secondary"
            style={{ marginBottom: 24, padding: '8px 14px', fontSize: '0.84rem' }}
          >
            ← Back to Find a Doctor
          </button>

          <div className="th-card" style={{ padding: 32 }}>
            <div className="th-grid-2" style={{ alignItems: 'start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
                  <img src={doc.image} alt={doc.name} style={{ width: 104, height: 104, borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--th-primary)' }} />
                  <div>
                    <span className="th-tag">{doc.specialty}</span>
                    <h1 style={{ fontSize: '1.9rem', fontWeight: 800, marginTop: 6 }}>
                      {doc.name}, {doc.credentials}
                    </h1>
                    <div style={{ fontSize: '0.9rem', color: '#f59e0b', marginTop: 4 }}>
                      ★ {doc.rating} ({doc.reviewCount} verified patient reviews)
                    </div>
                  </div>
                </div>
                <p style={{ color: 'var(--th-muted)' }}>{doc.bio}</p>
                <div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 8 }}>Education &amp; Qualifications</h3>
                  <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--th-muted)', fontSize: '0.9rem' }}>
                    {doc.qualifications.map((q) => (
                      <li key={q} style={{ marginBottom: 4 }}>{q}</li>
                    ))}
                  </ul>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  <span className="th-tag">Location: {doc.locationName}</span>
                  <span className="th-tag">Languages: {doc.languages.join(', ')}</span>
                  {doc.virtualVisit && <span className="th-tag">Virtual Visits Available</span>}
                </div>
              </div>

              <div className="th-card" style={{ background: 'color-mix(in srgb, var(--th-primary) 5%, var(--th-surface))' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 6 }}>Next Available Times</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--th-muted)', marginBottom: 16 }}>
                  {doc.nextAvailable} at {doc.locationName}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
                  {doc.availableTimes.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => onNavigate('appointments', doc.id)}
                      className="th-pill"
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('appointments', doc.id)}
                  className="th-btn th-btn-primary"
                  style={{ width: '100%' }}
                >
                  Book Appointment with {doc.name}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="th-section">
      <div className="th-container">
        <div className="th-section-header">
          <span className="th-eyebrow">Physician Directory</span>
          <h1 className="th-section-title">Find a Doctor</h1>
          <p className="th-section-subtitle">
            Search board-certified specialists by specialty, campus, language, rating, gender, or virtual visit availability.
          </p>
        </div>

        {/* Filters */}
        <div className="th-card" style={{ marginBottom: 24 }}>
          <div className="th-grid-4" style={{ gap: 12 }}>
            <input
              className="th-input"
              placeholder="Search name, specialty, keyword..."
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            />
            <select className="th-select" value={specialty} onChange={(e) => { setSpecialty(e.target.value); setPage(1); }}>
              {specialties.map((s) => <option key={s} value={s}>Specialty: {s}</option>)}
            </select>
            <select className="th-select" value={locationId} onChange={(e) => { setLocationId(e.target.value); setPage(1); }}>
              <option value="All">Location: All Campuses</option>
              {APEX_LOCATIONS.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
            </select>
            <select className="th-select" value={language} onChange={(e) => { setLanguage(e.target.value); setPage(1); }}>
              {languages.map((l) => <option key={l} value={l}>Language: {l}</option>)}
            </select>
            <select className="th-select" value={gender} onChange={(e) => { setGender(e.target.value); setPage(1); }}>
              <option value="All">Gender: Any</option>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
            </select>
            <select className="th-select" value={minRating} onChange={(e) => { setMinRating(Number(e.target.value)); setPage(1); }}>
              <option value={0}>Rating: Any</option>
              <option value={4.8}>4.8★ &amp; above</option>
              <option value={4.9}>4.9★ &amp; above</option>
            </select>
            <select className="th-select" value={sortBy} onChange={(e) => setSortBy(e.target.value as 'rating' | 'name')}>
              <option value="rating">Sort: Highest Rated</option>
              <option value="name">Sort: Name (A–Z)</option>
            </select>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', fontWeight: 600, cursor: 'pointer' }}>
              <input type="checkbox" checked={virtualOnly} onChange={(e) => { setVirtualOnly(e.target.checked); setPage(1); }} />
              Virtual Visits Only
            </label>
          </div>
        </div>

        {/* Results / Empty State */}
        {paged.length === 0 ? (
          <div className="th-apex-state-box">
            <strong>No physicians match your current filters.</strong>
            <p style={{ marginTop: 6, marginBottom: 14 }}>Try clearing a filter or broadening your search.</p>
            <button
              type="button"
              onClick={() => {
                setQuery(''); setSpecialty('All'); setLocationId('All'); setMinRating(0); setLanguage('All'); setGender('All'); setVirtualOnly(false);
              }}
              className="th-btn th-btn-secondary"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="th-grid-2">
            {paged.map((doc) => (
              <div key={doc.id} className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <img src={doc.image} alt={doc.name} className="th-apex-avatar" />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
                      <span className="th-tag">{doc.specialty}</span>
                      <span style={{ fontSize: '0.82rem', color: '#f59e0b', fontWeight: 700 }}>★ {doc.rating} ({doc.reviewCount})</span>
                    </div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 6 }}>{doc.name}, {doc.credentials}</h3>
                    <div style={{ fontSize: '0.82rem', color: 'var(--th-muted)' }}>{doc.locationName} · {doc.languages.join(', ')}</div>
                  </div>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--th-muted)' }}>{doc.bio}</p>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--th-primary)' }}>
                  Next Available: {doc.nextAvailable} {doc.virtualVisit ? '· Virtual Eligible' : ''}
                </div>
                <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
                  <button
                    type="button"
                    onClick={() => { onSelectDoctor(doc.id); onNavigate('doctor-profile', doc.id); }}
                    className="th-btn th-btn-secondary"
                    style={{ flex: 1 }}
                  >
                    Full Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('appointments', doc.id)}
                    className="th-btn th-btn-primary"
                    style={{ flex: 1 }}
                  >
                    Book Visit
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 28 }}>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPage(p)}
                className={`th-pill ${page === p ? 'is-active' : ''}`}
              >
                Page {p}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
