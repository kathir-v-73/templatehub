import React, { useMemo, useState } from 'react';
import {
  APEX_DEPARTMENTS,
  APEX_DOCTORS,
  APEX_LIBRARY_ARTICLES,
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
  'find-doctor': 'Find a Doctor',
  'doctor-profile': 'Doctor Profile',
  locations: 'Locations',
  departments: 'Departments',
  appointments: 'Appointments',
  'virtual-visits': 'Virtual Visits',
  'second-opinion': 'Virtual Second Opinion',
  'urgent-care': 'Express & Urgent Care',
  myhealth: 'Apex MyHealth',
  'patients-visitors': 'Patients & Visitors',
  'billing-insurance': 'Billing & Insurance',
  'health-library': 'Health Library',
  'blog-podcasts': 'Blog & Podcasts',
  giving: 'Giving',
  careers: 'Careers',
  'help-contact': 'Help & Contact',
  'legal-reference': 'Privacy & Design Reference',
};

const MENU_TABS: { id: ApexPageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'find-doctor', label: 'Find a Doctor' },
  { id: 'locations', label: 'Locations' },
  { id: 'departments', label: 'Departments' },
  { id: 'appointments', label: 'Appointments' },
  { id: 'virtual-visits', label: 'Virtual Visits' },
  { id: 'second-opinion', label: '2nd Opinion' },
  { id: 'urgent-care', label: 'Urgent Care' },
  { id: 'myhealth', label: 'MyHealth Portal' },
  { id: 'patients-visitors', label: 'Patients & Visitors' },
  { id: 'billing-insurance', label: 'Billing' },
  { id: 'health-library', label: 'Health Library' },
  { id: 'blog-podcasts', label: 'Blog & Podcasts' },
  { id: 'giving', label: 'Giving' },
  { id: 'careers', label: 'Careers' },
  { id: 'help-contact', label: 'Help' },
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
        results.push({ label: dept.name, kind: 'Department', page: 'departments', payload: dept.id });
      }
    });
    APEX_LOCATIONS.forEach((loc) => {
      if (loc.name.toLowerCase().includes(q) || loc.city.toLowerCase().includes(q)) {
        results.push({ label: loc.name, kind: 'Location', page: 'locations', payload: loc.id });
      }
    });
    APEX_LIBRARY_ARTICLES.forEach((art) => {
      if (art.title.toLowerCase().includes(q)) {
        results.push({ label: art.title, kind: 'Health Library', page: 'health-library', payload: art.id });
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
            <span className="th-apex-emergency-pill">Emergency: 911</span>
            <span>Appointments: <strong>1-800-555-0199</strong></span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              onClick={() => onNavigate('myhealth')}
              style={{ background: 'none', border: 'none', color: '#e2e8f0', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600 }}
            >
              MyHealth Portal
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

      {/* Inner Pages Submenu */}
      <div className="th-apex-submenu">
        <div className="th-apex-submenu-inner">
          {MENU_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              className={`th-apex-subtab ${activePage === tab.id ? 'is-active' : ''}`}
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
              placeholder="Search doctors, departments, locations, library..."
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

      {/* Active Inner Page */}
      <div>{children}</div>

      {/* Common Footer */}
      <footer className="th-footer">
        <div className="th-container">
          <div className="th-footer-grid">
            <div>
              <h4>{brandName}</h4>
              <p style={{ color: '#94a3b8', fontSize: '0.86rem', marginBottom: 10 }}>
                24/7 multispecialty care, research, and virtual health services.
              </p>
              <div style={{ fontSize: '0.82rem', color: '#cbd5e1' }}>
                Emergency: 911 · Appointments: 1-800-555-0199
              </div>
            </div>
            <div>
              <h4>Patient Care</h4>
              <ul className="th-footer-links">
                <li><a href="#find-doctor" onClick={(e) => { e.preventDefault(); onNavigate('find-doctor'); }}>Find a Doctor</a></li>
                <li><a href="#locations" onClick={(e) => { e.preventDefault(); onNavigate('locations'); }}>Locations &amp; Parking</a></li>
                <li><a href="#appointments" onClick={(e) => { e.preventDefault(); onNavigate('appointments'); }}>Appointments</a></li>
                <li><a href="#urgent-care" onClick={(e) => { e.preventDefault(); onNavigate('urgent-care'); }}>Express &amp; Urgent Care</a></li>
              </ul>
            </div>
            <div>
              <h4>Services &amp; Portals</h4>
              <ul className="th-footer-links">
                <li><a href="#myhealth" onClick={(e) => { e.preventDefault(); onNavigate('myhealth'); }}>Apex MyHealth</a></li>
                <li><a href="#virtual-visits" onClick={(e) => { e.preventDefault(); onNavigate('virtual-visits'); }}>Virtual Visits</a></li>
                <li><a href="#second-opinion" onClick={(e) => { e.preventDefault(); onNavigate('second-opinion'); }}>Virtual Second Opinion</a></li>
                <li><a href="#billing" onClick={(e) => { e.preventDefault(); onNavigate('billing-insurance'); }}>Billing &amp; Insurance</a></li>
              </ul>
            </div>
            <div>
              <h4>About &amp; Legal</h4>
              <ul className="th-footer-links">
                <li><a href="#health-library" onClick={(e) => { e.preventDefault(); onNavigate('health-library'); }}>Health Library</a></li>
                <li><a href="#giving" onClick={(e) => { e.preventDefault(); onNavigate('giving'); }}>Giving</a></li>
                <li><a href="#careers" onClick={(e) => { e.preventDefault(); onNavigate('careers'); }}>Careers</a></li>
                <li><a href="#legal" onClick={(e) => { e.preventDefault(); onNavigate('legal-reference'); }}>Privacy, Terms &amp; Design Reference</a></li>
              </ul>
            </div>
          </div>
          <div className="th-footer-bottom">
            <span>© {new Date().getFullYear()} {brandName}. Demo Healthcare Template.</span>
            <button
              type="button"
              onClick={() => onNavigate('legal-reference')}
              style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '0.82rem', textDecoration: 'underline' }}
            >
              Design Reference &amp; Disclosures
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
