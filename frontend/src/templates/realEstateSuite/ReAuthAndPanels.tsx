import React, { useState } from 'react';
import { ReSession, assertReRole, authenticateReUser, registerReCustomer } from './reAuthService';
import { DEMO_RE_ACCOUNTS } from './reStore';
import { RePageId, ReProperty, ReRole, ReSharedState, ReTemplateConfig } from './reTypes';

interface AuthProps {
  cfg: ReTemplateConfig;
  state: ReSharedState;
  onUpdateState: (next: ReSharedState) => void;
  onLoginSuccess: (session: ReSession) => void;
  onNavigate: (page: RePageId) => void;
}

export const ReAuthScreen: React.FC<AuthProps> = ({ cfg, state, onUpdateState, onLoginSuccess, onNavigate }) => {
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
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setErr('Enter a valid email address.');
      setInfo(`Demo Reset Link Sent to ${email.trim()} (Simulated).`);
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 120));
    try {
      if (mode === 'signin') {
        const res = await authenticateReUser(state, email, password);
        if (!res.ok) setErr(res.error);
        else onLoginSuccess(res.session);
      } else {
        const res = await registerReCustomer(state, name, email, password);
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
    <div className="re-auth-split">
      <div className="re-auth-left" style={{ background: cfg.theme.heroBg, color: cfg.theme.heroText, borderRadius: cfg.theme.radius, border: `1px solid ${cfg.theme.border}` }}>
        <div>
          <span style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', opacity: 0.85 }}>{cfg.brandName} · Member Portal</span>
          <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '10px 0' }}>{cfg.tagline}</h1>
          <p style={{ opacity: 0.9, fontSize: 15 }}>Manage saved properties, site visit schedules, agent listings, and admin approvals from one unified portal.</p>
        </div>
        <img src={cfg.heroImage} alt={cfg.brandName} style={{ width: '100%', maxHeight: 220, objectFit: 'cover', borderRadius: cfg.theme.radius, marginTop: 14 }} />
        <div style={{ marginTop: 14, padding: 10, borderRadius: 8, background: 'rgba(255,255,255,0.1)', fontSize: 13 }}>
          <strong>Demo Security Notice:</strong> Salted SHA-256 demo verification. Public sign-up creates Customer accounts only.
        </div>
      </div>

      <div style={{ background: cfg.theme.surface, border: `1px solid ${cfg.theme.border}`, borderRadius: cfg.theme.radius, padding: 24 }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
          {(['signin', 'signup', 'forgot'] as const).map((m) => (
            <button key={m} type="button" className="re-btn" onClick={() => { setMode(m); setErr(null); setInfo(null); }} style={{ flex: 1, background: mode === m ? cfg.theme.primary : cfg.theme.surfaceAlt, color: mode === m ? '#FFFFFF' : cfg.theme.text, borderRadius: 8 }}>
              {m === 'signin' ? 'Sign In' : m === 'signup' ? 'Sign Up' : 'Forgot'}
            </button>
          ))}
        </div>
        <h2 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 8px' }}>
          {mode === 'signin' ? 'Sign In to Portal' : mode === 'signup' ? 'Create Buyer / Tenant Account' : 'Reset Demo Password'}
        </h2>
        {err && <div role="alert" style={{ padding: 10, marginBottom: 12, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontWeight: 600 }}>{err}</div>}
        {info && <div role="status" style={{ padding: 10, marginBottom: 12, borderRadius: 8, background: '#DCFCE7', color: '#166534', fontWeight: 600 }}>{info}</div>}

        <form onSubmit={onSubmit} noValidate style={{ display: 'grid', gap: 12 }}>
          {mode === 'signup' && (
            <input type="text" className="re-input" aria-label="Full Name" placeholder="Full Name *" value={name} onChange={(e) => setName(e.target.value)} style={{ border: `1px solid ${cfg.theme.border}` }} />
          )}
          <input type="email" className="re-input" aria-label="Email" placeholder="Email Address *" value={email} onChange={(e) => setEmail(e.target.value)} style={{ border: `1px solid ${cfg.theme.border}` }} />
          {mode !== 'forgot' && (
            <div style={{ display: 'flex', gap: 8 }}>
              <input type={showPwd ? 'text' : 'password'} className="re-input" aria-label="Password" placeholder="Password *" value={password} onChange={(e) => setPassword(e.target.value)} style={{ border: `1px solid ${cfg.theme.border}` }} />
              <button type="button" className="re-btn" onClick={() => setShowPwd((v) => !v)} style={{ border: `1px solid ${cfg.theme.border}`, background: cfg.theme.surfaceAlt, color: cfg.theme.text, borderRadius: 8 }}>
                {showPwd ? 'Hide' : 'Show'}
              </button>
            </div>
          )}
          <button type="submit" disabled={loading} className="re-btn" style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>
            {loading ? 'Verifying...' : mode === 'signin' ? 'Sign In' : mode === 'signup' ? 'Create Account' : 'Send Reset Link (Demo)'}
          </button>
        </form>

        <div style={{ marginTop: 18, padding: 12, borderRadius: 8, background: cfg.theme.surfaceAlt, display: 'grid', gap: 8 }}>
          <strong style={{ fontSize: 13 }}>Demo Accounts (Click to Fill):</strong>
          {DEMO_RE_ACCOUNTS.map((d) => (
            <button key={d.role} type="button" className="re-btn" onClick={() => { setMode('signin'); setEmail(d.email); setPassword(d.password); setErr(null); }} style={{ justifyContent: 'space-between', background: cfg.theme.surface, color: cfg.theme.text, border: `1px solid ${cfg.theme.border}`, borderRadius: 8, fontSize: 13 }}>
              <span><strong>{d.label}</strong> ({d.email})</span><span>{d.password}</span>
            </button>
          ))}
        </div>
        <button type="button" className="re-btn" onClick={() => onNavigate('home')} style={{ width: '100%', marginTop: 10, background: 'transparent', color: cfg.theme.muted }}>← Back to Listings</button>
      </div>
    </div>
  );
};

