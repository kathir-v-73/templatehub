import React, { useEffect, useState } from 'react';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { usePersistedTemplatePage } from '../shared/templateUtils';
import { SuryaShell } from './SuryaShell';
import { SuryaPageId } from './suryaData';
import { SURYA_I18N, SuryaLang } from './suryaI18n';
import { SuryaHome } from './pages/SuryaHome';
import {
  SuryaAboutPage,
  SuryaDoctorProfilePage,
  SuryaDoctorsPage,
  SuryaSpecialtiesPage,
  SuryaSpecialtyDetailPage,
} from './pages/SuryaAboutSpecialtiesDoctors';
import {
  SuryaAppointmentsPage,
  SuryaEmergencyPage,
  SuryaInternationalPage,
  SuryaPackagesPage,
  SuryaPortalPage,
  SuryaVideoConsultPage,
} from './pages/SuryaCareAndPortal';

interface SuryaMedDashboardTemplateProps {
  doc: TemplateDocument;
}

const LANG_KEY = 'suryamed_lang_v1';

const NAV_TO_PAGE: Record<string, SuryaPageId> = {
  home: 'home',
  features: 'specialties',
  interactive: 'appointments',
  reviews: 'doctors',
  faq: 'emergency',
  about: 'about',
  specialties: 'specialties',
  doctors: 'doctors',
  appointments: 'appointments',
  'video-consult': 'video-consult',
  packages: 'packages',
  portal: 'portal',
  international: 'international',
  emergency: 'emergency',
};

const SURYA_PAGES: readonly SuryaPageId[] = [
  'home', 'about', 'specialties', 'specialty-detail', 'doctors', 'doctor-profile',
  'appointments', 'video-consult', 'packages', 'portal', 'international', 'emergency',
];

export const SuryaMedDashboardTemplate: React.FC<SuryaMedDashboardTemplateProps> = ({ doc }) => {
  const [page, setPage] = usePersistedTemplatePage<SuryaPageId>(doc.id, 'home', SURYA_PAGES);
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined);
  const [lang, setLang] = useState<SuryaLang>(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'ta' || saved === 'hi') return saved;
    } catch {
      // ignore storage errors
    }
    return 'en';
  });

  useEffect(() => {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const navigate = (nextPage: SuryaPageId, id?: string) => {
    setPage(nextPage);
    setSelectedId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (page) {
      case 'about':
        return <SuryaAboutPage onNavigate={navigate} />;
      case 'specialties':
        return <SuryaSpecialtiesPage onNavigate={navigate} />;
      case 'specialty-detail':
        return <SuryaSpecialtyDetailPage specialtyId={selectedId || 'cardiac'} onNavigate={navigate} />;
      case 'doctors':
        return <SuryaDoctorsPage onNavigate={navigate} />;
      case 'doctor-profile':
        return <SuryaDoctorProfilePage doctorId={selectedId || 'dr-karthik'} onNavigate={navigate} />;
      case 'appointments':
        return <SuryaAppointmentsPage initialDoctorId={selectedId} />;
      case 'video-consult':
        return <SuryaVideoConsultPage onNavigate={navigate} />;
      case 'packages':
        return <SuryaPackagesPage />;
      case 'portal':
        return <SuryaPortalPage />;
      case 'international':
        return <SuryaInternationalPage />;
      case 'emergency':
        return <SuryaEmergencyPage />;
      case 'home':
      default:
        return <SuryaHome lang={lang} onNavigate={navigate} />;
    }
  };

  const t = SURYA_I18N[lang];
  const suryaNavItems = [
    { id: 'home', label: t.nav.home, href: '#home', icon: 'home' },
    { id: 'about', label: t.nav.about, href: '#about', icon: 'book' },
    { id: 'specialties', label: t.nav.specialties, href: '#specialties', icon: 'layers' },
    { id: 'doctors', label: t.nav.doctors, href: '#doctors', icon: 'stethoscope' },
    { id: 'appointments', label: t.nav.appointments, href: '#appointments', icon: 'calendar' },
    { id: 'video-consult', label: t.nav.videoConsult, href: '#video-consult', icon: 'video' },
    { id: 'packages', label: t.nav.packages, href: '#packages', icon: 'heart' },
    { id: 'portal', label: t.nav.portal, href: '#portal', icon: 'shield' },
    { id: 'international', label: t.nav.international, href: '#international', icon: 'globe' },
    { id: 'emergency', label: t.nav.emergency, href: '#emergency', icon: 'phone' },
  ];

  return (
    <NavigationShell
      navMode={doc.navMode}
      brandName={t.brandName}
      logoIcon={doc.logoIcon}
      navItems={suryaNavItems}
      ctaLabel={t.bookAppointment}
      activeNavId={page}
      onNavigate={(navId) => navigate(NAV_TO_PAGE[navId] || 'home')}
    >
      <SuryaShell page={page} lang={lang} onLangChange={setLang} onNavigate={navigate}>
        {renderPage()}
      </SuryaShell>
    </NavigationShell>
  );
};
