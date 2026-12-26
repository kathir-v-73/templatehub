import React, { useState } from 'react';
import { ApexPageId } from '../apexData';

interface ApexPortalProps {
  page: 'myhealth' | 'patients-visitors' | 'billing-insurance';
  onNavigate: (page: ApexPageId) => void;
}

export const ApexPortal: React.FC<ApexPortalProps> = ({ page, onNavigate }) => {
  // MyHealth Demo Portal State
  const [loggedIn, setLoggedIn] = useState(false);
  const [demoUser, setDemoUser] = useState('jordan.taylor@demo.local');
  const [portalTab, setPortalTab] = useState<'overview' | 'results' | 'rx' | 'messages' | 'billing'>('overview');
  const [rxRefilled, setRxRefilled] = useState<string[]>([]);
  const [msgReply, setMsgReply] = useState('');
  const [messages, setMessages] = useState([
    { from: 'Dr. Elena Rostova, MD', date: 'Dec 20', text: 'Your lipid panel looks great! Keep up the 30-minute daily walks.' },
  ]);
  const [billPaid, setBillPaid] = useState(false);

  // Cost Estimator & Records Request State
  const [estService, setEstService] = useState('MRI Brain Scan ($680 est.)');
  const [estPlan, setEstPlan] = useState('BlueCross PPO (80% covered)');
  const [recordsRequested, setRecordsRequested] = useState(false);

  // 10. APEX MYHEALTH PORTAL
  if (page === 'myhealth') {
    if (!loggedIn) {
      return (
        <section className="th-section">
          <div className="th-container" style={{ maxWidth: 480 }}>
            <div className="th-apex-demo-banner">
              <strong>Demo Patient Portal:</strong> No password verification or real patient data. Click Sign In to explore the MyHealth dashboard.
            </div>
            <form
              onSubmit={(e) => { e.preventDefault(); setLoggedIn(true); }}
              className="th-card"
              style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: 32 }}
            >
              <span className="th-eyebrow">Apex MyHealth</span>
              <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Sign In to Patient Portal</h1>
              <input className="th-input" value={demoUser} onChange={(e) => setDemoUser(e.target.value)} required />
              <input className="th-input" type="password" defaultValue="demo-password" required />
              <button type="submit" className="th-btn th-btn-primary">Enter MyHealth Dashboard (Demo)</button>
            </form>
          </div>
        </section>
      );
    }

    return (
      <section className="th-section">
        <div className="th-container">
          <div className="th-apex-demo-banner" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <span><strong>Signed in as Demo Patient:</strong> Jordan Taylor ({demoUser}) · Family Access: Maya Taylor (Daughter)</span>
            <button type="button" onClick={() => setLoggedIn(false)} className="th-btn th-btn-secondary" style={{ padding: '4px 10px', fontSize: '0.78rem' }}>
              Sign Out
            </button>
          </div>

          <div className="th-filter-bar">
            {(
              [
                ['overview', 'Dashboard & Visit Summaries'],
                ['results', 'Test Results & Immunizations'],
                ['rx', 'Prescriptions'],
                ['messages', 'Care Team Messages'],
                ['billing', 'Bills & Demo Payment'],
              ] as const
            ).map(([id, label]) => (
              <button key={id} type="button" onClick={() => setPortalTab(id)} className={`th-pill ${portalTab === id ? 'is-active' : ''}`}>
                {label}
              </button>
            ))}
          </div>

          {portalTab === 'overview' && (
            <div className="th-grid-3">
              <div className="th-card">
                <span className="th-tag">Upcoming Visit</span>
                <h3 style={{ fontWeight: 700, marginTop: 8 }}>Dr. Elena Rostova, MD</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--th-muted)', marginTop: 4 }}>Dec 29, 2026 · 2:30 PM · Main Campus</p>
                <button type="button" onClick={() => onNavigate('appointments')} className="th-btn th-btn-secondary" style={{ marginTop: 12, width: '100%' }}>Manage Visit</button>
              </div>
              <div className="th-card">
                <span className="th-tag">Recent Visit Summary</span>
                <h3 style={{ fontWeight: 700, marginTop: 8 }}>Annual Wellness Exam</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--th-muted)', marginTop: 4 }}>BP 116/74 mmHg · Resting HR 62 bpm · Dr. Sofia Alvarez</p>
              </div>
              <div className="th-card">
                <span className="th-tag">Family Proxy Access</span>
                <h3 style={{ fontWeight: 700, marginTop: 8 }}>Maya Taylor (Pediatric)</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--th-muted)', marginTop: 4 }}>Immunizations up to date · School physical PDF ready.</p>
              </div>
            </div>
          )}

          {portalTab === 'results' && (
            <div className="th-grid-2">
              <div className="th-card">
                <h3 style={{ fontWeight: 700, marginBottom: 10 }}>Recent Lab &amp; Diagnostic Results</h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.9rem' }}>
                  <li><strong>Comprehensive Lipid Panel:</strong> Total 168 mg/dL (Normal) — Dec 18</li>
                  <li><strong>HbA1c:</strong> 5.2% (Optimal) — Dec 18</li>
                  <li><strong>Vitamin D, 25-OH:</strong> 42 ng/mL (Normal) — Nov 30</li>
                </ul>
              </div>
              <div className="th-card">
                <h3 style={{ fontWeight: 700, marginBottom: 10 }}>Immunization &amp; Medical Records</h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.9rem' }}>
                  <li><strong>Influenza 2026–27:</strong> Completed Oct 14, 2026</li>
                  <li><strong>Tdap Booster:</strong> Completed May 2023</li>
                  <li><strong>Records Export:</strong> Ready as Continuity of Care XML/PDF (Demo)</li>
                </ul>
              </div>
            </div>
          )}

          {portalTab === 'rx' && (
            <div className="th-card">
              <h3 style={{ fontWeight: 700, marginBottom: 12 }}>Active Prescriptions</h3>
              {[
                { name: 'Atorvastatin 10mg', info: '1 tablet daily · 2 refills remaining' },
                { name: 'Fluticasone Nasal Spray', info: 'As needed · 1 refill remaining' },
              ].map((rx) => (
                <div key={rx.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--th-border)' }}>
                  <div>
                    <strong>{rx.name}</strong>
                    <div style={{ fontSize: '0.82rem', color: 'var(--th-muted)' }}>{rx.info}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setRxRefilled([...rxRefilled, rx.name])}
                    className="th-btn th-btn-secondary"
                  >
                    {rxRefilled.includes(rx.name) ? '✓ Refill Sent (Demo)' : 'Request Refill'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {portalTab === 'messages' && (
            <div className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h3 style={{ fontWeight: 700 }}>Care Team Inbox</h3>
              {messages.map((m, idx) => (
                <div key={idx} style={{ padding: 12, borderRadius: 8, background: 'color-mix(in srgb, var(--th-primary) 7%, transparent)' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700 }}>{m.from} · {m.date}</div>
                  <div style={{ fontSize: '0.9rem', marginTop: 4 }}>{m.text}</div>
                </div>
              ))}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!msgReply.trim()) return;
                  setMessages([...messages, { from: 'Jordan Taylor (You)', date: 'Just now', text: msgReply.trim() }]);
                  setMsgReply('');
                }}
                style={{ display: 'flex', gap: 8 }}
              >
                <input className="th-input" placeholder="Write a demo message to your care team..." value={msgReply} onChange={(e) => setMsgReply(e.target.value)} />
                <button type="submit" className="th-btn th-btn-primary">Send</button>
              </form>
            </div>
          )}

          {portalTab === 'billing' && (
            <div className="th-card">
              <h3 style={{ fontWeight: 700, marginBottom: 8 }}>Current Statement Balance: {billPaid ? '$0.00' : '$125.00'}</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--th-muted)', marginBottom: 14 }}>
                Statement #APX-8841 · Preventive Cardiology Copay (Demo — never enter real card details)
              </p>
              <button type="button" onClick={() => setBillPaid(true)} className="th-btn th-btn-primary" disabled={billPaid}>
                {billPaid ? '✓ Paid in Full (Demo)' : 'Pay $125.00 (Demo Payment)'}
              </button>
            </div>
          )}
        </div>
      </section>
    );
  }

  // 11. PATIENTS & VISITORS
  if (page === 'patients-visitors') {
    return (
      <section className="th-section">
        <div className="th-container">
          <div className="th-section-header">
            <span className="th-eyebrow">Hospital Guide</span>
            <h1 className="th-section-title">Patients &amp; Visitors</h1>
            <p className="th-section-subtitle">Everything needed for smooth check-in, surgery preparation, discharge, and support services.</p>
          </div>
          <div className="th-grid-3">
            {[
              { title: 'Appointment Checklist', body: 'Bring photo ID, insurance card, current medication bottles, and any outside imaging on CD or MyHealth.' },
              { title: 'Admissions & Registration', body: 'Pre-register online via Apex MyHealth 48 hours ahead to skip lobby paperwork.' },
              { title: 'Surgery Preparation', body: 'Follow fasting instructions (nothing after midnight unless directed), arrange a ride home, and leave jewelry at home.' },
              { title: 'Discharge & Home Care', body: 'Your nurse provides printed medication schedules, follow-up dates, and a 24/7 post-op nurse line.' },
              { title: 'Travel & Lodging', body: 'Partner hotels within 0.5 miles offer discounted patient family rates and complimentary campus shuttles.' },
              { title: 'Language & Spiritual Care', body: '24/7 medical interpreters in 40+ languages, ASL video tablets, and an interfaith chapel on Level 2.' },
            ].map((item) => (
              <div key={item.title} className="th-card">
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 8 }}>{item.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--th-muted)' }}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // 12. BILLING & INSURANCE
  return (
    <section className="th-section">
      <div className="th-container">
        <div className="th-apex-demo-banner">
          <strong>Demo Billing Tools:</strong> Cost estimates and payments are illustrative demos. Never enter real credit card numbers.
        </div>
        <div className="th-section-header">
          <span className="th-eyebrow">Financial Clarity</span>
          <h1 className="th-section-title">Billing, Insurance &amp; Records</h1>
        </div>
        <div className="th-grid-2">
          <div className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Accepted Insurance Plans</h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--th-muted)' }}>
              Aetna, Anthem BlueCross BlueShield, Cigna, Humana, Medicare, Medicaid, UnitedHealthcare, and TRICARE.
            </p>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: 8 }}>Interactive Cost Estimator</h3>
            <select className="th-select" value={estService} onChange={(e) => setEstService(e.target.value)}>
              <option>MRI Brain Scan ($680 est.)</option>
              <option>Specialist Consultation ($180 est.)</option>
              <option>Comprehensive Blood Panel ($110 est.)</option>
            </select>
            <select className="th-select" value={estPlan} onChange={(e) => setEstPlan(e.target.value)}>
              <option>BlueCross PPO (80% covered)</option>
              <option>Aetna HDHP (After Deductible)</option>
              <option>Self-Pay Prompt Discount (35% off)</option>
            </select>
            <div style={{ padding: 12, borderRadius: 8, background: 'color-mix(in srgb, var(--th-primary) 10%, transparent)', fontWeight: 700 }}>
              Estimated Out-of-Pocket: {estPlan.includes('80%') ? '$136' : estPlan.includes('35%') ? '$442' : '$680'} (Demo)
            </div>
          </div>

          <div className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Pay Bill, Financial Aid &amp; Records</h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--th-muted)' }}>
              Need interest-free payment plans or charity care? Our financial counselors assist uninsured and underinsured families.
            </p>
            <button type="button" onClick={() => onNavigate('myhealth')} className="th-btn th-btn-primary">
              Go to Demo Bill Pay in MyHealth
            </button>
            <button type="button" onClick={() => setRecordsRequested(true)} className="th-btn th-btn-secondary">
              {recordsRequested ? '✓ Medical Records Request Logged (Demo)' : 'Request Medical Records Copy (Demo)'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
