import React, { useState } from 'react';
import { clampText, getTodayIso, isNotPastDate, isValidPhone } from '../../shared/templateUtils';
import {
  SURYA_DOCTORS,
  SURYA_LOCATIONS,
  SURYA_PACKAGES,
  SURYA_PORTAL_DATA,
  SURYA_SPECIALTIES,
  SuryaPageId,
} from '../suryaData';
import { T2_IMAGES } from '../suryaImages';

export const SuryaAppointmentsPage: React.FC<{ initialDoctorId?: string }> = ({ initialDoctorId }) => {
  const initialDoc = SURYA_DOCTORS.find((d) => d.id === initialDoctorId) || SURYA_DOCTORS[0];
  const [deptId, setDeptId] = useState(initialDoc.specialtyId);
  const [docId, setDocId] = useState(initialDoc.id);
  const [date, setDate] = useState('2026-12-30');
  const [slot, setSlot] = useState(initialDoc.slots[0]);
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmed, setConfirmed] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const deptDocs = SURYA_DOCTORS.filter((d) => d.specialtyId === deptId);
  const activeDoc = SURYA_DOCTORS.find((d) => d.id === docId) || deptDocs[0] || SURYA_DOCTORS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) {
      setError('Please enter a sample visitor name.');
      setConfirmed(null);
      return;
    }
    if (!isValidPhone(phone)) {
      setError('Please enter a valid 8–15 digit demo phone number.');
      setConfirmed(null);
      return;
    }
    if (!isNotPastDate(date)) {
      setError('Please select today or a future date.');
      setConfirmed(null);
      return;
    }
    setError(null);
    setConfirmed(
      `Demo Booking Confirmed (No real patient data stored): ${activeDoc.name} for ${clampText(patientName.trim(), 80)} on ${date} at ${slot} (${activeDoc.campus}).`
    );
  };

  return (
    <div style={{ maxWidth: 840, margin: '0 auto', background: '#FFFFFF', borderRadius: 14, border: '1px solid #E2E8F0', padding: 24 }}>
      <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0D9488' }}>DEMO APPOINTMENT SCHEDULER</span>
      <h1 style={{ margin: '6px 0 6px', fontSize: '1.6rem', fontWeight: 800 }}>Book a Hospital Appointment</h1>
      <p style={{ margin: '0 0 18px', fontSize: '0.84rem', color: '#475569' }}>
        Simulated booking flow — please do not enter real patient or payment details.
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.82rem', fontWeight: 700 }}>
            Department
            <select
              value={deptId}
              onChange={(e) => {
                const nextDept = e.target.value;
                setDeptId(nextDept);
                const first = SURYA_DOCTORS.find((d) => d.specialtyId === nextDept);
                if (first) {
                  setDocId(first.id);
                  setSlot(first.slots[0]);
                }
              }}
              style={{ padding: '9px 10px', borderRadius: 8, border: '1px solid #CBD5E1' }}
            >
              {SURYA_SPECIALTIES.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.82rem', fontWeight: 700 }}>
            Doctor
            <select
              value={activeDoc.id}
              onChange={(e) => {
                setDocId(e.target.value);
                const found = SURYA_DOCTORS.find((d) => d.id === e.target.value);
                if (found) setSlot(found.slots[0]);
              }}
              style={{ padding: '9px 10px', borderRadius: 8, border: '1px solid #CBD5E1' }}
            >
              {(deptDocs.length > 0 ? deptDocs : SURYA_DOCTORS).map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.82rem', fontWeight: 700 }}>
            Preferred Date
            <input type="date" min={getTodayIso()} value={date} onChange={(e) => setDate(e.target.value)} style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #CBD5E1' }} />
          </label>
        </div>

        <div>
          <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 6 }}>Select Slot</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {activeDoc.slots.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSlot(s)}
                style={{
                  padding: '8px 14px',
                  borderRadius: 8,
                  border: slot === s ? '2px solid #0D9488' : '1px solid #CBD5E1',
                  background: slot === s ? '#ECFDF5' : '#FFFFFF',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.82rem', fontWeight: 700 }}>
            Sample Name (Demo)
            <input
              type="text"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="e.g. Demo Visitor"
              style={{ padding: '9px 10px', borderRadius: 8, border: '1px solid #CBD5E1' }}
            />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.82rem', fontWeight: 700 }}>
            Demo Phone
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 9000000000"
              style={{ padding: '9px 10px', borderRadius: 8, border: '1px solid #CBD5E1' }}
            />
          </label>
        </div>

        {error && <div role="alert" style={{ color: '#DC2626', fontSize: '0.82rem', fontWeight: 700 }}>{error}</div>}
        {confirmed && (
          <div role="status" style={{ background: '#ECFDF5', border: '1px solid #6EE7B7', color: '#065F46', padding: 12, borderRadius: 8, fontSize: '0.85rem', fontWeight: 700 }}>
            {confirmed}
          </div>
        )}

        <button
          type="submit"
          style={{ alignSelf: 'flex-start', background: '#0D9488', color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '11px 20px', fontWeight: 800, cursor: 'pointer' }}
        >
          Confirm Demo Appointment
        </button>
      </form>
    </div>
  );
};

export const SuryaVideoConsultPage: React.FC<{ onNavigate: (page: SuryaPageId) => void }> = ({ onNavigate }) => {
  const [joined, setJoined] = useState(false);

  return (
    <div style={{ maxWidth: 1020, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 20 }}>
      <div style={{ background: '#FFFFFF', borderRadius: 14, border: '1px solid #E2E8F0', padding: 24 }}>
        <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#7C3AED' }}>TELEMEDICINE · SIMULATED VIDEO</span>
        <h1 style={{ margin: '6px 0 10px', fontSize: '1.6rem', fontWeight: 800 }}>SuryaMed Video Consultation</h1>
        <p style={{ color: '#475569', fontSize: '0.88rem', lineHeight: 1.6 }}>
          Connect with senior consultants from home in English, Tamil, or Hindi. All video rooms below are simulated for demo purposes.
        </p>
        <ul style={{ paddingLeft: 18, color: '#334155', fontSize: '0.85rem', lineHeight: 1.8 }}>
          <li>✓ Camera & Microphone Readiness Check (Simulated)</li>
          <li>✓ Digital Prescription PDF in Patient Portal</li>
          <li>✓ 7-Day Free Follow-Up Chat (Demo)</li>
        </ul>
        <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setJoined((v) => !v)}
            style={{ background: '#7C3AED', color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '10px 16px', fontWeight: 700, cursor: 'pointer' }}
          >
            {joined ? 'Leave Demo Video Room' : 'Launch Demo Video Room'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('appointments')}
            style={{ background: '#F1F5F9', color: '#0F172A', border: '1px solid #CBD5E1', borderRadius: 8, padding: '10px 16px', fontWeight: 700, cursor: 'pointer' }}
          >
            Schedule Later
          </button>
        </div>
        {joined && (
          <div style={{ marginTop: 14, background: '#F5F3FF', border: '1px solid #DDD6FE', color: '#5B21B6', padding: 12, borderRadius: 8, fontSize: '0.82rem', fontWeight: 700 }}>
            Demo Video Room Active: Waiting for sample consultant connection (no camera/mic accessed).
          </div>
        )}
      </div>

      <div style={{ background: '#0F172A', borderRadius: 14, overflow: 'hidden', border: '1px solid #1E293B' }}>
        <img src={T2_IMAGES.videoConsult} alt="Video Consultation Demo" style={{ width: '100%', height: 280, objectFit: 'cover' }} />
        <div style={{ padding: 16, color: '#E2E8F0', fontSize: '0.82rem' }}>
          <strong>Encrypted Tele-OPD Preview (Sample)</strong> · Average wait time: 6 mins
        </div>
      </div>
    </div>
  );
};