interface PanelProps {
  cfg: ReTemplateConfig;
  session: ReSession;
  state: ReSharedState;
  savedIds: string[];
  panelRole: ReRole;
  onUpdateState: (next: ReSharedState) => void;
  onSignOut: () => void;
  onNavigate: (page: RePageId, propId?: string) => void;
  onToast: (msg: string) => void;
}

export const ReRolePanels: React.FC<PanelProps> = ({
  cfg, session, state, savedIds, panelRole, onUpdateState, onSignOut, onNavigate, onToast,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [tab, setTab] = useState<string>(panelRole === 'customer' ? 'saved' : panelRole === 'agent' ? 'listings' : 'approvals');
  const [newTitle, setNewTitle] = useState('');
  const [newLoc, setNewLoc] = useState('');
  const [newPrice, setNewPrice] = useState('12500000');
  const [replyMap, setReplyMap] = useState<Record<string, string>>({});

  const navButtons =
    panelRole === 'customer'
      ? [
          { id: 'saved', label: `Saved (${savedIds.length})` },
          { id: 'enquiries', label: 'My Enquiries' },
          { id: 'visits', label: 'My Site Visits' },
        ]
      : panelRole === 'agent'
      ? [
          { id: 'listings', label: 'Manage Listings' },
          { id: 'leads', label: 'Customer Leads' },
          { id: 'visits', label: 'Visit Schedule' },
        ]
      : [
          { id: 'approvals', label: 'Approve Listings' },
          { id: 'users', label: 'Users & Agents' },
          { id: 'reports', label: 'Reports' },
        ];

  const sidebar = (
    <div style={{ background: cfg.theme.surface, border: `1px solid ${cfg.theme.border}`, borderRadius: cfg.theme.radius, padding: 14, display: 'grid', gap: 6 }}>
      <div style={{ paddingBottom: 8, borderBottom: `1px solid ${cfg.theme.border}` }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: cfg.theme.primary, textTransform: 'uppercase' }}>{panelRole} Panel</div>
        <div style={{ fontWeight: 700, fontSize: 14 }}>{session.name}</div>
      </div>
      {navButtons.map((b) => (
        <button key={b.id} type="button" className="re-btn" onClick={() => { setTab(b.id); setDrawerOpen(false); }} style={{ justifyContent: 'flex-start', background: tab === b.id ? cfg.theme.primary : 'transparent', color: tab === b.id ? '#FFFFFF' : cfg.theme.text, borderRadius: 8 }}>
          {b.label}
        </button>
      ))}
      <button type="button" className="re-btn" onClick={onSignOut} style={{ background: '#FEE2E2', color: '#991B1B', borderRadius: 8, marginTop: 6 }}>Sign Out</button>
    </div>
  );

  const myEnquiries = state.enquiries.filter((e) => e.customerEmail.toLowerCase() === session.email.toLowerCase());
  const myVisits = state.visits.filter((v) => v.customerEmail.toLowerCase() === session.email.toLowerCase());

  return (
    <div className="re-panel-shell">
      <div className="re-panel-mobile-bar">
        <button type="button" className="re-btn" onClick={() => setDrawerOpen(true)} style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>
          ☰ {panelRole.toUpperCase()} Menu
        </button>
        <button type="button" className="re-btn" onClick={onSignOut} style={{ background: '#FEE2E2', color: '#991B1B', borderRadius: 8 }}>Sign Out</button>
      </div>

      {drawerOpen && (
        <div className="re-sheet-backdrop" onClick={() => setDrawerOpen(false)}>
          <div className="re-sheet-card" style={{ background: cfg.theme.bg }} onClick={(e) => e.stopPropagation()}>{sidebar}</div>
        </div>
      )}

      <aside className="re-panel-sidebar">{sidebar}</aside>

      <div style={{ background: cfg.theme.surface, border: `1px solid ${cfg.theme.border}`, borderRadius: cfg.theme.radius, padding: 20, display: 'grid', gap: 14 }}>
        {/* USER PANEL */}
        {panelRole === 'customer' && tab === 'saved' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Saved Properties ({savedIds.length})</h2>
            {state.properties.filter((p) => savedIds.includes(p.id)).map((p) => (
              <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, flexWrap: 'wrap', gap: 8 }}>
                <div><strong>{p.title}</strong> · {p.location} · ₹{p.price.toLocaleString('en-IN')}</div>
                <button type="button" className="re-btn" onClick={() => onNavigate('detail', p.id)} style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>View</button>
              </div>
            ))}
          </>
        )}

        {panelRole === 'customer' && tab === 'enquiries' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>My Enquiries ({myEnquiries.length})</h2>
            {myEnquiries.map((e) => (
              <div key={e.id} style={{ padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                <strong>{e.propertyTitle}</strong> · {e.status}
                <div style={{ fontSize: 14, color: cfg.theme.muted }}>{e.message}</div>
                {e.reply && <div style={{ fontSize: 13, color: cfg.theme.primary, marginTop: 4 }}>Agent Reply: {e.reply}</div>}
              </div>
            ))}
          </>
        )}

        {panelRole === 'customer' && tab === 'visits' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>My Site Visits ({myVisits.length})</h2>
            {myVisits.map((v) => (
              <div key={v.id} style={{ padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                <strong>{v.propertyTitle}</strong> · {v.date} at {v.slot} · <strong>{v.status}</strong>
              </div>
            ))}
          </>
        )}

        {/* AGENT PANEL */}
        {panelRole === 'agent' && tab === 'listings' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Agent Listings Manager</h2>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', padding: 12, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
              <input type="text" className="re-input" placeholder="Property Title *" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} style={{ flex: 2, minWidth: 180, border: `1px solid ${cfg.theme.border}` }} />
              <input type="text" className="re-input" placeholder="Location *" value={newLoc} onChange={(e) => setNewLoc(e.target.value)} style={{ flex: 1, minWidth: 140, border: `1px solid ${cfg.theme.border}` }} />
              <input type="number" className="re-input" placeholder="Price" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} style={{ flex: 1, minWidth: 120, border: `1px solid ${cfg.theme.border}` }} />
              <button
                type="button"
                className="re-btn"
                onClick={() => {
                  assertReRole(session, ['agent', 'admin'], 'addListing');
                  if (newTitle.trim().length < 3 || newLoc.trim().length < 2) return onToast('Enter valid title and location.');
                  const nextProp: ReProperty = {
                    ...state.properties[0],
                    id: `re-new-${Date.now()}`,
                    title: newTitle.trim(),
                    location: newLoc.trim(),
                    price: Math.max(1000, Number(newPrice) || 5000000),
                    approved: false,
                    status: 'Available',
                    agentName: session.name,
                    agentEmail: session.email,
                  };
                  onUpdateState({ ...state, properties: [nextProp, ...state.properties] });
                  setNewTitle('');
                  setNewLoc('');
                  onToast('Listing submitted (Pending Admin Approval).');
                }}
                style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}
              >
                + Submit Listing
              </button>
            </div>
            {state.properties.map((p) => (
              <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, flexWrap: 'wrap', gap: 8 }}>
                <div>
                  <strong>{p.title}</strong> ({p.location}) · {p.approved ? 'Approved' : 'Pending Approval'} · <strong>{p.status}</strong>
                </div>
                <select
                  aria-label={`Status for ${p.title}`}
                  className="re-select"
                  style={{ width: 150, border: `1px solid ${cfg.theme.border}` }}
                  value={p.status}
                  onChange={(e) => {
                    assertReRole(session, ['agent', 'admin'], 'updateListingStatus');
                    onUpdateState({ ...state, properties: state.properties.map((x) => (x.id === p.id ? { ...x, status: e.target.value as ReProperty['status'] } : x)) });
                    onToast('Listing status updated.');
                  }}
                >
                  <option value="Available">Available</option>
                  <option value="Reserved">Reserved</option>
                  <option value="Sold / Leased">Sold / Leased</option>
                </select>
              </div>
            ))}
          </>
        )}

        {panelRole === 'agent' && tab === 'leads' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Customer Leads & Enquiries ({state.enquiries.length})</h2>
            {state.enquiries.map((q) => (
              <div key={q.id} style={{ padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, display: 'grid', gap: 8 }}>
                <div><strong>{q.propertyTitle}</strong> · {q.customerName} ({q.customerEmail}) · <span>{q.status}</span></div>
                <div style={{ fontSize: 14 }}>{q.message}</div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <input type="text" className="re-input" placeholder="Write agent reply..." value={replyMap[q.id] || ''} onChange={(e) => setReplyMap({ ...replyMap, [q.id]: e.target.value })} style={{ flex: 1, minWidth: 180, border: `1px solid ${cfg.theme.border}` }} />
                  <button type="button" className="re-btn" onClick={() => { assertReRole(session, ['agent', 'admin'], 'replyLead'); onUpdateState({ ...state, enquiries: state.enquiries.map((x) => (x.id === q.id ? { ...x, reply: replyMap[q.id] || 'Confirmed!', status: 'Replied' } : x)) }); onToast('Reply sent.'); }} style={{ background: cfg.theme.primary, color: '#FFFFFF' }}>
                    Reply
                  </button>
                </div>
              </div>
            ))}
          </>
        )}

        {panelRole === 'agent' && tab === 'visits' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Site Visit Schedule ({state.visits.length})</h2>
            {state.visits.map((v) => (
              <div key={v.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, flexWrap: 'wrap', gap: 8 }}>
                <div><strong>{v.propertyTitle}</strong> · {v.customerName} · {v.date} ({v.slot}) · <strong>{v.status}</strong></div>
                <button type="button" className="re-btn" onClick={() => { assertReRole(session, ['agent', 'admin'], 'completeVisit'); onUpdateState({ ...state, visits: state.visits.map((x) => (x.id === v.id ? { ...x, status: 'Completed' } : x)) }); onToast('Visit marked Completed.'); }} style={{ background: cfg.theme.primary, color: '#FFFFFF' }}>
                  Mark Completed
                </button>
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
                <div>
                  <strong>{p.title}</strong> · {p.location} · ₹{p.price.toLocaleString('en-IN')} ·{' '}
                  <strong style={{ color: p.approved ? '#15803D' : '#B45309' }}>{p.approved ? 'Approved (Live)' : 'Pending Approval'}</strong>
                </div>
                <button
                  type="button"
                  className="re-btn"
                  onClick={() => {
                    assertReRole(session, ['admin'], 'approveListing');
                    onUpdateState({ ...state, properties: state.properties.map((x) => (x.id === p.id ? { ...x, approved: !x.approved } : x)) });
                    onToast(`${p.title} ${!p.approved ? 'approved for public listings' : 'moved to pending'}.`);
                  }}
                  style={{ background: p.approved ? '#FEE2E2' : cfg.theme.primary, color: p.approved ? '#991B1B' : '#FFFFFF', borderRadius: 8 }}
                >
                  {p.approved ? 'Unpublish' : 'Approve Listing'}
                </button>
              </div>
            ))}
          </>
        )}

        {panelRole === 'admin' && tab === 'users' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Manage Users & Agents (Admin Only)</h2>
            {state.accounts.map((acc) => (
              <div key={acc.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 10, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, flexWrap: 'wrap', gap: 8 }}>
                <div><strong>{acc.name}</strong> ({acc.email})</div>
                <select
                  aria-label={`Role for ${acc.email}`}
                  className="re-select"
                  style={{ width: 140, border: `1px solid ${cfg.theme.border}` }}
                  value={acc.role}
                  onChange={(e) => {
                    assertReRole(session, ['admin'], 'changeRole');
                    onUpdateState({ ...state, accounts: state.accounts.map((x) => (x.id === acc.id ? { ...x, role: e.target.value as ReRole } : x)) });
                    onToast(`Role updated for ${acc.email}.`);
                  }}
                >
                  <option value="customer">customer</option>
                  <option value="agent">agent</option>
                  <option value="admin">admin</option>
                </select>
              </div>
            ))}
          </>
        )}

        {panelRole === 'admin' && tab === 'reports' && (
          <div>
            <h2 style={{ marginTop: 0, fontFamily: cfg.theme.headingFont }}>Portal Analytics & Reports</h2>
            <p>Approved Listings: {state.properties.filter((p) => p.approved).length} / {state.properties.length}</p>
            <p>Total Enquiries: {state.enquiries.length} · Scheduled Visits: {state.visits.length}</p>
            <button
              type="button"
              className="re-btn"
              onClick={() => {
                const txt = `${cfg.brandName} Portal Report\nListings: ${state.properties.length}\nEnquiries: ${state.enquiries.length}\nVisits: ${state.visits.length}\n`;
                const blob = new Blob([txt], { type: 'text/plain' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `${cfg.id}-report.txt`;
                a.click();
                URL.revokeObjectURL(url);
                onToast('Sample portal report downloaded.');
              }}
              style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}
            >
              Download Portal Report (.txt)
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
