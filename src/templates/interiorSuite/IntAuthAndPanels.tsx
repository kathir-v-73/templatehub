import React, { useState } from 'react';
import { IntSession, assertIntRole, authenticateIntUser, registerIntClient } from './intAuthService';
import { DEMO_INT_ACCOUNTS } from './intStore';
import { IntPageId, IntRole, IntSharedState, IntTemplateConfig } from './intTypes';

interface AuthProps {
  cfg: IntTemplateConfig;
  state: IntSharedState;
  onUpdateState: (next: IntSharedState) => void;
  onLoginSuccess: (sess: IntSession) => void;
  onNavigate: (page: IntPageId) => void;
}

export const IntAuthScreen: React.FC<AuthProps> = ({ cfg, state, onUpdateState, onLoginSuccess, onNavigate }) => {
  const [mode, setMode] = useState<'signin' | 'signup' | 'forgot'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setErr(null);
    setInfo(null);
    if (mode === 'forgot') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setErr('Enter valid email.');
      setInfo(`Demo Reset Link Sent to ${email.trim()}.`);
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 120));
    try {
      if (mode === 'signin') {
        const res = await authenticateIntUser(state, email, password);
        if (!res.ok) setErr(res.error);
        else onLoginSuccess(res.session);
      } else {
        const res = await registerIntClient(state, name, email, password);
        if (!res.ok) setErr(res.error);
        else {
          onUpdateState({ ...state, accounts: [...state.accounts, res.account] });
          onLoginSuccess(res.session);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 520, margin: '0 auto', background: cfg.theme.surface, border: `1px solid ${cfg.theme.border}`, borderRadius: cfg.theme.radius, padding: 24 }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {(['signin', 'signup', 'forgot'] as const).map((m) => (
          <button key={m} type="button" className="int-btn" onClick={() => { setMode(m); setErr(null); setInfo(null); }} style={{ flex: 1, background: mode === m ? cfg.theme.primary : cfg.theme.surfaceAlt, color: mode === m ? '#FFFFFF' : cfg.theme.text, borderRadius: 8 }}>
            {m === 'signin' ? 'Sign In' : m === 'signup' ? 'Sign Up' : 'Forgot'}
          </button>
        ))}
      </div>
      <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 8px', fontSize: 24 }}>{cfg.brandName} Studio</h1>
      <p style={{ fontSize: 13, color: cfg.theme.muted, margin: '0 0 14px' }}>Demo Auth (salted SHA-256). Public sign-up creates Client accounts only.</p>
      {err && <div role="alert" style={{ padding: 10, marginBottom: 12, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontWeight: 600 }}>{err}</div>}
      {info && <div role="status" style={{ padding: 10, marginBottom: 12, borderRadius: 8, background: '#DCFCE7', color: '#166534', fontWeight: 600 }}>{info}</div>}

      <form onSubmit={onSubmit} noValidate style={{ display: 'grid', gap: 12 }}>
        {mode === 'signup' && <input type="text" className="int-input" placeholder="Full Name *" value={name} onChange={(e) => setName(e.target.value)} style={{ border: `1px solid ${cfg.theme.border}` }} />}
        <input type="email" className="int-input" placeholder="Email Address *" value={email} onChange={(e) => setEmail(e.target.value)} style={{ border: `1px solid ${cfg.theme.border}` }} />
        {mode !== 'forgot' && (
          <div style={{ display: 'flex', gap: 8 }}>
            <input type={showPwd ? 'text' : 'password'} className="int-input" placeholder="Password *" value={password} onChange={(e) => setPassword(e.target.value)} style={{ border: `1px solid ${cfg.theme.border}` }} />
            <button type="button" className="int-btn" onClick={() => setShowPwd((v) => !v)} style={{ border: `1px solid ${cfg.theme.border}`, background: cfg.theme.surfaceAlt, color: cfg.theme.text, borderRadius: 8 }}>{showPwd ? 'Hide' : 'Show'}</button>
          </div>
        )}
        <button type="submit" disabled={loading} className="int-btn" style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>
          {loading ? 'Verifying...' : mode === 'signin' ? 'Sign In' : mode === 'signup' ? 'Create Client Account' : 'Send Reset Link (Demo)'}
        </button>
      </form>

      <div style={{ marginTop: 18, padding: 12, borderRadius: 8, background: cfg.theme.surfaceAlt, display: 'grid', gap: 8 }}>
        <strong style={{ fontSize: 13 }}>Demo Accounts (Click to Fill):</strong>
        {DEMO_INT_ACCOUNTS.map((d) => (
          <button key={d.role} type="button" className="int-btn" onClick={() => { setMode('signin'); setEmail(d.email); setPassword(d.password); setErr(null); }} style={{ justifyContent: 'space-between', background: cfg.theme.surface, color: cfg.theme.text, border: `1px solid ${cfg.theme.border}`, borderRadius: 8, fontSize: 13 }}>
            <span><strong>{d.label}</strong> ({d.email})</span><span>{d.password}</span>
          </button>
        ))}
      </div>
      <button type="button" className="int-btn" onClick={() => onNavigate('home')} style={{ width: '100%', marginTop: 10, background: 'transparent', color: cfg.theme.muted }}>← Back to Studio</button>
    </div>
  );
};

