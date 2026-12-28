import React, { useMemo, useState } from 'react';
import {
  SURYA_DOCTORS,
  SURYA_LOCATIONS,
  SURYA_PACKAGES,
  SURYA_SPECIALTIES,
  SuryaPageId,
} from './suryaData';
import { SURYA_I18N, SURYA_LANG_LABELS, SuryaLang } from './suryaI18n';

interface SuryaShellProps {
  page: SuryaPageId;
  lang: SuryaLang;
  onLangChange: (lang: SuryaLang) => void;
  onNavigate: (page: SuryaPageId, id?: string) => void;
  children: React.ReactNode;
}

export const SuryaShell: React.FC<SuryaShellProps> = ({
  page,
  lang,
  onLangChange,
  onNavigate,
  children,
}) => {
  const t = SURYA_I18N[lang];
  const [query, setQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: SuryaPageId; label: string; badge?: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'specialties', label: t.nav.specialties },
    { id: 'doctors', label: t.nav.doctors },
    { id: 'appointments', label: t.nav.appointments },
    { id: 'video-consult', label: t.nav.videoConsult },
    { id: 'packages', label: t.nav.packages },
    { id: 'portal', label: t.nav.portal },
    { id: 'international', label: t.nav.international },
    { id: 'emergency', label: t.nav.emergency, badge: '1066' },
  ];

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const out: { title: string; kind: string; page: SuryaPageId; id?: string }[] = [];
    SURYA_SPECIALTIES.forEach((s) => {
      if (s.name.toLowerCase().includes(q) || s.tagline.toLowerCase().includes(q)) {
        out.push({ title: s.name, kind: 'Specialty', page: 'specialty-detail', id: s.id });
      }
    });
    SURYA_DOCTORS.forEach((d) => {
      if (d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q) || d.campus.toLowerCase().includes(q)) {
        out.push({ title: `${d.name} · ${d.specialty}`, kind: 'Doctor', page: 'doctor-profile', id: d.id });
      }
    });
    SURYA_PACKAGES.forEach((p) => {
      if (p.name.toLowerCase().includes(q)) {
        out.push({ title: `${p.name} (${p.priceInr})`, kind: 'Package', page: 'packages' });
      }
    });
    SURYA_LOCATIONS.forEach((l) => {
      if (l.name.toLowerCase().includes(q) || l.address.toLowerCase().includes(q)) {
        out.push({ title: l.name, kind: 'Campus', page: 'emergency' });
      }
    });
    return out.slice(0, 7);
  }, [query]);

  const activeLabel =
    navItems.find((n) => n.id === page)?.label ||
    (page === 'specialty-detail' ? t.nav.specialties : page === 'doctor-profile' ? t.nav.doctors : page);

  return (
    <div
      style={{
        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
        background: '#F0FDF4',
        color: '#0F172A',
        minHeight: '100vh',
      }}
    >
      {/* Top Emergency & Language Switcher Bar */}
      <div
        style={{
          background: '#064E3B',
          color: '#ECFDF5',
          padding: '8px 20px',
          fontSize: '0.78rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => onNavigate('emergency')}
            style={{
              background: '#DC2626',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: 999,
              padding: '4px 12px',
              fontWeight: 700,
              fontSize: '0.75rem',
              cursor: 'pointer',
            }}
          >
            {t.emergencyBadge}
          </button>
          <span style={{ opacity: 0.9 }}>{t.helplineLabel}</span>
          <span
            style={{
              background: 'rgba(255,255,255,0.12)',
              padding: '2px 8px',
              borderRadius: 6,
              fontSize: '0.72rem',
            }}
          >
            {t.sampleBanner}
          </span>
        </div>

        {/* Fortis-inspired Language Switcher: English / Tamil / Hindi */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }} role="group" aria-label="Language switcher">
          <span style={{ opacity: 0.85, fontSize: '0.74rem', marginRight: 4 }}>Language:</span>
          {(['en', 'ta', 'hi'] as SuryaLang[]).map((code) => {
            const active = lang === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => onLangChange(code)}
                style={{
                  background: active ? '#F59E0B' : 'rgba(255,255,255,0.12)',
                  color: active ? '#0F172A' : '#FFFFFF',
                  border: active ? '1px solid #F59E0B' : '1px solid rgba(255,255,255,0.2)',
                  borderRadius: 6,
                  padding: '4px 10px',
                  fontSize: '0.75rem',
                  fontWeight: active ? 700 : 500,
                  cursor: 'pointer',
                }}
              >
                {SURYA_LANG_LABELS[code]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dashboard Shell: Left Command Sidebar + Main Content */}
      <div style={{ display: 'flex', alignItems: 'stretch', flexWrap: 'wrap' }}>
        {/* Left Clinical Command Sidebar */}
        <aside
          style={{
            width: 256,
            flex: '0 0 256px',
            background: '#0F172A',
            color: '#E2E8F0',
            padding: '20px 14px',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            borderRight: '1px solid #1E293B',
          }}
          className="surya-sidebar"
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              style={{
                background: 'none',
                border: 'none',
                color: '#FFFFFF',
                textAlign: 'left',
                cursor: 'pointer',
                padding: 0,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 10,
                    background: 'linear-gradient(135deg, #0D9488, #059669)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: '1rem',
                  }}
                >
                  S+
                </span>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.96rem', lineHeight: 1.2 }}>{t.brandName}</div>
                  <div style={{ fontSize: '0.68rem', color: '#94A3B8' }}>Clinical Dashboard</div>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              style={{
                background: '#1E293B',
                color: '#E2E8F0',
                border: '1px solid #334155',
                borderRadius: 6,
                padding: '4px 8px',
                fontSize: '0.74rem',
                cursor: 'pointer',
              }}
            >
              Menu
            </button>
          </div>

          <nav
            aria-label="SuryaMed Navigation"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            {navItems.map((item) => {
              const isActive =
                page === item.id ||
                (item.id === 'specialties' && page === 'specialty-detail') ||
                (item.id === 'doctors' && page === 'doctor-profile');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileMenuOpen(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    textAlign: 'left',
                    padding: '9px 12px',
                    borderRadius: 8,
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '0.84rem',
                    fontWeight: isActive ? 700 : 500,
                    background: isActive ? '#0D9488' : 'transparent',
                    color: isActive ? '#FFFFFF' : '#CBD5E1',
                  }}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      style={{
                        background: '#DC2626',
                        color: '#FFFFFF',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        padding: '2px 6px',
                        borderRadius: 999,
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div
            style={{
              marginTop: 'auto',
              background: '#1E293B',
              border: '1px solid #334155',
              borderRadius: 10,
              padding: 12,
              fontSize: '0.76rem',
            }}
          >
            <div style={{ fontWeight: 700, color: '#5EEAD4', marginBottom: 4 }}>24×7 Ambulance Desk</div>
            <div style={{ color: '#CBD5E1', marginBottom: 8 }}>GPS-tracked ACLS dispatch (Simulated Demo)</div>
            <button
              type="button"
              onClick={() => onNavigate('appointments')}
              style={{
                width: '100%',
                background: '#F59E0B',
                color: '#0F172A',
                border: 'none',
                borderRadius: 7,
                padding: '8px 10px',
                fontWeight: 700,
                fontSize: '0.8rem',
                cursor: 'pointer',
              }}
            >
              {t.bookAppointment}
            </button>
          </div>
        </aside>

        {/* Main Workspace */}
        <div style={{ flex: '1 1 320px', minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          {/* Search & Quick Action Header */}
          <header
            style={{
              background: '#FFFFFF',
              borderBottom: '1px solid #E2E8F0',
              padding: '12px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
              position: 'relative',
            }}
          >
            <div style={{ flex: '1 1 280px', maxWidth: 520, position: 'relative' }}>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                style={{
                  width: '100%',
                  padding: '9px 14px',
                  borderRadius: 8,
                  border: '1px solid #CBD5E1',
                  fontSize: '0.86rem',
                  background: '#F8FAFC',
                  color: '#0F172A',
                }}
              />
              {searchResults.length > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    marginTop: 4,
                    background: '#FFFFFF',
                    border: '1px solid #CBD5E1',
                    borderRadius: 10,
                    boxShadow: '0 16px 32px rgba(15,23,42,0.12)',
                    zIndex: 40,
                    overflow: 'hidden',
                  }}
                >
                  {searchResults.map((r, idx) => (
                    <button
                      key={`${r.title}-${idx}`}
                      type="button"
                      onClick={() => {
                        onNavigate(r.page, r.id);
                        setQuery('');
                      }}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        padding: '10px 14px',
                        border: 'none',
                        borderBottom: '1px solid #F1F5F9',
                        background: '#FFFFFF',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 8,
                        fontSize: '0.84rem',
                      }}
                    >
                      <span style={{ fontWeight: 600, color: '#0F172A' }}>{r.title}</span>
                      <span style={{ color: '#0D9488', fontSize: '0.75rem', fontWeight: 700 }}>{r.kind}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              {mobileMenuOpen && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, width: '100%' }}>
                  {navItems.map((item) => (
                    <button
                      key={`mob-${item.id}`}
                      type="button"
                      onClick={() => {
                        onNavigate(item.id);
                        setMobileMenuOpen(false);
                      }}
                      style={{
                        padding: '5px 10px',
                        borderRadius: 6,
                        border: '1px solid #CBD5E1',
                        background: page === item.id ? '#0D9488' : '#F8FAFC',
                        color: page === item.id ? '#FFFFFF' : '#0F172A',
                        fontSize: '0.76rem',
                        cursor: 'pointer',
                      }}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
              <button
                type="button"
                onClick={() => onNavigate('video-consult')}
                style={{
                  background: '#ECFDF5',
                  color: '#065F46',
                  border: '1px solid #A7F3D0',
                  borderRadius: 8,
                  padding: '8px 14px',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                }}
              >
                {t.videoConsult}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('appointments')}
                style={{
                  background: '#0D9488',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: 8,
                  padding: '8px 16px',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                }}
              >
                {t.bookAppointment}
              </button>
            </div>
          </header>

          {/* Breadcrumbs on Inner Pages */}
          {page !== 'home' && (
            <div
              style={{
                background: '#ECFDF5',
                borderBottom: '1px solid #D1FAE5',
                padding: '9px 24px',
                fontSize: '0.8rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                flexWrap: 'wrap',
              }}
            >
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#0D9488',
                    fontWeight: 700,
                    cursor: 'pointer',
                    padding: 0,
                  }}
                >
                  {t.nav.home}
                </button>
                <span style={{ margin: '0 8px', color: '#64748B' }}>/</span>
                <strong style={{ color: '#0F172A' }}>{activeLabel}</strong>
              </div>
              <span style={{ fontSize: '0.74rem', color: '#065F46' }}>{t.demoNotice}</span>
            </div>
          )}

          {/* Page Content */}
          <main style={{ flex: 1, padding: '24px' }}>{children}</main>

          {/* 12-Page Footer */}
          <footer
            style={{
              background: '#0F172A',
              color: '#CBD5E1',
              padding: '32px 24px',
              marginTop: 24,
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                gap: 24,
                maxWidth: 1180,
                margin: '0 auto',
              }}
            >
              <div>
                <div style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '1rem', marginBottom: 8 }}>{t.brandName}</div>
                <p style={{ fontSize: '0.8rem', lineHeight: 1.6, color: '#94A3B8', margin: 0 }}>{t.brandSub}</p>
                <p style={{ fontSize: '0.74rem', color: '#FBBF24', marginTop: 10 }}>{t.sampleBanner}</p>
              </div>
              <div>
                <div style={{ fontWeight: 700, color: '#FFFFFF', fontSize: '0.84rem', marginBottom: 8 }}>Clinical Services</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {(['specialties', 'doctors', 'appointments', 'video-consult', 'packages'] as SuryaPageId[]).map((pid) => (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => onNavigate(pid)}
                      style={{ background: 'none', border: 'none', color: '#CBD5E1', textAlign: 'left', padding: 0, fontSize: '0.8rem', cursor: 'pointer' }}
                    >
                      {navItems.find((n) => n.id === pid)?.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div style={{ fontWeight: 700, color: '#FFFFFF', fontSize: '0.84rem', marginBottom: 8 }}>Patient & Campus</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {(['about', 'portal', 'international', 'emergency'] as SuryaPageId[]).map((pid) => (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => onNavigate(pid)}
                      style={{ background: 'none', border: 'none', color: '#CBD5E1', textAlign: 'left', padding: 0, fontSize: '0.8rem', cursor: 'pointer' }}
                    >
                      {navItems.find((n) => n.id === pid)?.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div style={{ fontWeight: 700, color: '#FFFFFF', fontSize: '0.84rem', marginBottom: 8 }}>Emergency Desk</div>
                <div style={{ fontSize: '0.82rem', color: '#FCA5A5', fontWeight: 700 }}>{t.emergencyBadge}</div>
                <div style={{ fontSize: '0.78rem', color: '#94A3B8', marginTop: 6 }}>{t.helplineLabel}</div>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};
