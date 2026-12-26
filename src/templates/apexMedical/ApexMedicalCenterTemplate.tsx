import React, { useState } from 'react';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { ApexPageId } from './apexData';
import { ApexShell } from './ApexShell';
import { ApexHome } from './pages/ApexHome';
import { ApexDoctors } from './pages/ApexDoctors';
import { ApexCare } from './pages/ApexCare';
import { ApexPortal } from './pages/ApexPortal';
import { ApexResources } from './pages/ApexResources';
import './apex.css';

interface ApexMedicalCenterTemplateProps {
  doc: TemplateDocument;
  isThumbnail?: boolean;
}

export const ApexMedicalCenterTemplate: React.FC<ApexMedicalCenterTemplateProps> = ({
  doc,
  isThumbnail = false,
}) => {
  const [activePage, setActivePage] = useState<ApexPageId>('home');
  const [pagePayload, setPagePayload] = useState<string | undefined>(undefined);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('dr-elena-rostova');

  const handleNavigate = (page: ApexPageId, payload?: string) => {
    setActivePage(page);
    setPagePayload(payload);
    if (page === 'doctor-profile' && payload) {
      setSelectedDoctorId(payload);
    }
  };

  const apexNavItems = [
    { id: 'home', label: 'Home', href: '#home', icon: 'home' },
    { id: 'doctors', label: 'Find a Doctor', href: '#find-doctor', icon: 'stethoscope' },
    { id: 'locations', label: 'Locations', href: '#locations', icon: 'globe' },
    { id: 'departments', label: 'Departments', href: '#departments', icon: 'layers' },
    { id: 'myhealth', label: 'MyHealth', href: '#myhealth', icon: 'shield' },
  ];

  const brandName = doc.brandName || 'Apex Medical Center';

  if (isThumbnail) {
    return (
      <NavigationShell
        navMode={doc.navMode}
        brandName={brandName}
        logoIcon={doc.logoIcon}
        navItems={apexNavItems}
        ctaLabel="Book Appointment"
      >
        <ApexHome brandName={brandName} onNavigate={handleNavigate} />
      </NavigationShell>
    );
  }

  return (
    <NavigationShell
      navMode={doc.navMode}
      brandName={brandName}
      logoIcon={doc.logoIcon}
      navItems={apexNavItems}
      ctaLabel={doc.ctaLabel || 'Book Appointment'}
    >
      <ApexShell brandName={brandName} activePage={activePage} onNavigate={handleNavigate}>
        {activePage === 'home' && (
          <ApexHome brandName={brandName} onNavigate={handleNavigate} />
        )}

        {(activePage === 'find-doctor' || activePage === 'doctor-profile') && (
          <ApexDoctors
            mode={activePage}
            selectedDoctorId={selectedDoctorId}
            onSelectDoctor={setSelectedDoctorId}
            onNavigate={handleNavigate}
          />
        )}

        {(activePage === 'locations' ||
          activePage === 'departments' ||
          activePage === 'appointments' ||
          activePage === 'virtual-visits' ||
          activePage === 'second-opinion' ||
          activePage === 'urgent-care') && (
          <ApexCare page={activePage} payload={pagePayload} onNavigate={handleNavigate} />
        )}

        {(activePage === 'myhealth' ||
          activePage === 'patients-visitors' ||
          activePage === 'billing-insurance') && (
          <ApexPortal page={activePage} onNavigate={handleNavigate} />
        )}

        {(activePage === 'health-library' ||
          activePage === 'blog-podcasts' ||
          activePage === 'giving' ||
          activePage === 'careers' ||
          activePage === 'help-contact' ||
          activePage === 'legal-reference') && (
          <ApexResources page={activePage} payload={pagePayload} />
        )}
      </ApexShell>
    </NavigationShell>
  );
};