export const SuryaPackagesPage: React.FC = () => {
  const [bookedPkg, setBookedPkg] = useState<string | null>(null);

  return (
    <div style={{ maxWidth: 1120, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#D97706' }}>PREVENTIVE WELLNESS · SAMPLE INR PRICING</span>
        <h1 style={{ margin: '6px 0 4px', fontSize: '1.65rem', fontWeight: 800 }}>Health Check Packages</h1>
        <p style={{ margin: 0, fontSize: '0.85rem', color: '#475569' }}>Compare test inclusions and book a simulated morning fasting slot.</p>
      </div>

      {bookedPkg && (
        <div style={{ background: '#ECFDF5', border: '1px solid #6EE7B7', color: '#065F46', padding: 12, borderRadius: 8, fontWeight: 700, fontSize: '0.85rem' }}>
          Demo Package Reserved: {bookedPkg} (No payment charged).
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
        {SURYA_PACKAGES.map((pkg) => (
          <div key={pkg.id} style={{ background: '#FFFFFF', borderRadius: 12, border: '1px solid #E2E8F0', padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
            <div>
              <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#0D9488' }}>{pkg.testsCount} TESTS · {pkg.recommendedFor}</div>
              <h2 style={{ margin: '6px 0', fontSize: '1.1rem', fontWeight: 800 }}>{pkg.name}</h2>
              <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#064E3B', marginBottom: 10 }}>
                {pkg.priceInr} <span style={{ fontSize: '0.8rem', color: '#94A3B8', textDecoration: 'line-through' }}>{pkg.originalInr}</span>
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.82rem', color: '#334155', lineHeight: 1.7 }}>
                {pkg.inclusions.map((inc) => (
                  <li key={inc}>{inc}</li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => setBookedPkg(pkg.name)}
              style={{ background: '#0D9488', color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '10px 14px', fontWeight: 700, cursor: 'pointer' }}
            >
              Book Package (Demo)
            </button>
          </div>
        ))}
      </div>

      <div style={{ background: '#FFFFFF', borderRadius: 12, border: '1px solid #E2E8F0', padding: 18, overflowX: 'auto' }}>
        <h2 style={{ margin: '0 0 10px', fontSize: '1.1rem', fontWeight: 800 }}>Quick Comparison (Sample)</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
          <thead>
            <tr style={{ background: '#F8FAFC', textAlign: 'left' }}>
              <th style={{ padding: 10, borderBottom: '1px solid #E2E8F0' }}>Package</th>
              <th style={{ padding: 10, borderBottom: '1px solid #E2E8F0' }}>Total Tests</th>
              <th style={{ padding: 10, borderBottom: '1px solid #E2E8F0' }}>Fasting</th>
              <th style={{ padding: 10, borderBottom: '1px solid #E2E8F0' }}>Sample Price</th>
            </tr>
          </thead>
          <tbody>
            {SURYA_PACKAGES.map((p) => (
              <tr key={`row-${p.id}`}>
                <td style={{ padding: 10, borderBottom: '1px solid #F1F5F9', fontWeight: 700 }}>{p.name}</td>
                <td style={{ padding: 10, borderBottom: '1px solid #F1F5F9' }}>{p.testsCount}</td>
                <td style={{ padding: 10, borderBottom: '1px solid #F1F5F9' }}>{p.fasting}</td>
                <td style={{ padding: 10, borderBottom: '1px solid #F1F5F9', fontWeight: 700, color: '#064E3B' }}>{p.priceInr}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const SuryaPortalPage: React.FC = () => {
  const [paidIds, setPaidIds] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ background: '#0F172A', color: '#FFFFFF', borderRadius: 14, padding: 20, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div style={{ fontSize: '0.72rem', color: '#5EEAD4', fontWeight: 700 }}>PATIENT PORTAL · DEMO ACCOUNT (SAMPLE DATA)</div>
          <h1 style={{ margin: '4px 0', fontSize: '1.5rem', fontWeight: 800 }}>{SURYA_PORTAL_DATA.patientName}</h1>
          <div style={{ fontSize: '0.8rem', color: '#94A3B8' }}>UHID: {SURYA_PORTAL_DATA.uhid}</div>
        </div>
        <div style={{ alignSelf: 'center', fontSize: '0.78rem', background: 'rgba(255,255,255,0.1)', padding: '6px 12px', borderRadius: 8 }}>
          No real patient records or payments are processed.
        </div>
      </div>

      {toast && (
        <div style={{ background: '#ECFDF5', border: '1px solid #6EE7B7', color: '#065F46', padding: 10, borderRadius: 8, fontSize: '0.82rem', fontWeight: 700 }}>
          {toast}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 16 }}>
        <div style={{ background: '#FFFFFF', borderRadius: 12, border: '1px solid #E2E8F0', padding: 18 }}>
          <h2 style={{ margin: '0 0 12px', fontSize: '1.08rem', fontWeight: 800 }}>Sample Lab Reports</h2>
          {SURYA_PORTAL_DATA.reports.map((r) => (
            <div key={r.id} style={{ padding: '10px 0', borderBottom: '1px solid #F1F5F9', display: 'flex', justifyContent: 'space-between', gap: 8 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>{r.title}</div>
                <div style={{ fontSize: '0.75rem', color: '#64748B' }}>{r.date} · {r.status}</div>
              </div>
              <button
                type="button"
                onClick={() => setToast(`Downloaded sample PDF preview for "${r.title}".`)}
                style={{ alignSelf: 'center', background: '#F1F5F9', border: '1px solid #CBD5E1', borderRadius: 6, padding: '5px 10px', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}
              >
                View
              </button>
            </div>
          ))}
        </div>

        <div style={{ background: '#FFFFFF', borderRadius: 12, border: '1px solid #E2E8F0', padding: 18 }}>
          <h2 style={{ margin: '0 0 12px', fontSize: '1.08rem', fontWeight: 800 }}>Sample Prescriptions</h2>
          {SURYA_PORTAL_DATA.prescriptions.map((p) => (
            <div key={p.id} style={{ padding: '10px 0', borderBottom: '1px solid #F1F5F9' }}>
              <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>{p.doctor} · {p.date}</div>
              <div style={{ fontSize: '0.8rem', color: '#475569', marginTop: 3 }}>{p.summary}</div>
            </div>
          ))}
        </div>

        <div style={{ background: '#FFFFFF', borderRadius: 12, border: '1px solid #E2E8F0', padding: 18 }}>
          <h2 style={{ margin: '0 0 12px', fontSize: '1.08rem', fontWeight: 800 }}>Sample Bills</h2>
          {SURYA_PORTAL_DATA.bills.map((b) => {
            const isPaid = b.status.startsWith('Paid') || paidIds.includes(b.id);
            return (
              <div key={b.id} style={{ padding: '10px 0', borderBottom: '1px solid #F1F5F9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>{b.item}</div>
                  <div style={{ fontSize: '0.76rem', color: '#475569' }}>{b.amount} · {isPaid ? 'Paid (Demo)' : b.status}</div>
                </div>
                {!isPaid && (
                  <button
                    type="button"
                    onClick={() => {
                      setPaidIds((prev) => [...prev, b.id]);
                      setToast(`Simulated demo payment completed for ${b.item} (${b.amount}).`);
                    }}
                    style={{ background: '#0D9488', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '6px 10px', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}
                  >
                    Pay Demo
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const SuryaInternationalPage: React.FC = () => {
  const [sent, setSent] = useState(false);

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 22 }}>
      <section style={{ background: '#FFFFFF', borderRadius: 14, border: '1px solid #E2E8F0', overflow: 'hidden', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))' }}>
        <img src={T2_IMAGES.internationalDesk} alt="International Patient Lounge" style={{ width: '100%', height: '100%', minHeight: 240, objectFit: 'cover' }} />
        <div style={{ padding: 24 }}>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0D9488' }}>GLOBAL PATIENT DESK · SAMPLE INFO</span>
          <h1 style={{ margin: '6px 0 10px', fontSize: '1.65rem', fontWeight: 800 }}>International Patients</h1>
          <p style={{ color: '#475569', fontSize: '0.88rem', lineHeight: 1.65 }}>
            Dedicated medical visa invitation letters, airport pickup coordination, multilingual translators, and transparent sample treatment estimates.
          </p>
          <button
            type="button"
            onClick={() => setSent(true)}
            style={{ background: '#0D9488', color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '10px 16px', fontWeight: 700, cursor: 'pointer' }}
          >
            Request Sample Cost Estimate (Demo)
          </button>
          {sent && (
            <div style={{ marginTop: 12, background: '#ECFDF5', color: '#065F46', padding: 10, borderRadius: 8, fontSize: '0.82rem', fontWeight: 700 }}>
              Demo inquiry logged locally — no personal data submitted.
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export const SuryaEmergencyPage: React.FC = () => {
  const [dispatched, setDispatched] = useState(false);

  return (
    <div style={{ maxWidth: 1120, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 22 }}>
      <section style={{ background: '#7F1D1D', color: '#FFFFFF', borderRadius: 14, padding: 24, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#FECACA' }}>24×7 TRAUMA & CARDIAC HELPLINE</span>
          <h1 style={{ margin: '6px 0 8px', fontSize: '1.8rem', fontWeight: 800 }}>Emergency Dial 1066</h1>
          <p style={{ margin: '0 0 16px', color: '#FEE2E2', fontSize: '0.88rem', lineHeight: 1.6 }}>
            GPS-equipped ACLS ambulances across Chennai, Bengaluru, and Hyderabad. The button below simulates dispatch for demo purposes only.
          </p>
          <button
            type="button"
            onClick={() => setDispatched(true)}
            style={{ background: '#F59E0B', color: '#0F172A', border: 'none', borderRadius: 8, padding: '11px 18px', fontWeight: 800, cursor: 'pointer' }}
          >
            Simulate Ambulance Dispatch (Demo)
          </button>
          {dispatched && (
            <div style={{ marginTop: 12, background: 'rgba(255,255,255,0.14)', padding: 10, borderRadius: 8, fontSize: '0.82rem' }}>
              Demo Dispatch Confirmed: ACLS Unit #SM-14 ETA 9 mins (Simulated).
            </div>
          )}
        </div>
        <img src={T2_IMAGES.ambulance} alt="SuryaMed Emergency Ambulance" style={{ width: '100%', height: 210, objectFit: 'cover', borderRadius: 10 }} />
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
        {SURYA_LOCATIONS.map((loc) => (
          <div key={loc.id} style={{ background: '#FFFFFF', borderRadius: 12, border: '1px solid #E2E8F0', padding: 18 }}>
            <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#0D9488' }}>{loc.beds}</div>
            <h2 style={{ margin: '4px 0 8px', fontSize: '1.05rem', fontWeight: 800 }}>{loc.name}</h2>
            <div style={{ fontSize: '0.82rem', color: '#475569', lineHeight: 1.6 }}>
              <div>{loc.address}</div>
              <div style={{ marginTop: 6, fontWeight: 700, color: '#0F172A' }}>{loc.phone}</div>
              <div style={{ fontSize: '0.76rem', color: '#64748B' }}>{loc.hours}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ background: '#FFFFFF', borderRadius: 12, border: '1px solid #E2E8F0', padding: 18 }}>
        <h2 style={{ margin: '0 0 8px', fontSize: '1.1rem', fontWeight: 800 }}>Campus Network Map (Sample Graphic)</h2>
        <div style={{ background: '#ECFDF5', border: '1px dashed #10B981', borderRadius: 10, padding: 24, textAlign: 'center', color: '#065F46', fontSize: '0.85rem', fontWeight: 700 }}>
          Chennai (Greams Road) · Bengaluru (Whitefield) · Hyderabad (Jubilee Hills) — Interactive Demo Campus Pins
        </div>
      </div>
    </div>
  );
};