interface PanelProps {
  cfg: IntTemplateConfig;
  session: IntSession;
  state: IntSharedState;
  panelRole: IntRole;
  onUpdateState: (next: IntSharedState) => void;
  onSignOut: () => void;
  onToast: (msg: string) => void;
}

export const IntRolePanels: React.FC<PanelProps> = ({ cfg, session, state, panelRole, onUpdateState, onSignOut, onToast }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [tab, setTab] = useState<string>(panelRole === 'client' ? 'quotes' : panelRole === 'designer' ? 'leads' : 'projects');
  const [uploadStage, setUploadStage] = useState('3D Living & Kitchen Concept Render');
  const [uploadPct, setUploadPct] = useState('45');

  const navButtons =
    panelRole === 'client'
      ? [
          { id: 'quotes', label: 'Quotations & Approval' },
          { id: 'payments', label: 'Payment Schedule' },
          { id: 'progress', label: 'Design Progress' },
        ]
      : panelRole === 'designer'
      ? [
          { id: 'leads', label: 'Client Leads & Plans' },
          { id: 'uploads', label: 'Design Uploads (Demo)' },
          { id: 'updates', label: 'Site Visits & Updates' },
        ]
      : [
          { id: 'projects', label: 'Projects' },
          { id: 'packages', label: 'Packages' },
          { id: 'clients', label: 'Clients' },
          { id: 'staff', label: 'Staff & Roles' },
          { id: 'reports', label: 'Reports' },
        ];

  const sidebar = (
    <div style={{ background: cfg.theme.surface, border: `1px solid ${cfg.theme.border}`, borderRadius: cfg.theme.radius, padding: 14, display: 'grid', gap: 6 }}>
      <div style={{ paddingBottom: 8, borderBottom: `1px solid ${cfg.theme.border}` }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: cfg.theme.primary, textTransform: 'uppercase' }}>{panelRole} Panel</div>
        <div style={{ fontWeight: 700, fontSize: 14 }}>{session.name}</div>
      </div>
      {navButtons.map((b) => (
        <button key={b.id} type="button" className="int-btn" onClick={() => { setTab(b.id); setDrawerOpen(false); }} style={{ justifyContent: 'flex-start', background: tab === b.id ? cfg.theme.primary : 'transparent', color: tab === b.id ? '#FFFFFF' : cfg.theme.text, borderRadius: 8 }}>
          {b.label}
        </button>
      ))}
      <button type="button" className="int-btn" onClick={onSignOut} style={{ background: '#FEE2E2', color: '#991B1B', borderRadius: 8, marginTop: 6 }}>Sign Out</button>
    </div>
  );

  const myQuotes = state.quotations.filter((q) => q.clientEmail.toLowerCase() === session.email.toLowerCase());
  const myPayments = state.payments.filter((p) => p.clientEmail.toLowerCase() === session.email.toLowerCase());

  return (
    <div className="int-panel-shell">
      <div className="int-panel-mobile-bar">
        <button type="button" className="int-btn" onClick={() => setDrawerOpen(true)} style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>☰ {panelRole.toUpperCase()} Menu</button>
        <button type="button" className="int-btn" onClick={onSignOut} style={{ background: '#FEE2E2', color: '#991B1B', borderRadius: 8 }}>Sign Out</button>
      </div>
      {drawerOpen && (
        <div className="int-sheet-backdrop" onClick={() => setDrawerOpen(false)}>
          <div className="int-sheet-card" style={{ background: cfg.theme.bg }} onClick={(e) => e.stopPropagation()}>{sidebar}</div>
        </div>
      )}
      <aside className="int-panel-sidebar">{sidebar}</aside>

      <div style={{ background: cfg.theme.surface, border: `1px solid ${cfg.theme.border}`, borderRadius: cfg.theme.radius, padding: 20, display: 'grid', gap: 14 }}>
        {/* CLIENT PANEL */}
        {panelRole === 'client' && tab === 'quotes' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>My Quotations &amp; Design Approval</h2>
            <p style={{ margin: 0, fontSize: 13, color: cfg.theme.muted }}>Quotations never record a received amount; payments unlock only after you approve the design.</p>
            {myQuotes.length === 0 ? <p>No quotations for {session.email}.</p> : myQuotes.map((q) => (
              <div key={q.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderRadius: 10, border: `1px solid ${cfg.theme.border}`, flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <strong>{q.title}</strong> ({q.id})
                  <div>Estimate: ₹{q.estimatedAmount.toLocaleString('en-IN')} · Status: <strong>{q.status}</strong></div>
                  {q.status === 'Quotation Draft' && <div style={{ fontSize: 12, color: cfg.theme.muted }}>Quotation Draft — No payments or received amounts</div>}
                </div>
                {q.status === 'Quotation Draft' && (
                  <button
                    type="button"
                    className="int-btn"
                    onClick={() => {
                      assertIntRole(session, ['client', 'admin'], 'approveDesign');
                      const nextQuotes = state.quotations.map((x) => (x.id === q.id ? { ...x, status: 'Approved Project' as const } : x));
                      const milestone1 = {
                        id: `PAY-${Date.now()}`,
                        quotationId: q.id,
                        clientEmail: q.clientEmail,
                        projectTitle: q.title,
                        milestone: 'Stage 1: Design Approval Booking (30% Demo)',
                        amount: Math.round(q.estimatedAmount * 0.3),
                        status: 'Due' as const,
                      };
                      onUpdateState({ ...state, quotations: nextQuotes, payments: [milestone1, ...state.payments] });
                      onToast(`Design approved for ${q.id}! Milestone payment schedule unlocked.`);
                    }}
                    style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}
                  >
                    Approve Design
                  </button>
                )}
              </div>
            ))}
          </>
        )}

        {panelRole === 'client' && tab === 'payments' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Approved Project Payment Schedule (Simulated)</h2>
            {myPayments.length === 0 ? (
              <p style={{ color: cfg.theme.muted }}>No active payments yet. Approve a Quotation first to unlock milestone payments.</p>
            ) : (
              myPayments.map((pm) => (
                <div key={pm.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, flexWrap: 'wrap', gap: 8 }}>
                  <div><strong>{pm.projectTitle}</strong> · {pm.milestone} · ₹{pm.amount.toLocaleString('en-IN')} · <strong>{pm.status}</strong></div>
                  {pm.status === 'Due' && (
                    <button
                      type="button"
                      className="int-btn"
                      onClick={() => {
                        assertIntRole(session, ['client', 'admin'], 'payMilestone');
                        onUpdateState({ ...state, payments: state.payments.map((x) => (x.id === pm.id ? { ...x, status: 'Paid (Demo)' } : x)) });
                        onToast('Simulated milestone payment recorded.');
                      }}
                      style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}
                    >
                      Simulate Pay
                    </button>
                  )}
                </div>
              ))
            )}
          </>
        )}

        {panelRole === 'client' && tab === 'progress' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Design &amp; Site Progress</h2>
            {state.updates.map((u) => (
              <div key={u.id} style={{ padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                <strong>{u.projectTitle}</strong> — {u.stage} ({u.pct}%) · {u.conceptNote}
              </div>
            ))}
          </>
        )}

        {/* DESIGNER PANEL */}
        {panelRole === 'designer' && tab === 'leads' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Client Leads &amp; Uploaded Floor Plans ({state.leads.length})</h2>
            {state.leads.map((ld) => (
              <div key={ld.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, flexWrap: 'wrap', gap: 8 }}>
                <div><strong>{ld.name}</strong> ({ld.email}) · Scope: {ld.roomScope} · Plan: {ld.floorPlanFile || 'None'} · <strong>{ld.status}</strong></div>
                <button type="button" className="int-btn" onClick={() => { assertIntRole(session, ['designer', 'admin'], 'scheduleConsult'); onUpdateState({ ...state, leads: state.leads.map((x) => (x.id === ld.id ? { ...x, status: 'Consult Scheduled' } : x)) }); onToast('Consultation scheduled.'); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Mark Scheduled</button>
              </div>
            ))}
          </>
        )}

        {panelRole === 'designer' && tab === 'uploads' && (
          <div style={{ display: 'grid', gap: 12 }}>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Simulated Design Concept Upload</h2>
            <input type="text" className="int-input" value={uploadStage} onChange={(e) => setUploadStage(e.target.value)} style={{ border: `1px solid ${cfg.theme.border}` }} />
            <input type="number" className="int-input" value={uploadPct} onChange={(e) => setUploadPct(e.target.value)} style={{ border: `1px solid ${cfg.theme.border}` }} />
            <button
              type="button"
              className="int-btn"
              onClick={() => {
                assertIntRole(session, ['designer', 'admin'], 'uploadDesignConcept');
                const p0 = state.projects[0];
                onUpdateState({
                  ...state,
                  updates: [{ id: `UP-${Date.now()}`, projectTitle: p0.title, stage: uploadStage.trim() || 'Concept Render', pct: Math.min(100, Math.max(0, Number(uploadPct) || 30)), conceptNote: 'Design concept only (Demo upload)', updatedAt: new Date().toISOString().slice(0, 10) }, ...state.updates],
                });
                onToast('Simulated design concept published.');
              }}
              style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}
            >
              Publish Concept Update (Demo)
            </button>
          </div>
        )}

        {panelRole === 'designer' && tab === 'updates' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Published Concept &amp; Site Updates ({state.updates.length})</h2>
            {state.updates.map((u) => <div key={u.id} style={{ padding: 10, borderBottom: `1px solid ${cfg.theme.border}` }}><strong>{u.stage}</strong> ({u.pct}%) · {u.updatedAt}</div>)}
          </>
        )}

        {/* ADMIN PANEL */}
        {panelRole === 'admin' && tab === 'projects' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Studio Projects ({state.projects.length})</h2>
            {state.projects.map((p) => <div key={p.id} style={{ padding: 10, borderBottom: `1px solid ${cfg.theme.border}` }}><strong>{p.title}</strong> ({p.room} · {p.style}) · Sample ₹{p.budget.toLocaleString('en-IN')}</div>)}
          </>
        )}

        {panelRole === 'admin' && tab === 'packages' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Design Packages</h2>
            {state.packages.map((pk) => <div key={pk.name} style={{ padding: 10, borderBottom: `1px solid ${cfg.theme.border}` }}><strong>{pk.name}</strong> · ₹{pk.ratePerSqFt}/sq ft · {pk.includes}</div>)}
          </>
        )}

        {panelRole === 'admin' && tab === 'clients' && (
          <div>
            <h2 style={{ marginTop: 0, fontFamily: cfg.theme.headingFont }}>Clients</h2>
            {state.accounts.filter((a) => a.role === 'client').map((c) => <div key={c.id} style={{ padding: 10, borderBottom: `1px solid ${cfg.theme.border}` }}><strong>{c.name}</strong> · {c.email}</div>)}
          </div>
        )}

        {panelRole === 'admin' && tab === 'staff' && (
          <div style={{ display: 'grid', gap: 10 }}>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Staff &amp; Roles (Admin Only)</h2>
            {state.accounts.map((a) => (
              <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 10, borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                <span><strong>{a.name}</strong> ({a.email})</span>
                <select aria-label={`Role for ${a.email}`} className="int-select" style={{ width: 140, border: `1px solid ${cfg.theme.border}` }} value={a.role} onChange={(e) => { assertIntRole(session, ['admin'], 'changeRole'); onUpdateState({ ...state, accounts: state.accounts.map((x) => (x.id === a.id ? { ...x, role: e.target.value as IntRole } : x)) }); onToast(`Updated role for ${a.email}.`); }}>
                  <option value="client">client</option><option value="designer">designer</option><option value="admin">admin</option>
                </select>
              </div>
            ))}
          </div>
        )}

        {panelRole === 'admin' && tab === 'reports' && (
          <div>
            <h2 style={{ marginTop: 0, fontFamily: cfg.theme.headingFont }}>Studio Reports</h2>
            <p>Quotations: {state.quotations.length} · Approved Projects: {state.quotations.filter((q) => q.status === 'Approved Project').length} · Payments: {state.payments.length}</p>
            <button
              type="button"
              className="int-btn"
              onClick={() => {
                const txt = `${cfg.brandName} Studio Report\nQuotations: ${state.quotations.length}\nPayments: ${state.payments.length}\n`;
                const blob = new Blob([txt], { type: 'text/plain' });
                const u = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = u;
                a.download = `${cfg.id}-report.txt`;
                a.click();
                URL.revokeObjectURL(u);
                onToast('Downloaded studio report.');
              }}
              style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}
            >
              Download Report (.txt)
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
