import React, { useMemo, useState } from 'react';
import {
  APEX_DEPARTMENTS,
  APEX_DOCTORS,
  APEX_HEALTH_PACKAGES,
  APEX_LOCATIONS,
  ApexPageId,
} from './apexData';

interface ApexShellProps {
  brandName: string;
  activePage: ApexPageId;
  onNavigate: (page: ApexPageId, payload?: string) => void;
  children: React.ReactNode;
}

const PAGE_LABELS: Record<ApexPageId, string> = {
  home: 'Home',
  about: 'About Hospital',
  specialties: 'Specialties',
  'specialty-detail': 'Specialty Detail',
  'find-doctor': 'Find a Doctor',
  'doctor-profile': 'Doctor Profile',
  appointments: 'Book Appointment',
  'virtual-visits': 'Video Consultation',
  'health-packages': 'Health Packages',
  myhealth: 'Patient Portal & Prism Timeline',
  international: 'International Patients',
  'emergency-contact': 'Emergency & Contact',
};

const MENU_TABS: { id: ApexPageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'specialties', label: 'Specialties' },
  { id: 'find-doctor', label: 'Find a Doctor' },
  { id: 'appointments', label: 'Book Appointment' },
  { id: 'virtual-visits', label: 'Video Consult' },
  { id: 'health-packages', label: 'Health Packages' },
  { id: 'myhealth', label: 'Patient Portal (Prism)' },
  { id: 'international', label: 'International' },
  { id: 'emergency-contact', label: 'Emergency & Contact' },
];

