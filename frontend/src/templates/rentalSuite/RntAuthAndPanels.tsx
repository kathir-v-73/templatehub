import React, { useState } from 'react';
import { RntSession, assertRntRole, authenticateRntUser, registerRntTenant } from './rntAuthService';
import { DEMO_RNT_ACCOUNTS } from './rntStore';
import { RntPageId, RntRole, RntSharedState, RntTemplateConfig } from './rntTypes';

interface AuthProps {
  cfg: RntTemplateConfig;
  state: RntSharedState;
  onUpdateState: (next: RntSharedState) => void;
  onLoginSuccess: (sess: RntSession) => void;
  onNavigate: (page: RntPageId) => void;
}

export const RntAuthScreen: React.FC<AuthProps> = ({ cfg, state, onUpdateState, onLoginSuccess, onNavigate }) => {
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
        const res = await authenticateRntUser(state, email, password);
        if (!res.ok) setErr(res.error);
        else onLoginSuccess(res.session);
      } else {
        const res = await registerRntTenant(state, name, email, password);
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
    <div style={{ maxWidth: 540, margin: '0 auto', background: cfg.theme.surface, border: `1px solid ${cfg.theme.border}`, borderRadius: cfg.theme.radius, padding: 24 }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {(['signin', 'signup', 'forgot'] as const).map((m) => (
          <button key={m} type="button" className="rnt-btn" onClick={() => { setMode(m); setErr(null); setInfo(null); }} style={{ flex: 1, background: mode === m ? cfg.theme.primary : cfg.theme.surfaceAlt, color: mode === m ? '#FFFFFF' : cfg.theme.text, borderRadius: 8 }}>
            {m === 'signin' ? 'Sign In' : m === 'signup' ? 'Sign Up' : 'Forgot'}
          </button>
        ))}
      </div>
      <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 8px', fontSize: 24 }}>{cfg.brandName} Portal</h1>
      <p style={{ fontSize: 13, color: cfg.theme.muted, margin: '0 0 14px' }}>Demo Auth (salted SHA-256). Public sign-up creates Tenant accounts only. Collects no real identity documents.</p>
      {err && <div role="alert" style={{ padding: 10, marginBottom: 12, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontWeight: 600 }}>{err}</div>}
      {info && <div role="status" style={{ padding: 10, marginBottom: 12, borderRadius: 8, background: '#DCFCE7', color: '#166534', fontWeight: 600 }}>{info}</div>}

      <form onSubmit={onSubmit} noValidate style={{ display: 'grid', gap: 12 }}>
        {mode === 'signup' && <input type="text" className="rnt-input" placeholder="Full Name *" value={name} onChange={(e) => setName(e.target.value)} style={{ border: `1px solid ${cfg.theme.border}` }} />}
        <input type="email" className="rnt-input" placeholder="Email Address *" value={email} onChange={(e) => setEmail(e.target.value)} style={{ border: `1px solid ${cfg.theme.border}` }} />
        {mode !== 'forgot' && (
          <div style={{ display: 'flex', gap: 8 }}>
            <input type={showPwd ? 'text' : 'password'} className="rnt-input" placeholder="Password *" value={password} onChange={(e) => setPassword(e.target.value)} style={{ border: `1px solid ${cfg.theme.border}` }} />
            <button type="button" className="rnt-btn" onClick={() => setShowPwd((v) => !v)} style={{ border: `1px solid ${cfg.theme.border}`, background: cfg.theme.surfaceAlt, color: cfg.theme.text, borderRadius: 8 }}>{showPwd ? 'Hide' : 'Show'}</button>
          </div>
        )}
        <button type="submit" disabled={loading} className="rnt-btn" style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>
          {loading ? 'Verifying...' : mode === 'signin' ? 'Sign In' : mode === 'signup' ? 'Create Tenant Account' : 'Send Reset Link (Demo)'}
        </button>
      </form>

      <div style={{ marginTop: 18, padding: 12, borderRadius: 8, background: cfg.theme.surfaceAlt, display: 'grid', gap: 8 }}>
        <strong style={{ fontSize: 13 }}>Demo Accounts (4 Roles — Click to Fill):</strong>
        {DEMO_RNT_ACCOUNTS.map((d) => (
          <button key={d.role} type="button" className="rnt-btn" onClick={() => { setMode('signin'); setEmail(d.email); setPassword(d.password); setErr(null); }} style={{ justifyContent: 'space-between', background: cfg.theme.surface, color: cfg.theme.text, border: `1px solid ${cfg.theme.border}`, borderRadius: 8, fontSize: 13 }}>
            <span><strong>{d.label}</strong> ({d.email})</span><span>{d.password}</span>
          </button>
        ))}
      </div>
      <button type="button" className="rnt-btn" onClick={() => onNavigate('home')} style={{ width: '100%', marginTop: 10, background: 'transparent', color: cfg.theme.muted }}>← Back to Listings</button>
    </div>
  );
};

