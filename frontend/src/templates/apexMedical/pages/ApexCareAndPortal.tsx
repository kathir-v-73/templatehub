import React, { useState } from 'react';
import { clampText, getTodayIso, isNotPastDate } from '../../shared/templateUtils';
import {
  APEX_DEFAULT_APPOINTMENTS,
  APEX_DEPARTMENTS,
  APEX_DOCTORS,
  APEX_HEALTH_PACKAGES,
  APEX_LOCATIONS,
  APEX_PRISM_TIMELINE,
  ApexAppointment,
  ApexPageId,
  ApexPrismEvent,
} from '../apexData';
import { T1_IMAGES } from '../apexImages';

interface ApexCareAndPortalProps {
  page:
    | 'appointments'
    | 'virtual-visits'
    | 'health-packages'
    | 'myhealth'
    | 'international'
    | 'emergency-contact';
  payload?: string;
  onNavigate: (page: ApexPageId, payload?: string) => void;
}

const APPT_KEY = 'apex:t1:appointments';
const PRISM_KEY = 'apex:t1:prism';

export const ApexCareAndPortal: React.FC<ApexCareAndPortalProps> = ({ page, payload, onNavigate }) => {
  // Appointments state
  const [appointments, setAppointments] = useState<ApexAppointment[]>(() => {
    try {
      const raw = localStorage.getItem(APPT_KEY);
      return raw ? JSON.parse(raw) : APEX_DEFAULT_APPOINTMENTS;
    } catch {
      return APEX_DEFAULT_APPOINTMENTS;
    }
  });
  const initDoc = APEX_DOCTORS.find((d) => d.id === payload) || APEX_DOCTORS[0];
  const [apptDept, setApptDept] = useState(initDoc.specialty);
  const [apptDocId, setApptDocId] = useState(initDoc.id);
  const [apptDate, setApptDate] = useState('2026-12-30');
  const [apptSlot, setApptSlot] = useState('10:00 AM');
  const [apptName, setApptName] = useState('');
  const [apptReason, setApptReason] = useState('');
  const [apptMsg, setApptMsg] = useState('');
  const [apptError, setApptError] = useState('');

  // Video Consult state
  const [videoJoined, setVideoJoined] = useState(false);
  const [checks, setChecks] = useState({ cam: true, mic: true, net: true });

  // Health Packages state
  const [bookedPkg, setBookedPkg] = useState('');

  // Patient Portal & Prism Timeline state
  const [prismEvents, setPrismEvents] = useState<ApexPrismEvent[]>(() => {
    try {
      const raw = localStorage.getItem(PRISM_KEY);
      return raw ? JSON.parse(raw) : APEX_PRISM_TIMELINE;
    } catch {
      return APEX_PRISM_TIMELINE;
    }
  });
  const [prismFilter, setPrismFilter] = useState<string>('All');
  const [billPaid, setBillPaid] = useState(false);
  const [newRecordTitle, setNewRecordTitle] = useState('');

  // International & Emergency state
  const [intlSent, setIntlSent] = useState(false);
  const [ambRequested, setAmbRequested] = useState(false);
  const [selectedLocId, setSelectedLocId] = useState(APEX_LOCATIONS[0].id);

  const saveAppts = (next: ApexAppointment[]) => {
    setAppointments(next);
    try { localStorage.setItem(APPT_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  };

  // 7. BOOK APPOINTMENT
  if (page === 'appointments') {
    return (
      <section className="th-section">
        <div className="th-container">
          <div className="th-apex-demo-banner">
            <strong>Demo Mode:</strong> Appointment booking, rescheduling, and check-in are simulated in your browser. Collects no real patient data.
          </div>
          <div className="th-grid-2" style={{ alignItems: 'start' }}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!apptName.trim()) {
                  setApptError('Please enter a sample visitor name.');
                  setApptMsg('');
                  return;
                }
                if (!isNotPastDate(apptDate)) {
                  setApptError('Please select today or a future date for demo scheduling.');
                  setApptMsg('');
                  return;
                }
                setApptError('');
                const doc = APEX_DOCTORS.find((d) => d.id === apptDocId) || APEX_DOCTORS[0];
                const next: ApexAppointment = {
                  id: `APT-${Math.floor(1000 + Math.random() * 8999)}`,
                  department: apptDept,
                  doctorId: doc.id,
                  doctorName: doc.name,
                  date: apptDate,
                  time: apptSlot,
                  visitType: 'In-Person',
                  patientName: clampText(apptName.trim(), 80),
                  reason: clampText(apptReason.trim(), 200) || 'OPD Consultation',
                  status: 'Confirmed',
                };
                saveAppts([next, ...appointments]);
                setApptMsg(`Confirmed ${next.id} with ${doc.name} on ${apptDate} at ${apptSlot} (Demo).`);
              }}
              className="th-card"
              style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
            >
              <h1 style={{ fontSize: '1.65rem', fontWeight: 800 }}>Book OPD Appointment</h1>
              <select className="th-select" value={apptDept} onChange={(e) => setApptDept(e.target.value)} aria-label="Department">
                {APEX_DEPARTMENTS.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
              </select>
              <select className="th-select" value={apptDocId} onChange={(e) => setApptDocId(e.target.value)} aria-label="Doctor">
                {APEX_DOCTORS.map((d) => <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>)}
              </select>
              <div className="th-grid-2" style={{ gap: 10 }}>
                <input type="date" min={getTodayIso()} className="th-input" value={apptDate} onChange={(e) => setApptDate(e.target.value)} required aria-label="Preferred Date" />
                <select className="th-select" value={apptSlot} onChange={(e) => setApptSlot(e.target.value)} aria-label="Time Slot">
                  {['09:30 AM', '10:00 AM', '11:30 AM', '02:30 PM', '04:15 PM'].map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <input className="th-input" maxLength={80} placeholder="Sample Patient Name" value={apptName} onChange={(e) => setApptName(e.target.value)} required aria-label="Sample Patient Name" />
              <input className="th-input" maxLength={200} placeholder="Reason for Visit (Demo)" value={apptReason} onChange={(e) => setApptReason(e.target.value)} required aria-label="Reason for Visit" />
              <button type="submit" className="th-btn th-btn-primary">Confirm Appointment (Demo)</button>
              {apptError && <div role="alert" style={{ color: '#dc2626', fontWeight: 700, fontSize: '0.86rem' }}>{apptError}</div>}
              {apptMsg && <div role="status" style={{ color: 'var(--th-primary)', fontWeight: 700, fontSize: '0.86rem' }}>✓ {apptMsg}</div>}
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Scheduled Demo Visits ({appointments.length})</h2>
              {appointments.map((a) => (
                <div key={a.id} className="th-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span className="th-tag">{a.id}</span>
                    <strong style={{ color: a.status === 'Cancelled' ? '#dc2626' : 'var(--th-primary)', fontSize: '0.82rem' }}>{a.status}</strong>
                  </div>
                  <div style={{ fontWeight: 700 }}>{a.doctorName}</div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--th-muted)' }}>{a.department} · {a.date} · {a.time}</div>
                  {a.status !== 'Cancelled' && (
                    <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                      <button type="button" onClick={() => saveAppts(appointments.map((x) => (x.id === a.id ? { ...x, status: 'Checked In' } : x)))} className="th-btn th-btn-secondary" style={{ padding: '5px 10px', fontSize: '0.76rem' }}>
                        Check In
                      </button>
                      <button type="button" onClick={() => saveAppts(appointments.map((x) => (x.id === a.id ? { ...x, status: 'Cancelled' } : x)))} className="th-btn th-btn-secondary" style={{ padding: '5px 10px', fontSize: '0.76rem', color: '#dc2626' }}>
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // 8. VIDEO CONSULTATION
  if (page === 'virtual-visits') {
    return (
      <section className="th-section">
        <div className="th-container" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div className="th-apex-demo-banner">
            <strong>Simulated Video Consultation:</strong> Video waiting room &amp; device checks are interactive demos only.
          </div>
          <div className="th-grid-2" style={{ alignItems: 'center' }}>
            <div>
              <span className="th-eyebrow">Telemedicine 24/7</span>
              <h1 className="th-section-title">HD Video Consultation From Home</h1>
              <p style={{ color: 'var(--th-muted)', marginBottom: 18 }}>
                Connect with senior specialists in Cardiology, Pediatrics, Dermatology, and Internal Medicine with instant digital prescriptions.
              </p>
              <button type="button" onClick={() => setVideoJoined(true)} className="th-btn th-btn-primary">
                Enter Simulated Video Room
              </button>
              {videoJoined && (
                <div style={{ marginTop: 14, padding: 12, borderRadius: 8, background: 'color-mix(in srgb, var(--th-primary) 12%, transparent)', fontWeight: 600 }}>
                  ✓ Connected to Demo Queue #1 — Dr. Kavita Kulkarni will join shortly (Simulated).
                </div>
              )}
            </div>
            <div className="th-hero-media">
              <img src={T1_IMAGES.videoConsult} alt="Video Consultation with Physician" />
            </div>
          </div>

          <div className="th-card">
            <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 12 }}>Pre-Call Device Checklist</h2>
            <div className="th-grid-3">
              {(
                [
                  ['cam', 'Camera Ready'],
                  ['mic', 'Microphone & Audio Tested'],
                  ['net', 'High-Speed Wi-Fi / 4G'],
                ] as const
              ).map(([k, label]) => (
                <label key={k} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                  <input type="checkbox" checked={checks[k]} onChange={(e) => setChecks({ ...checks, [k]: e.target.checked })} />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // 9. HEALTH PACKAGES
  if (page === 'health-packages') {
    return (
      <section className="th-section">
        <div className="th-container" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div className="th-apex-demo-banner">
            <strong>Sample Preventive Packages:</strong> Prices and inclusions shown are sample data; booking is simulated.
          </div>
          <div className="th-section-header">
            <span className="th-eyebrow">Preventive Diagnostics</span>
            <h1 className="th-section-title">Health Check Packages &amp; Comparison</h1>
          </div>
          <div className="th-grid-3">
            {APEX_HEALTH_PACKAGES.map((pkg) => (
              <div key={pkg.id} className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 12, borderColor: pkg.highlighted ? 'var(--th-primary)' : undefined }}>
                <span className="th-tag">{pkg.testsCount} Tests · {pkg.fasting}</span>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{pkg.name}</h2>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--th-primary)' }}>{pkg.priceInr}</div>
                <p style={{ fontSize: '0.84rem', color: 'var(--th-muted)' }}>{pkg.recommendedFor}</p>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.84rem', color: 'var(--th-muted)' }}>
                  {pkg.inclusions.map((inc) => <li key={inc}>{inc}</li>)}
                </ul>
                <button type="button" onClick={() => setBookedPkg(`Reserved ${pkg.name} (${pkg.priceInr}) — Demo Confirmation #PKG-882.`)} className="th-btn th-btn-primary" style={{ marginTop: 'auto' }}>
                  Book Package (Demo)
                </button>
              </div>
            ))}
          </div>
          {bookedPkg && (
            <div className="th-card" style={{ background: 'color-mix(in srgb, var(--th-primary) 10%, transparent)', fontWeight: 700 }}>
              ✓ {bookedPkg}
            </div>
          )}

          <div className="th-card" style={{ overflowX: 'auto' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 12 }}>Package Comparison (Sample Data)</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--th-border)' }}>
                  <th style={{ padding: 10 }}>Feature</th>
                  <th style={{ padding: 10 }}>Essential (₹1,999)</th>
                  <th style={{ padding: 10 }}>Master (₹4,499)</th>
                  <th style={{ padding: 10 }}>Cardiac (₹7,999)</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid var(--th-border)' }}><td style={{ padding: 10 }}>Parameters</td><td style={{ padding: 10 }}>42</td><td style={{ padding: 10 }}>74</td><td style={{ padding: 10 }}>92</td></tr>
                <tr style={{ borderBottom: '1px solid var(--th-border)' }}><td style={{ padding: 10 }}>2D Echo &amp; TMT</td><td style={{ padding: 10 }}>—</td><td style={{ padding: 10 }}>ECG Only</td><td style={{ padding: 10 }}>✓ Included</td></tr>
                <tr><td style={{ padding: 10 }}>Prism Timeline Sync</td><td style={{ padding: 10 }}>✓</td><td style={{ padding: 10 }}>✓</td><td style={{ padding: 10 }}>✓</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    );
  }

  // 10. PATIENT PORTAL + SPECIAL FEATURE: PERSONAL HEALTH RECORD TIMELINE (APOLLO PRISM-INSPIRED)
  if (page === 'myhealth') {
    const types = ['All', 'Lab Report', 'Consultation', 'Imaging', 'Prescription', 'Vaccination'];
    const filteredTimeline = prismEvents.filter((e) => prismFilter === 'All' || e.type === prismFilter);

    return (
      <section className="th-section">
        <div className="th-container" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div className="th-apex-demo-banner">
            <strong>Demo Patient Portal &amp; Prism Health Timeline:</strong> Sample reports, bills, and timeline records only. No real patient data is collected.
          </div>

          <div className="th-grid-3">
            <div className="th-card">
              <span className="th-tag">Sample Lab Report</span>
              <h3 style={{ fontWeight: 700, marginTop: 8 }}>Lipid &amp; HbA1c Panel</h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--th-muted)' }}>22 Dec 2026 · HbA1c 5.3% · LDL 88 mg/dL (Sample)</p>
            </div>
            <div className="th-card">
              <span className="th-tag">Active Prescription</span>
              <h3 style={{ fontWeight: 700, marginTop: 8 }}>Rosuvastatin 5mg (Sample)</h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--th-muted)' }}>Prescribed by Dr. Kavita Kulkarni · 1 daily</p>
            </div>
            <div className="th-card">
              <span className="th-tag">Statement Balance</span>
              <h3 style={{ fontWeight: 700, marginTop: 8 }}>{billPaid ? '₹ 0 (Paid Demo)' : '₹ 1,450 (Sample Bill)'}</h3>
              <button type="button" onClick={() => setBillPaid(true)} disabled={billPaid} className="th-btn th-btn-primary" style={{ marginTop: 8, padding: '6px 12px', fontSize: '0.8rem' }}>
                {billPaid ? '✓ Paid (Simulated)' : 'Pay Bill (Simulated)'}
              </button>
            </div>
          </div>

          {/* SPECIAL FEATURE: PERSONAL HEALTH RECORD TIMELINE */}
          <div className="th-card" style={{ padding: 28 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
              <div>
                <span className="th-eyebrow">Special Feature · Inspired by Apollo Prism</span>
                <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Personal Health Record Timeline</h1>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newRecordTitle.trim()) return;
                  const entry: ApexPrismEvent = {
                    id: `pr-${Date.now()}`,
                    date: '28 Dec 2026',
                    type: 'Lab Report',
                    title: newRecordTitle.trim(),
                    doctor: 'Self-Logged (Demo)',
                    summary: 'Added to your browser demo Prism timeline.',
                    status: 'Recorded (Demo)',
                  };
                  const next = [entry, ...prismEvents];
                  setPrismEvents(next);
                  try { localStorage.setItem(PRISM_KEY, JSON.stringify(next)); } catch { /* ignore */ }
                  setNewRecordTitle('');
                }}
                style={{ display: 'flex', gap: 8 }}
              >
                <input className="th-input" placeholder="Log sample health note..." value={newRecordTitle} onChange={(e) => setNewRecordTitle(e.target.value)} style={{ width: 220 }} />
                <button type="submit" className="th-btn th-btn-primary" style={{ padding: '8px 14px', fontSize: '0.8rem' }}>+ Add (Demo)</button>
              </form>
            </div>

            <div className="th-filter-bar">
              {types.map((t) => (
                <button key={t} type="button" onClick={() => setPrismFilter(t)} className={`th-pill ${prismFilter === t ? 'is-active' : ''}`}>
                  {t}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, borderLeft: '3px solid var(--th-primary)', paddingLeft: 18 }}>
              {filteredTimeline.map((ev) => (
                <div key={ev.id} className="th-card" style={{ padding: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                    <span className="th-tag">{ev.date} · {ev.type}</span>
                    <strong style={{ fontSize: '0.78rem', color: 'var(--th-primary)' }}>{ev.status}</strong>
                  </div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: 6 }}>{ev.title}</h3>
                  <div style={{ fontSize: '0.82rem', color: 'var(--th-muted)' }}>{ev.doctor} — {ev.summary}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // 11. INTERNATIONAL PATIENTS
  if (page === 'international') {
    return (
      <section className="th-section">
        <div className="th-container" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div className="th-grid-2" style={{ alignItems: 'center' }}>
            <div>
              <span className="th-eyebrow">Global Patient Services</span>
              <h1 className="th-section-title">International Patients Desk</h1>
              <p style={{ color: 'var(--th-muted)', marginBottom: 16 }}>
                Dedicated medical visa invitation letters, complimentary airport pickup, Arabic/French/Bengali/Swahili interpreters, and transparent package estimates.
              </p>
              <div className="th-grid-2" style={{ gap: 12 }}>
                <div className="th-card" style={{ padding: 14 }}><strong>Sample Bypass Estimate</strong><div style={{ color: 'var(--th-primary)', fontWeight: 700 }}>$5,800 – $7,200 (Sample)</div></div>
                <div className="th-card" style={{ padding: 14 }}><strong>Sample Knee Replacement</strong><div style={{ color: 'var(--th-primary)', fontWeight: 700 }}>$4,500 – $5,900 (Sample)</div></div>
              </div>
            </div>
            <div className="th-hero-media">
              <img src={T1_IMAGES.internationalDesk} alt="International Patient Lounge" />
            </div>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); setIntlSent(true); }} className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 680 }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Request Visa Letter &amp; Treatment Estimate (Demo)</h2>
            <input required className="th-input" placeholder="Patient Name (Demo)" />
            <input required className="th-input" placeholder="Country & Preferred Language" />
            <input required type="email" className="th-input" placeholder="Email / WhatsApp Contact (Demo)" />
            <button type="submit" className="th-btn th-btn-primary">Submit International Inquiry (Demo)</button>
            {intlSent && <div style={{ color: 'var(--th-primary)', fontWeight: 700 }}>✓ Inquiry logged (Simulated). Our global desk responds within 12 hours.</div>}
          </form>
        </div>
      </section>
    );
  }

  // 12. EMERGENCY & CONTACT
  const activeLoc = APEX_LOCATIONS.find((l) => l.id === selectedLocId) || APEX_LOCATIONS[0];
  return (
    <section className="th-section">
      <div className="th-container" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div className="th-card" style={{ background: '#fee2e2', borderColor: '#fca5a5', color: '#7f1d1d', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
          <div>
            <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#7f1d1d' }}>24/7 Emergency &amp; Ambulance Helpline: 1066</h1>
            <p style={{ fontSize: '0.9rem' }}>ACLS Cardiac Ambulances · Level-1 Trauma · Stroke &amp; Chest Pain Units (Sample Data)</p>
          </div>
          <button type="button" onClick={() => setAmbRequested(true)} className="th-btn" style={{ background: '#dc2626', color: '#ffffff' }}>
            {ambRequested ? '✓ Ambulance Dispatch Simulated' : 'Request Ambulance (Demo)'}
          </button>
        </div>

        <div className="th-grid-2">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {APEX_LOCATIONS.map((loc) => (
              <div key={loc.id} onClick={() => setSelectedLocId(loc.id)} className="th-card" style={{ cursor: 'pointer', borderColor: activeLoc.id === loc.id ? 'var(--th-primary)' : undefined }}>
                <span className="th-tag">{loc.type}</span>
                <h3 style={{ fontWeight: 700, marginTop: 6 }}>{loc.name}</h3>
                <div style={{ fontSize: '0.84rem', color: 'var(--th-muted)' }}>{loc.address}, {loc.city} · {loc.phone}</div>
              </div>
            ))}
          </div>
          <div className="th-apex-map-box">
            <div style={{ position: 'absolute', top: 12, left: 14, fontSize: '0.75rem', fontWeight: 700 }}>Campus Map Graphic (Demo)</div>
            {APEX_LOCATIONS.map((l) => (
              <button key={l.id} type="button" onClick={() => setSelectedLocId(l.id)} className={`th-apex-map-pin ${activeLoc.id === l.id ? 'is-active' : ''}`} style={{ left: `${l.mapX}%`, top: `${l.mapY}%` }}>
                {l.name.split(' ')[1]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
