import React, { useMemo, useState } from 'react';
import {
  APEX_DEFAULT_APPOINTMENTS,
  APEX_DEPARTMENTS,
  APEX_DOCTORS,
  APEX_LOCATIONS,
  ApexAppointment,
  ApexPageId,
} from '../apexData';

interface ApexCareProps {
  page: 'locations' | 'departments' | 'appointments' | 'virtual-visits' | 'second-opinion' | 'urgent-care';
  payload?: string;
  onNavigate: (page: ApexPageId, payload?: string) => void;
}

const APPT_STORAGE_KEY = 'apex:appointments:v1';
const SECOND_OP_KEY = 'apex:second-opinion:v1';

function loadAppointments(): ApexAppointment[] {
  try {
    const raw = localStorage.getItem(APPT_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return APEX_DEFAULT_APPOINTMENTS;
}

export const ApexCare: React.FC<ApexCareProps> = ({ page, payload, onNavigate }) => {
  // Locations state
  const [locQuery, setLocQuery] = useState('');
  const [locType, setLocType] = useState('All');
  const [sortDist, setSortDist] = useState(true);
  const [selectedLocId, setSelectedLocId] = useState(APEX_LOCATIONS[0].id);

  // Departments state
  const [deptLetter, setDeptLetter] = useState('All');
  const [deptQuery, setDeptQuery] = useState('');
  const [selectedDeptId, setSelectedDeptId] = useState(payload && APEX_DEPARTMENTS.some((d) => d.id === payload) ? payload : '');

  // Appointments state
  const [appointments, setAppointments] = useState<ApexAppointment[]>(() => loadAppointments());
  const initialDoc = APEX_DOCTORS.find((d) => d.id === payload);
  const [apptDept, setApptDept] = useState(initialDoc ? initialDoc.specialty : APEX_DEPARTMENTS[0].name);
  const [apptDocId, setApptDocId] = useState(initialDoc ? initialDoc.id : APEX_DOCTORS[0].id);
  const [apptDate, setApptDate] = useState('2026-12-30');
  const [apptTime, setApptTime] = useState('10:00 AM');
  const [apptType, setApptType] = useState<'In-Person' | 'Virtual'>('In-Person');
  const [apptName, setApptName] = useState('');
  const [apptReason, setApptReason] = useState('');
  const [apptError, setApptError] = useState('');
  const [apptConfirm, setApptConfirm] = useState<ApexAppointment | null>(null);

  // Virtual Visits state
  const [deviceChecks, setDeviceChecks] = useState({ camera: true, mic: true, internet: true, privacy: false });
  const [onDemandStarted, setOnDemandStarted] = useState(false);

  // Second Opinion state
  const [secondOpStatus, setSecondOpStatus] = useState<string>(() => {
    try { return localStorage.getItem(SECOND_OP_KEY) || ''; } catch { return ''; }
  });
  const [demoFile, setDemoFile] = useState('MRI_Spine_Report_Demo.pdf');
  const [soSpecialty, setSoSpecialty] = useState('Cardiology');
  const [soNotes, setSoNotes] = useState('');

  // Urgent care triage state
  const [triageSymptom, setTriageSymptom] = useState<'chest' | 'sprain' | 'fever' | ''>('');

  const saveAppts = (next: ApexAppointment[]) => {
    setAppointments(next);
    try { localStorage.setItem(APPT_STORAGE_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  };

  // 4. LOCATIONS
  if (page === 'locations') {
    const filteredLocs = useMemo(() => {
      return APEX_LOCATIONS.filter((l) => {
        if (locType !== 'All' && l.type !== locType) return false;
        if (locQuery.trim()) {
          const q = locQuery.toLowerCase();
          return l.name.toLowerCase().includes(q) || l.city.toLowerCase().includes(q) || l.services.some((s) => s.toLowerCase().includes(q));
        }
        return true;
      }).sort((a, b) => (sortDist ? a.distanceMiles - b.distanceMiles : a.name.localeCompare(b.name)));
    }, [locQuery, locType, sortDist]);

    const activeLoc = APEX_LOCATIONS.find((l) => l.id === selectedLocId) || filteredLocs[0] || APEX_LOCATIONS[0];

    return (
      <section className="th-section">
        <div className="th-container">
          <div className="th-section-header">
            <span className="th-eyebrow">Hospitals &amp; Clinics</span>
            <h1 className="th-section-title">Locations, Maps &amp; Parking</h1>
            <p className="th-section-subtitle">Find nearby campuses, check hours, and view parking &amp; visitor guides.</p>
          </div>

          <div className="th-filter-bar">
            <input className="th-input" style={{ maxWidth: 280 }} placeholder="Search city, campus, service..." value={locQuery} onChange={(e) => setLocQuery(e.target.value)} />
            <select className="th-select" style={{ maxWidth: 200 }} value={locType} onChange={(e) => setLocType(e.target.value)}>
              <option value="All">All Facility Types</option>
              <option value="Main Campus">Main Campus</option>
              <option value="Regional Hospital">Regional Hospital</option>
              <option value="Outpatient Center">Outpatient Center</option>
              <option value="Express Care">Express Care</option>
            </select>
            <button type="button" onClick={() => setSortDist(!sortDist)} className="th-btn th-btn-secondary">
              Sort: {sortDist ? 'Nearest Distance' : 'Name A–Z'}
            </button>
          </div>

          <div className="th-grid-2" style={{ alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {filteredLocs.map((loc) => (
                <div
                  key={loc.id}
                  onClick={() => setSelectedLocId(loc.id)}
                  className="th-card"
                  style={{ cursor: 'pointer', borderColor: activeLoc.id === loc.id ? 'var(--th-primary)' : undefined }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <span className="th-tag">{loc.type}</span>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--th-primary)' }}>{loc.distanceMiles} mi away</span>
                  </div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{loc.name}</h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--th-muted)', marginTop: 4 }}>{loc.address}, {loc.city}</p>
                  <div style={{ fontSize: '0.8rem', color: 'var(--th-muted)', marginTop: 6 }}>{loc.hours}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Map Graphic Placeholder */}
              <div className="th-apex-map-box">
                <div style={{ position: 'absolute', top: 12, left: 14, fontSize: '0.75rem', fontWeight: 700, color: 'var(--th-muted)' }}>
                  Interactive Campus Map (Demo Graphic)
                </div>
                {APEX_LOCATIONS.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setSelectedLocId(l.id)}
                    className={`th-apex-map-pin ${activeLoc.id === l.id ? 'is-active' : ''}`}
                    style={{ left: `${l.mapX}%`, top: `${l.mapY}%` }}
                  >
                    {l.name.split(' ')[1]} ({l.distanceMiles}m)
                  </button>
                ))}
              </div>

              {/* Location Detail */}
              <div className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span className="th-tag">{activeLoc.type}</span>
                <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>{activeLoc.name}</h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--th-muted)' }}>{activeLoc.address}, {activeLoc.city} · {activeLoc.phone}</p>
                <div><strong>Hours:</strong> {activeLoc.hours}</div>
                <div><strong>Directions:</strong> {activeLoc.directions}</div>
                <div><strong>Parking:</strong> {activeLoc.parking}</div>
                <div><strong>Visitor Guide:</strong> {activeLoc.visitorGuide}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                  {activeLoc.services.map((s) => <span key={s} className="th-tag">{s}</span>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // 5. DEPARTMENTS A-Z
  if (page === 'departments') {
    const letters = ['All', ...Array.from(new Set(APEX_DEPARTMENTS.map((d) => d.letter))).sort()];
    const activeDept = APEX_DEPARTMENTS.find((d) => d.id === selectedDeptId);

    if (activeDept) {
      const deptDoctors = APEX_DOCTORS.filter((doc) => doc.departmentId === activeDept.id);
      return (
        <section className="th-section">
          <div className="th-container">
            <button type="button" onClick={() => setSelectedDeptId('')} className="th-btn th-btn-secondary" style={{ marginBottom: 20 }}>
              ← Back to A–Z Departments
            </button>
            <div className="th-card" style={{ padding: 32, marginBottom: 24 }}>
              <span className="th-tag">Clinical Institute</span>
              <h1 style={{ fontSize: '2rem', fontWeight: 800, marginTop: 8 }}>{activeDept.name}</h1>
              <p style={{ color: 'var(--th-muted)', marginTop: 8, marginBottom: 16 }}>{activeDept.summary}</p>
              <div style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: 16 }}>Department Scheduling Line: {activeDept.phone}</div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 10 }}>Services Offered</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
                {activeDept.services.map((s) => <span key={s} className="th-tag">{s}</span>)}
              </div>
              <button type="button" onClick={() => onNavigate('appointments')} className="th-btn th-btn-primary">
                Book {activeDept.name} Visit
              </button>
            </div>
            {deptDoctors.length > 0 && (
              <div>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 14 }}>Department Physicians</h2>
                <div className="th-grid-3">
                  {deptDoctors.map((d) => (
                    <div key={d.id} className="th-card">
                      <h3 style={{ fontWeight: 700 }}>{d.name}, {d.credentials}</h3>
                      <p style={{ fontSize: '0.84rem', color: 'var(--th-muted)', margin: '6px 0 12px' }}>{d.bio}</p>
                      <button type="button" onClick={() => onNavigate('doctor-profile', d.id)} className="th-btn th-btn-secondary" style={{ width: '100%' }}>
                        View Profile
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      );
    }

    const filteredDepts = APEX_DEPARTMENTS.filter((d) => {
      if (deptLetter !== 'All' && d.letter !== deptLetter) return false;
      if (deptQuery.trim() && !d.name.toLowerCase().includes(deptQuery.toLowerCase())) return false;
      return true;
    });

    return (
      <section className="th-section">
        <div className="th-container">
          <div className="th-section-header">
            <span className="th-eyebrow">A–Z Institutes</span>
            <h1 className="th-section-title">Medical Departments &amp; Institutes</h1>
            <p className="th-section-subtitle">Browse specialties A–Z or search for a specific clinical program.</p>
          </div>
          <div className="th-filter-bar">
            <input className="th-input" style={{ maxWidth: 300 }} placeholder="Search departments..." value={deptQuery} onChange={(e) => setDeptQuery(e.target.value)} />
          </div>
          <div className="th-apex-az-bar">
            {letters.map((l) => (
              <button key={l} type="button" onClick={() => setDeptLetter(l)} className={`th-apex-az-btn ${deptLetter === l ? 'is-active' : ''}`} style={{ width: l === 'All' ? 46 : 32 }}>
                {l}
              </button>
            ))}
          </div>
          <div className="th-grid-3">
            {filteredDepts.map((dept) => (
              <div key={dept.id} className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span className="th-tag">{dept.letter} · {dept.highlights[0]}</span>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{dept.name}</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--th-muted)' }}>{dept.summary}</p>
                <button type="button" onClick={() => setSelectedDeptId(dept.id)} className="th-btn th-btn-secondary" style={{ marginTop: 'auto' }}>
                  View Services &amp; Doctors
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // 6. APPOINTMENTS
  if (page === 'appointments') {
    const handleBook = (e: React.FormEvent) => {
      e.preventDefault();
      if (!apptName.trim() || !apptReason.trim()) {
        setApptError('Please enter patient name (demo) and reason for visit.');
        return;
      }
      setApptError('');
      const selectedDoc = APEX_DOCTORS.find((d) => d.id === apptDocId) || APEX_DOCTORS[0];
      const created: ApexAppointment = {
        id: `APT-${Math.floor(1000 + Math.random() * 9000)}`,
        department: apptDept,
        doctorId: selectedDoc.id,
        doctorName: `${selectedDoc.name}, ${selectedDoc.credentials}`,
        date: apptDate,
        time: apptTime,
        visitType: apptType,
        patientName: apptName.trim(),
        reason: apptReason.trim(),
        status: 'Confirmed',
      };
      saveAppts([created, ...appointments]);
      setApptConfirm(created);
      setApptReason('');
    };

    const updateStatus = (id: string, status: ApexAppointment['status']) => {
      saveAppts(appointments.map((a) => (a.id === id ? { ...a, status } : a)));
    };

    return (
      <section className="th-section">
        <div className="th-container">
          <div className="th-apex-demo-banner">
            <strong>Demo Scheduling Mode:</strong> Appointments are saved locally in your browser (`localStorage`). Do not enter real patient health data.
          </div>
          <div className="th-grid-2" style={{ alignItems: 'start' }}>
            <form onSubmit={handleBook} className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Schedule an Appointment</h1>
              <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                Department
                <select className="th-select" style={{ marginTop: 4 }} value={apptDept} onChange={(e) => setApptDept(e.target.value)}>
                  {APEX_DEPARTMENTS.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
                </select>
              </label>
              <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                Physician
                <select className="th-select" style={{ marginTop: 4 }} value={apptDocId} onChange={(e) => setApptDocId(e.target.value)}>
                  {APEX_DOCTORS.map((d) => <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>)}
                </select>
              </label>
              <div className="th-grid-2" style={{ gap: 10 }}>
                <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                  Date
                  <input type="date" className="th-input" style={{ marginTop: 4 }} value={apptDate} onChange={(e) => setApptDate(e.target.value)} required />
                </label>
                <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                  Time Slot
                  <select className="th-select" style={{ marginTop: 4 }} value={apptTime} onChange={(e) => setApptTime(e.target.value)}>
                    {['09:00 AM', '10:00 AM', '01:30 PM', '03:15 PM', '04:30 PM'].map((t) => <option key={t}>{t}</option>)}
                  </select>
                </label>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                {(['In-Person', 'Virtual'] as const).map((vt) => (
                  <button key={vt} type="button" onClick={() => setApptType(vt)} className={`th-pill ${apptType === vt ? 'is-active' : ''}`}>
                    {vt} Visit
                  </button>
                ))}
              </div>
              <input className="th-input" placeholder="Patient Name (Demo)" value={apptName} onChange={(e) => setApptName(e.target.value)} />
              <input className="th-input" placeholder="Reason for Visit" value={apptReason} onChange={(e) => setApptReason(e.target.value)} />
              {apptError && <div style={{ color: '#dc2626', fontSize: '0.84rem', fontWeight: 600 }}>{apptError}</div>}
              <button type="submit" className="th-btn th-btn-primary">Confirm Appointment</button>
              {apptConfirm && (
                <div style={{ padding: 12, borderRadius: 8, background: 'color-mix(in srgb, var(--th-primary) 10%, transparent)', fontSize: '0.85rem' }}>
                  ✓ Confirmed <strong>{apptConfirm.id}</strong> with {apptConfirm.doctorName} on {apptConfirm.date} at {apptConfirm.time}.
                </div>
              )}
            </form>

            {/* Manage Appointments: Reschedule, Cancel, Pre-Visit Check-in */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>Your Scheduled Visits ({appointments.length})</h2>
              {appointments.map((a) => (
                <div key={a.id} className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="th-tag">{a.id} · {a.visitType}</span>
                    <strong style={{ fontSize: '0.82rem', color: a.status === 'Cancelled' ? '#dc2626' : 'var(--th-primary)' }}>{a.status}</strong>
                  </div>
                  <div style={{ fontWeight: 700 }}>{a.doctorName}</div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--th-muted)' }}>{a.department} · {a.date} at {a.time}</div>
                  <div style={{ fontSize: '0.82rem' }}>Patient: {a.patientName} — {a.reason}</div>
                  {a.status !== 'Cancelled' && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
                      <button type="button" onClick={() => updateStatus(a.id, 'Checked In')} className="th-btn th-btn-primary" style={{ padding: '6px 12px', fontSize: '0.78rem' }}>
                        Pre-Visit Check-In
                      </button>
                      <button type="button" onClick={() => updateStatus(a.id, 'Rescheduled')} className="th-btn th-btn-secondary" style={{ padding: '6px 12px', fontSize: '0.78rem' }}>
                        Reschedule
                      </button>
                      <button type="button" onClick={() => updateStatus(a.id, 'Cancelled')} className="th-btn th-btn-secondary" style={{ padding: '6px 12px', fontSize: '0.78rem', color: '#dc2626' }}>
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

  // 7. VIRTUAL VISITS
  if (page === 'virtual-visits') {
    const allReady = deviceChecks.camera && deviceChecks.mic && deviceChecks.internet && deviceChecks.privacy;
    return (
      <section className="th-section">
        <div className="th-container">
          <div className="th-apex-demo-banner">
            <strong>Demo Telehealth Room:</strong> Video connections here are simulated for template demonstration.
          </div>
          <div className="th-section-header">
            <span className="th-eyebrow">24/7 Telehealth</span>
            <h1 className="th-section-title">Apex Virtual Visits</h1>
            <p className="th-section-subtitle">Choose an on-demand urgent video visit in under 10 minutes or schedule a specialty follow-up.</p>
          </div>
          <div className="th-grid-2">
            <div className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <span className="th-tag">On-Demand · Wait ~6 Min</span>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 700 }}>Start Immediate Video Care</h2>
              <p style={{ color: 'var(--th-muted)', fontSize: '0.9rem' }}>For sinus infections, rashes, seasonal allergies, UTI symptoms, and medication refills.</p>
              <button type="button" onClick={() => setOnDemandStarted(true)} className="th-btn th-btn-primary">
                Join Virtual Waiting Room (Demo)
              </button>
              {onDemandStarted && (
                <div style={{ padding: 14, borderRadius: 10, background: 'color-mix(in srgb, var(--th-primary) 10%, transparent)', fontSize: '0.86rem' }}>
                  ✓ You are #1 in the demo virtual queue. Dr. Sofia Alvarez will connect momentarily.
                </div>
              )}
              <hr style={{ borderColor: 'var(--th-border)', width: '100%' }} />
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Scheduled Specialty Video Visit</h3>
              <button type="button" onClick={() => onNavigate('appointments')} className="th-btn th-btn-secondary">
                Schedule Specialty Virtual Visit →
              </button>
            </div>

            <div className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Pre-Visit Device Checklist</h2>
              <p style={{ fontSize: '0.86rem', color: 'var(--th-muted)' }}>Verify your setup before joining your video room:</p>
              {(
                [
                  ['camera', 'Webcam / front camera enabled'],
                  ['mic', 'Microphone & speakers tested'],
                  ['internet', 'Stable Wi-Fi or 4G/5G connection'],
                  ['privacy', 'Seated in a quiet, private space'],
                ] as const
              ).map(([k, label]) => (
                <label key={k} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.9rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={deviceChecks[k]}
                    onChange={(e) => setDeviceChecks({ ...deviceChecks, [k]: e.target.checked })}
                  />
                  <span>{label}</span>
                </label>
              ))}
              <div style={{ marginTop: 8, fontWeight: 700, fontSize: '0.88rem', color: allReady ? 'var(--th-primary)' : 'var(--th-muted)' }}>
                {allReady ? '✓ All checks passed — ready for video!' : 'Complete all 4 items above.'}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // 8. VIRTUAL SECOND OPINION
  if (page === 'second-opinion') {
    return (
      <section className="th-section">
        <div className="th-container">
          <div className="th-apex-demo-banner">
            <strong>Demo File Upload &amp; Review:</strong> No real medical records are transmitted. Select a sample document below.
          </div>
          <div className="th-grid-2">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const status = `Case #VSO-${Math.floor(100 + Math.random() * 899)} submitted (${soSpecialty}) with ${demoFile} — Status: Assigned to Specialist Panel`;
                setSecondOpStatus(status);
                try { localStorage.setItem(SECOND_OP_KEY, status); } catch { /* ignore */ }
              }}
              className="th-card"
              style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
            >
              <span className="th-eyebrow">Global Specialist Review</span>
              <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Request a Virtual Second Opinion</h1>
              <select className="th-select" value={soSpecialty} onChange={(e) => setSoSpecialty(e.target.value)}>
                <option>Cardiology</option>
                <option>Oncology</option>
                <option>Neurology</option>
                <option>Orthopedics</option>
              </select>
              <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                Select Demo Medical Record File
                <select className="th-select" style={{ marginTop: 4 }} value={demoFile} onChange={(e) => setDemoFile(e.target.value)}>
                  <option>MRI_Spine_Report_Demo.pdf</option>
                  <option>Echocardiogram_Summary_Demo.pdf</option>
                  <option>Pathology_Biopsy_Demo.pdf</option>
                </select>
              </label>
              <textarea className="th-input" rows={4} placeholder="Questions for our specialist team..." value={soNotes} onChange={(e) => setSoNotes(e.target.value)} required />
              <button type="submit" className="th-btn th-btn-primary">Submit Second Opinion Request</button>
            </form>

            <div className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Case Status Tracker</h2>
              {secondOpStatus ? (
                <div style={{ padding: 14, borderRadius: 10, background: 'color-mix(in srgb, var(--th-primary) 10%, transparent)', fontSize: '0.9rem' }}>
                  <strong>Active Request:</strong>
                  <p style={{ marginTop: 6 }}>{secondOpStatus}</p>
                </div>
              ) : (
                <p style={{ color: 'var(--th-muted)', fontSize: '0.9rem' }}>
                  Submit the form to preview your live case status and 5-business-day turnaround timeline.
                </p>
              )}
              <div style={{ fontSize: '0.86rem', color: 'var(--th-muted)' }}>
                Includes written specialist report + optional 30-minute video review with your local physician.
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // 9. EXPRESS & URGENT CARE
  return (
    <section className="th-section">
      <div className="th-container">
        <div className="th-section-header">
          <span className="th-eyebrow">Walk-In &amp; Same-Day</span>
          <h1 className="th-section-title">Express &amp; Urgent Care</h1>
          <p className="th-section-subtitle">Open daily 8:00 AM – 8:00 PM for minor injuries, fevers, X-rays, and rapid lab tests.</p>
        </div>

        {/* Interactive "Where should I go?" Guide */}
        <div className="th-card" style={{ marginBottom: 28 }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 10 }}>Where Should I Go? (Quick Triage Guide)</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
            <button type="button" onClick={() => setTriageSymptom('chest')} className={`th-pill ${triageSymptom === 'chest' ? 'is-active' : ''}`}>Chest Pain / Trouble Breathing</button>
            <button type="button" onClick={() => setTriageSymptom('sprain')} className={`th-pill ${triageSymptom === 'sprain' ? 'is-active' : ''}`}>Sprain, Cut, or Earache</button>
            <button type="button" onClick={() => setTriageSymptom('fever')} className={`th-pill ${triageSymptom === 'fever' ? 'is-active' : ''}`}>Mild Cold, Rash, or Refill</button>
          </div>
          {triageSymptom === 'chest' && (
            <div style={{ padding: 12, borderRadius: 8, background: '#fee2e2', color: '#991b1b', fontWeight: 600 }}>
              Call 911 or go immediately to the nearest Emergency Room (Apex Main Campus or North Regional).
            </div>
          )}
          {triageSymptom === 'sprain' && (
            <div style={{ padding: 12, borderRadius: 8, background: 'color-mix(in srgb, var(--th-primary) 12%, transparent)', fontWeight: 600 }}>
              Recommended: Apex Urgent Care — X-ray, stitches, and rapid testing available with ~14 min wait.
            </div>
          )}
          {triageSymptom === 'fever' && (
            <div style={{ padding: 12, borderRadius: 8, background: 'color-mix(in srgb, var(--th-primary) 12%, transparent)', fontWeight: 600 }}>
              Recommended: Express Care or 24/7 Virtual Visit from home.
            </div>
          )}
        </div>

        <div className="th-grid-2">
          {APEX_LOCATIONS.filter((l) => l.type === 'Express Care' || l.type === 'Outpatient Center').map((loc) => (
            <div key={loc.id} className="th-card">
              <span className="th-tag">{loc.type}</span>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 8 }}>{loc.name}</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--th-muted)', margin: '6px 0' }}>{loc.address}, {loc.city}</p>
              <div style={{ fontSize: '0.84rem', marginBottom: 12 }}>{loc.hours}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {loc.services.map((s) => <span key={s} className="th-tag">{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
