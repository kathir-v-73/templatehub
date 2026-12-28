import React, { useState } from 'react';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { ApexPageId } from './apexData';
import { ApexShell } from './ApexShell';
import { ApexHome } from './pages/ApexHome';
import { ApexAboutAndSpecialties } from './pages/ApexAboutAndSpecialties';
import { ApexDoctors } from './pages/ApexDoctors';
import { ApexCareAndPortal } from './pages/ApexCareAndPortal';
import './apex.css';

interface ApexMedicalCenterTemplateProps {
  doc: TemplateDocument;
}

export const ApexMedicalCenterTemplate: React.FC<ApexMedicalCenterTemplateProps> = ({ doc }) => {
  const [activePage, setActivePage] = useState<ApexPageId>('home');
  const [pagePayload, setPagePayload] = useState<string | undefined>(undefined);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('dr-elena-rostova');
  const [selectedDeptId, setSelectedDeptId] = useState<string>('cardiology');

  const handleNavigate = (page: ApexPageId, payload?: string) => {
    setActivePage(page);
    setPagePayload(payload);
    if (page === 'doctor-profile' && payload) {
      setSelectedDoctorId(payload);
    }
    if (page === 'specialty-detail' && payload) {
      setSelectedDeptId(payload);
    }
  };

  const apexNavItems = [
    { id: 'home', label: 'Home', href: '#home', icon: 'home' },
    { id: 'about', label: 'About', href: '#about', icon: 'book' },
    { id: 'specialties', label: 'Specialties', href: '#specialties', icon: 'layers' },
    { id: 'find-doctor', label: 'Doctors', href: '#find-doctor', icon: 'stethoscope' },
    { id: 'health-packages', label: 'Packages', href: '#health-packages', icon: 'heart' },
    { id: 'myhealth', label: 'Prism Portal', href: '#myhealth', icon: 'shield' },
  ];

  const brandName = doc.brandName || 'Apex Medical Center';

  return (
    <NavigationShell
      navMode={doc.navMode}
      brandName={brandName}
      logoIcon={doc.logoIcon}
      navItems={apexNavItems}
      ctaLabel={doc.ctaLabel || 'Book Appointment'}
      activeNavId={activePage}
      onNavigate={(id) => {
        if (id === 'interactive') handleNavigate('appointments');
        else handleNavigate(id as ApexPageId);
      }}
    >
      <ApexShell brandName={brandName} activePage={activePage} onNavigate={handleNavigate}>
        {activePage === 'home' && (
          <ApexHome brandName={brandName} onNavigate={handleNavigate} />
        )}

        {(activePage === 'about' ||
          activePage === 'specialties' ||
          activePage === 'specialty-detail') && (
          <ApexAboutAndSpecialties
            page={activePage}
            selectedDeptId={selectedDeptId}
            onNavigate={handleNavigate}
          />
        )}

        {(activePage === 'find-doctor' || activePage === 'doctor-profile') && (
          <ApexDoctors
            mode={activePage}
            selectedDoctorId={selectedDoctorId}
            onSelectDoctor={setSelectedDoctorId}
            onNavigate={handleNavigate}
          />
        )}

        {(activePage === 'appointments' ||
          activePage === 'virtual-visits' ||
          activePage === 'health-packages' ||
          activePage === 'myhealth' ||
          activePage === 'international' ||
          activePage === 'emergency-contact') && (
          <ApexCareAndPortal
            page={activePage}
            payload={pagePayload}
            onNavigate={handleNavigate}
          />
        )}
      </ApexShell>
    </NavigationShell>
  );
};