interface PanelProps {
  cfg: RntTemplateConfig;
  session: RntSession;
  state: RntSharedState;
  panelRole: RntRole;
  onUpdateState: (next: RntSharedState) => void;
  onSignOut: () => void;
  onNavigate: (page: RntPageId) => void;
  onToast: (msg: string) => void;
}

export const RntRolePanels: React.FC<PanelProps> = ({ cfg, session, state, panelRole, onUpdateState, onSignOut, onNavigate, onToast }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [tab, setTab] = useState<string>(
    panelRole === 'tenant' ? 'apps' : panelRole === 'owner' ? 'listings' : panelRole === 'staff' ? 'visits' : 'approvals',
  );

  const navButtons =
    panelRole === 'tenant'
      ? [
          { id: 'apps', label: 'My Applications' },
          { id: 'dues', label: 'Rent Dues & Receipts' },
          { id: 'complaints', label: 'Maintenance Complaints' },
        ]
      : panelRole === 'owner'
      ? [
          { id: 'listings', label: 'My Listings' },
          { id: 'requests', label: 'Tenant Requests & Approvals' },
          { id: 'income', label: 'Income Report' },
        ]
      : panelRole === 'staff'
      ? [
          { id: 'visits', label: 'Scheduled Visits' },
          { id: 'maint', label: 'Maintenance Updates' },
        ]
      : [
          { id: 'approvals', label: 'Listing Approvals' },
          { id: 'users', label: 'Users & Roles' },
          { id: 'disputes', label: 'Disputes' },
          { id: 'reports', label: 'Reports' },
        ];

  const sidebar = (
    <div style={{ background: cfg.theme.surface, border: `1px solid ${cfg.theme.border}`, borderRadius: cfg.theme.radius, padding: 14, display: 'grid', gap: 6 }}>
      <div style={{ paddingBottom: 8, borderBottom: `1px solid ${cfg.theme.border}` }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: cfg.theme.primary, textTransform: 'uppercase' }}>{panelRole} Panel</div>
        <div style={{ fontWeight: 700, fontSize: 14 }}>{session.name}</div>
      </div>
      {navButtons.map((b) => (
        <button key={b.id} type="button" className="rnt-btn" onClick={() => { setTab(b.id); setDrawerOpen(false); }} style={{ justifyContent: 'flex-start', background: tab === b.id ? cfg.theme.primary : 'transparent', color: tab === b.id ? '#FFFFFF' : cfg.theme.text, borderRadius: 8 }}>
          {b.label}
        </button>
      ))}
      <button type="button" className="rnt-btn" onClick={onSignOut} style={{ background: '#FEE2E2', color: '#991B1B', borderRadius: 8, marginTop: 6 }}>Sign Out</button>
    </div>
  );

  const myApps = state.applications.filter((a) => a.tenantEmail.toLowerCase() === session.email.toLowerCase());
  const myDues = state.rentDues.filter((d) => d.tenantEmail.toLowerCase() === session.email.toLowerCase());
  const myMaint = state.maintenance.filter((m) => m.tenantEmail.toLowerCase() === session.email.toLowerCase());
  const totalPaidIncome = state.rentDues.filter((d) => d.status === 'Paid (Demo)').reduce((s, d) => s + d.amount, 0);

  return (
    <div className="rnt-panel-shell">
      <div className="rnt-panel-mobile-bar">
        <button type="button" className="rnt-btn" onClick={() => setDrawerOpen(true)} style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>☰ {panelRole.toUpperCase()} Menu</button>
        <button type="button" className="rnt-btn" onClick={onSignOut} style={{ background: '#FEE2E2', color: '#991B1B', borderRadius: 8 }}>Sign Out</button>
      </div>
      {drawerOpen && (
        <div className="rnt-sheet-backdrop" onClick={() => setDrawerOpen(false)}>
          <div className="rnt-sheet-card" style={{ background: cfg.theme.bg }} onClick={(e) => e.stopPropagation()}>{sidebar}</div>
        </div>
      )}
      <aside className="rnt-panel-sidebar">{sidebar}</aside>

      <div style={{ background: cfg.theme.surface, border: `1px solid ${cfg.theme.border}`, borderRadius: cfg.theme.radius, padding: 20, display: 'grid', gap: 14 }}>
        {/* TENANT PANEL */}
        {panelRole === 'tenant' && tab === 'apps' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>My Rental Applications ({myApps.length})</h2>
            {myApps.map((a) => (
              <div key={a.id} style={{ padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                <strong>{a.propertyTitle}</strong> · Move-in: {a.moveInDate} · Monthly: ₹{a.monthlyTotal.toLocaleString('en-IN')} · <strong>{a.status}</strong>
              </div>
            ))}
          </>
        )}

        {panelRole === 'tenant' && tab === 'dues' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Rent Dues &amp; Simulated Receipts</h2>
            {myDues.map((d) => (
              <div key={d.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, flexWrap: 'wrap', gap: 8 }}>
                <div><strong>{d.monthLabel}</strong> · ₹{d.amount.toLocaleString('en-IN')} · <strong>{d.status}</strong> {d.receiptId && `(${d.receiptId})`}</div>
                {d.status === 'Due' && (
                  <button
                    type="button"
                    className="rnt-btn"
                    onClick={() => {
                      assertRntRole(session, ['tenant', 'admin'], 'payRentDemo');
                      const rId = `RCP-${Math.floor(100 + Math.random() * 899)}`;
                      onUpdateState({ ...state, rentDues: state.rentDues.map((x) => (x.id === d.id ? { ...x, status: 'Paid (Demo)', receiptId: rId } : x)) });
                      onToast(`Simulated rent payment complete! Receipt ${rId}.`);
                    }}
                    style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}
                  >
                    Simulate Pay Rent
                  </button>
                )}
              </div>
            ))}
          </>
        )}

        {panelRole === 'tenant' && tab === 'complaints' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>My Maintenance Requests ({myMaint.length})</h2>
            {myMaint.map((m) => (
              <div key={m.id} style={{ padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                <strong>{m.issue}</strong> ({m.propertyTitle}) · <strong>{m.status}</strong>
                {m.staffNote && <div style={{ fontSize: 13, color: cfg.theme.primary }}>Staff Note: {m.staffNote}</div>}
              </div>
            ))}
            <button type="button" className="rnt-btn" onClick={() => onNavigate('maintenance')} style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>New Maintenance Request</button>
          </>
        )}

        {/* OWNER PANEL */}
        {panelRole === 'owner' && tab === 'listings' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Owner Listings ({state.properties.length})</h2>
            {state.properties.map((p) => (
              <div key={p.id} style={{ padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                <strong>{p.title}</strong> ({p.location}) · ₹{p.monthlyRent.toLocaleString('en-IN')}/mo · {p.approved ? 'Approved' : 'Pending Admin'}
              </div>
            ))}
          </>
        )}

        {panelRole === 'owner' && tab === 'requests' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Tenant Applications &amp; Approvals ({state.applications.length})</h2>
            {state.applications.map((a) => (
              <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, flexWrap: 'wrap', gap: 8 }}>
                <div><strong>{a.tenantName}</strong> &rarr; {a.propertyTitle} ({a.moveInDate}) · <strong>{a.status}</strong></div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="button" className="rnt-btn" onClick={() => { assertRntRole(session, ['owner', 'admin'], 'approveTenantApp'); onUpdateState({ ...state, applications: state.applications.map((x) => (x.id === a.id ? { ...x, status: 'Approved' } : x)) }); onToast(`Application ${a.id} Approved.`); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Approve</button>
                  <button type="button" className="rnt-btn" onClick={() => { assertRntRole(session, ['owner', 'admin'], 'rejectTenantApp'); onUpdateState({ ...state, applications: state.applications.map((x) => (x.id === a.id ? { ...x, status: 'Rejected' } : x)) }); onToast(`Application ${a.id} Rejected.`); }} style={{ background: '#FEE2E2', color: '#991B1B', borderRadius: 8 }}>Reject</button>
                </div>
              </div>
            ))}
          </>
        )}

        {panelRole === 'owner' && tab === 'income' && (
          <div>
            <h2 style={{ marginTop: 0, fontFamily: cfg.theme.headingFont }}>Owner Income Report (Simulated)</h2>
            <p>Collected Demo Rent: <strong>₹{totalPaidIncome.toLocaleString('en-IN')}</strong> · Approved Applications: {state.applications.filter((a) => a.status === 'Approved').length}</p>
          </div>
        )}

        {/* STAFF PANEL */}
        {panelRole === 'staff' && tab === 'visits' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Scheduled Property Visits ({state.visits.length})</h2>
            {state.visits.map((v) => (
              <div key={v.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, flexWrap: 'wrap', gap: 8 }}>
                <div><strong>{v.propertyTitle}</strong> · {v.visitorName} · {v.date} ({v.slot}) · <strong>{v.status}</strong></div>
                <button type="button" className="rnt-btn" onClick={() => { assertRntRole(session, ['staff', 'admin'], 'completeVisit'); onUpdateState({ ...state, visits: state.visits.map((x) => (x.id === v.id ? { ...x, status: 'Completed' } : x)) }); onToast('Visit marked Completed.'); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Complete</button>
              </div>
            ))}
          </>
        )}

        {panelRole === 'staff' && tab === 'maint' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Maintenance Queue ({state.maintenance.length})</h2>
            {state.maintenance.map((m) => (
              <div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, flexWrap: 'wrap', gap: 8 }}>
                <div><strong>{m.issue}</strong> · {m.propertyTitle} · <strong>{m.status}</strong></div>
                <button type="button" className="rnt-btn" onClick={() => { assertRntRole(session, ['staff', 'admin'], 'resolveMaint'); onUpdateState({ ...state, maintenance: state.maintenance.map((x) => (x.id === m.id ? { ...x, status: 'Resolved', staffNote: 'Technician inspected & fixed (Demo)' } : x)) }); onToast(`Maintenance ${m.id} Resolved.`); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Mark Resolved</button>
              </div>
            ))}
          </>
        )}

        {/* ADMIN PANEL */}
        {panelRole === 'admin' && tab === 'approvals' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Admin Listing Approvals ({state.properties.length})</h2>
            {state.properties.map((p) => (
              <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, flexWrap: 'wrap', gap: 8 }}>
                <div><strong>{p.title}</strong> ({p.location}) · <strong style={{ color: p.approved ? '#15803D' : '#B45309' }}>{p.approved ? 'Approved (Live)' : 'Pending Approval'}</strong></div>
                <button type="button" className="rnt-btn" onClick={() => { assertRntRole(session, ['admin'], 'approveListing'); onUpdateState({ ...state, properties: state.properties.map((x) => (x.id === p.id ? { ...x, approved: !x.approved } : x)) }); onToast(`${p.title} ${!p.approved ? 'approved for public listings' : 'unpublished'}.`); }} style={{ background: p.approved ? '#FEE2E2' : cfg.theme.primary, color: p.approved ? '#991B1B' : '#FFFFFF', borderRadius: 8 }}>
                  {p.approved ? 'Unpublish' : 'Approve Listing'}
                </button>
              </div>
            ))}
          </>
        )}

        {panelRole === 'admin' && tab === 'users' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Users &amp; Roles (Admin Only)</h2>
            {state.accounts.map((a) => (
              <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 10, borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                <span><strong>{a.name}</strong> ({a.email})</span>
                <select aria-label={`Role for ${a.email}`} className="rnt-select" style={{ width: 140, border: `1px solid ${cfg.theme.border}` }} value={a.role} onChange={(e) => { assertRntRole(session, ['admin'], 'changeRole'); onUpdateState({ ...state, accounts: state.accounts.map((x) => (x.id === a.id ? { ...x, role: e.target.value as RntRole } : x)) }); onToast(`Updated role for ${a.email}.`); }}>
                  <option value="tenant">tenant</option><option value="owner">owner</option><option value="staff">staff</option><option value="admin">admin</option>
                </select>
              </div>
            ))}
          </>
        )}

        {panelRole === 'admin' && tab === 'disputes' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Disputes Desk ({state.disputes.length})</h2>
            {state.disputes.map((d) => (
              <div key={d.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, flexWrap: 'wrap', gap: 8 }}>
                <div><strong>{d.subject}</strong> ({d.partyEmail}) · <strong>{d.status}</strong></div>
                <button type="button" className="rnt-btn" onClick={() => { assertRntRole(session, ['admin'], 'resolveDispute'); onUpdateState({ ...state, disputes: state.disputes.map((x) => (x.id === d.id ? { ...x, status: 'Resolved', resolution: 'Resolved via Admin mediation (Demo)' } : x)) }); onToast('Dispute marked Resolved.'); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Resolve</button>
              </div>
            ))}
          </>
        )}

        {panelRole === 'admin' && tab === 'reports' && (
          <div>
            <h2 style={{ marginTop: 0, fontFamily: cfg.theme.headingFont }}>Admin Reports</h2>
            <p>Listings: {state.properties.length} · Applications: {state.applications.length} · Open Maintenance: {state.maintenance.filter((m) => m.status !== 'Resolved').length}</p>
            <button
              type="button"
              className="rnt-btn"
              onClick={() => {
                const txt = `${cfg.brandName} Report\nProperties: ${state.properties.length}\nApplications: ${state.applications.length}\n`;
                const blob = new Blob([txt], { type: 'text/plain' });
                const u = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = u;
                a.download = `${cfg.id}-report.txt`;
                a.click();
                URL.revokeObjectURL(u);
                onToast('Downloaded rental portal report.');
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