export const ApexShell: React.FC<ApexShellProps> = ({
  brandName,
  activePage,
  onNavigate,
  children,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const searchResults = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return [];
    const results: { label: string; kind: string; page: ApexPageId; payload?: string }[] = [];
    APEX_DOCTORS.forEach((d) => {
      if (d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q)) {
        results.push({ label: `${d.name} (${d.specialty})`, kind: 'Doctor', page: 'doctor-profile', payload: d.id });
      }
    });
    APEX_DEPARTMENTS.forEach((dept) => {
      if (dept.name.toLowerCase().includes(q)) {
        results.push({ label: dept.name, kind: 'Specialty', page: 'specialty-detail', payload: dept.id });
      }
    });
    APEX_HEALTH_PACKAGES.forEach((pkg) => {
      if (pkg.name.toLowerCase().includes(q)) {
        results.push({ label: `${pkg.name} (${pkg.priceInr})`, kind: 'Package', page: 'health-packages' });
      }
    });
    APEX_LOCATIONS.forEach((loc) => {
      if (loc.name.toLowerCase().includes(q) || loc.city.toLowerCase().includes(q)) {
        results.push({ label: loc.name, kind: 'Location', page: 'emergency-contact' });
      }
    });
    return results.slice(0, 8);
  }, [searchTerm]);

  return (
    <div className="th-apex">
      {/* Utility Bar: Emergency & Appointment Numbers + Book CTA */}
      <div className="th-apex-utility">
        <div className="th-apex-utility-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => onNavigate('emergency-contact')}
              className="th-apex-emergency-pill"
              style={{ border: 'none', cursor: 'pointer' }}
            >
              24/7 Emergency: 1066
            </button>
            <span>Appointments: <strong>+91 80 4000 1066</strong> (Sample)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              onClick={() => onNavigate('myhealth')}
              style={{ background: 'none', border: 'none', color: '#e2e8f0', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600 }}
            >
              Prism Health Timeline
            </button>
            <button
              type="button"
              onClick={() => onNavigate('appointments')}
              className="th-btn th-btn-primary"
              style={{ padding: '4px 12px', fontSize: '0.76rem' }}
            >
              Book Appointment
            </button>
          </div>
        </div>
      </div>

      {/* 12-Page Navigation Strip */}
      <div className="th-apex-submenu">
        <div className="th-apex-submenu-inner">
          {MENU_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              className={`th-apex-subtab ${
                activePage === tab.id ||
                (tab.id === 'specialties' && activePage === 'specialty-detail') ||
                (tab.id === 'find-doctor' && activePage === 'doctor-profile')
                  ? 'is-active'
                  : ''
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Breadcrumbs & Site Search */}
      <div className="th-apex-searchbar">
        <div className="th-apex-searchbar-inner">
          <nav className="th-apex-breadcrumbs" aria-label="Breadcrumb">
            <button type="button" onClick={() => onNavigate('home')}>
              {brandName}
            </button>
            {activePage !== 'home' && (
              <>
                <span>/</span>
                <span>{PAGE_LABELS[activePage]}</span>
              </>
            )}
          </nav>

          <div className="th-apex-search-box">
            <input
              type="text"
              className="th-input"
              style={{ padding: '7px 12px', fontSize: '0.84rem' }}
              placeholder="Search doctors, specialties, health packages..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm.trim() && (
              <div className="th-apex-search-results">
                {searchResults.length === 0 ? (
                  <div style={{ padding: '12px 14px', fontSize: '0.82rem', color: 'var(--th-muted)' }}>
                    No results for “{searchTerm}”.
                  </div>
                ) : (
                  searchResults.map((r, i) => (
                    <button
                      key={i}
                      type="button"
                      className="th-apex-search-item"
                      onClick={() => {
                        onNavigate(r.page, r.payload);
                        setSearchTerm('');
                      }}
                    >
                      <span>{r.label}</span>
                      <span className="th-tag">{r.kind}</span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div>{children}</div>

      {/* Footer */}
      <footer className="th-footer">
        <div className="th-container">
          <div className="th-footer-grid">
            <div>
              <h4>{brandName}</h4>
              <p style={{ color: '#94a3b8', fontSize: '0.86rem', marginBottom: 10 }}>
                Demo multispecialty hospital website. All doctors, prices, reviews, and accreditations are sample data.
              </p>
              <div style={{ fontSize: '0.82rem', color: '#cbd5e1' }}>
                Emergency: 1066 · Helpline: +91 80 4000 1066
              </div>
            </div>
            <div>
              <h4>Clinical Care</h4>
              <ul className="th-footer-links">
                <li><a href="#specialties" onClick={(e) => { e.preventDefault(); onNavigate('specialties'); }}>All Specialties</a></li>
                <li><a href="#find-doctor" onClick={(e) => { e.preventDefault(); onNavigate('find-doctor'); }}>Find a Doctor</a></li>
                <li><a href="#appointments" onClick={(e) => { e.preventDefault(); onNavigate('appointments'); }}>Book Appointment</a></li>
                <li><a href="#video" onClick={(e) => { e.preventDefault(); onNavigate('virtual-visits'); }}>Video Consultation</a></li>
              </ul>
            </div>
            <div>
              <h4>Packages &amp; Portal</h4>
              <ul className="th-footer-links">
                <li><a href="#packages" onClick={(e) => { e.preventDefault(); onNavigate('health-packages'); }}>Health Packages</a></li>
                <li><a href="#myhealth" onClick={(e) => { e.preventDefault(); onNavigate('myhealth'); }}>Patient Portal &amp; Prism Timeline</a></li>
                <li><a href="#international" onClick={(e) => { e.preventDefault(); onNavigate('international'); }}>International Patients</a></li>
              </ul>
            </div>
            <div>
              <h4>Hospital</h4>
              <ul className="th-footer-links">
                <li><a href="#about" onClick={(e) => { e.preventDefault(); onNavigate('about'); }}>About &amp; Accreditations</a></li>
                <li><a href="#emergency" onClick={(e) => { e.preventDefault(); onNavigate('emergency-contact'); }}>Emergency &amp; Locations</a></li>
              </ul>
            </div>
          </div>
          <div className="th-footer-bottom">
            <span>© {new Date().getFullYear()} {brandName}. Sample Healthcare Demo — Collects no real patient data.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
