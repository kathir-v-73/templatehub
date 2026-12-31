import React, { useState } from 'react';
import { Eye, EyeOff, Lock, LogOut, Menu, ShieldCheck, CheckCircle2, XCircle, Building2, FileText, Users, BarChart3 } from 'lucide-react';
import { CommSession, assertCommRole, authenticateCommUser, registerCommTenant } from './commAuthService';
import { DEMO_COMM_ACCOUNTS } from './commStore';
import { CommPageId, CommRole, CommSharedState, CommTemplateConfig } from './commTypes';

interface AuthProps {
  cfg: CommTemplateConfig;
  shared: CommSharedState;
  onUpdateShared: (next: CommSharedState) => void;
  onLoginSuccess: (session: CommSession) => void;
  onNavigate: (p: CommPageId) => void;
}

export const CommAuthScreen: React.FC<AuthProps> = ({
  cfg,
  shared,
  onUpdateShared,
  onLoginSuccess,
  onNavigate,
}) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('tenant@demo.comm');
  const [password, setPassword] = useState('TenantComm!1');
  const [showPwd, setShowPwd] = useState(false);
  const [err, setErr] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    setMsg('');
    setBusy(true);
    try {
      if (mode === 'login') {
        const res = await authenticateCommUser(shared, email, password);
        if (!res.ok) {
          setErr(res.error);
        } else {
          onLoginSuccess(res.session);
          onNavigate(res.session.role);
        }
      } else if (mode === 'signup') {
        const res = await registerCommTenant(shared, name, email, password);
        if (!res.ok) {
          setErr(res.error);
        } else {
          onUpdateShared({ ...shared, accounts: [...shared.accounts, res.account] });
          onLoginSuccess(res.session);
          onNavigate('tenant');
        }
      } else {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
          setErr('Please enter a valid account email.');
        } else {
          setMsg('Demo reset link prepared. No real emails are sent in this preview.');
        }
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ maxWidth: 940, margin: '0 auto', padding: '16px 0' }}>
      <div className="cm-card cm-auth-split">
        <div
          className="cm-auth-brand"
          style={{ background: `linear-gradient(145deg, ${cfg.theme.heroBg}, ${cfg.theme.primary})` }}
        >
          <div>
            <span className="cm-badge" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff' }}>
              {cfg.shortName} · Demo Portal Auth
            </span>
            <h2 style={{ fontFamily: cfg.theme.headingFont, fontSize: 'clamp(1.4rem, 2.6vw, 2rem)', margin: '14px 0 8px', color: '#fff' }}>
              Role-Based Commercial Portal
            </h2>
            <p style={{ margin: 0, opacity: 0.9, fontSize: '0.92rem', lineHeight: 1.55, color: '#fff' }}>
              Public sign-up creates Tenant accounts only. Use the demo credentials to inspect Tenant, Owner, Agent, and Admin workspaces.
            </p>
          </div>
          <div style={{ marginTop: 18 }}>
            <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.85, marginBottom: 8 }}>
              Quick Fill Demo Role
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8 }}>
              {DEMO_COMM_ACCOUNTS.map((d) => (
                <button
                  key={d.role}
                  type="button"
                  className="cm-btn"
                  style={{
                    background: 'rgba(255,255,255,0.14)',
                    color: '#fff',
                    borderColor: 'rgba(255,255,255,0.28)',
                    fontSize: '0.82rem',
                    justifyContent: 'flex-start',
                  }}
                  onClick={() => {
                    setMode('login');
                    setEmail(d.email);
                    setPassword(d.password);
                    setErr('');
                    setMsg(`Loaded ${d.label} demo credentials.`);
                  }}
                >
                  <ShieldCheck size={15} /> {d.role.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div style={{ padding: 24 }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
            {(['login', 'signup', 'forgot'] as const).map((m) => (
              <button
                key={m}
                type="button"
                className={`cm-btn ${mode === m ? 'cm-btn-primary' : 'cm-btn-outline'}`}
                onClick={() => {
                  setMode(m);
                  setErr('');
                  setMsg('');
                }}
              >
                {m === 'login' ? 'Sign In' : m === 'signup' ? 'Tenant Sign Up' : 'Forgot Password'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
            {mode === 'signup' && (
              <div>
                <label className="cm-label" htmlFor="cm-auth-name">Full Name</label>
                <input
                  id="cm-auth-name"
                  className="cm-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Meera Krishnan"
                  required
                />
              </div>
            )}

            <div>
              <label className="cm-label" htmlFor="cm-auth-email">Work Email</label>
              <input
                id="cm-auth-email"
                type="email"
                className="cm-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                required
              />
            </div>

            {mode !== 'forgot' && (
              <div>
                <label className="cm-label" htmlFor="cm-auth-pwd">Password</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    id="cm-auth-pwd"
                    type={showPwd ? 'text' : 'password'}
                    className="cm-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    required
                  />
                  <button
                    type="button"
                    aria-label={showPwd ? 'Hide password' : 'Show password'}
                    className="cm-btn cm-btn-outline"
                    onClick={() => setShowPwd((v) => !v)}
                  >
                    {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            )}

            {err && <div className="cm-alert cm-alert-err">{err}</div>}
            {msg && <div className="cm-alert cm-alert-ok">{msg}</div>}

            <button type="submit" disabled={busy} className="cm-btn cm-btn-primary">
              <Lock size={16} />
              {busy ? 'Verifying...' : mode === 'login' ? 'Sign In to Portal' : mode === 'signup' ? 'Create Tenant Account' : 'Send Demo Reset'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

interface PanelProps {
  cfg: CommTemplateConfig;
  rolePage: CommRole;
  session: CommSession;
  shared: CommSharedState;
  onUpdateShared: (next: CommSharedState) => void;
  onLogout: () => void;
  onNavigate: (p: CommPageId) => void;
}

export const CommRolePanels: React.FC<PanelProps> = ({
  cfg,
  rolePage,
  session,
  shared,
  onUpdateShared,
  onLogout,
  onNavigate,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [tab, setTab] = useState<string>('primary');
  const [statusMsg, setStatusMsg] = useState('');

  const switchRolePage = (r: CommRole) => {
    setDrawerOpen(false);
    setTab('primary');
    setStatusMsg('');
    onNavigate(r);
  };

  const payDemoInvoice = (invId: string) => {
    try {
      assertCommRole(session, ['tenant', 'admin'], 'pay invoice');
      onUpdateShared({
        ...shared,
        invoices: shared.invoices.map((inv) => (inv.id === invId ? { ...inv, status: 'Paid (Demo)' } : inv)),
      });
      setStatusMsg(`Invoice ${invId} marked Paid (Demo).`);
    } catch (e: unknown) {
      setStatusMsg((e as Error).message);
    }
  };

  const updateBookingStatus = (bkId: string, status: 'Approved' | 'Rejected') => {
    try {
      assertCommRole(session, ['owner', 'admin'], 'approve/reject booking');
      onUpdateShared({
        ...shared,
        bookings: shared.bookings.map((b) => (b.id === bkId ? { ...b, status } : b)),
      });
      setStatusMsg(`Lease enquiry ${bkId} updated to ${status}.`);
    } catch (e: unknown) {
      setStatusMsg((e as Error).message);
    }
  };

  const cycleSpaceAvailability = (spaceId: string) => {
    try {
      assertCommRole(session, ['owner', 'admin'], 'update space availability');
      const order: ('Immediate' | 'Next Month' | 'Booked')[] = ['Immediate', 'Next Month', 'Booked'];
      onUpdateShared({
        ...shared,
        spaces: shared.spaces.map((s) =>
          s.id === spaceId ? { ...s, availability: order[(order.indexOf(s.availability) + 1) % order.length] } : s,
        ),
      });
      setStatusMsg(`Updated availability for ${spaceId}.`);
    } catch (e: unknown) {
      setStatusMsg((e as Error).message);
    }
  };

  const toggleVisitStatus = (visitId: string) => {
    try {
      assertCommRole(session, ['agent', 'admin'], 'update site visit status');
      onUpdateShared({
        ...shared,
        visits: shared.visits.map((v) =>
          v.id === visitId ? { ...v, status: v.status === 'Scheduled' ? 'Completed' : 'Scheduled' } : v,
        ),
      });
      setStatusMsg(`Updated visit ${visitId}.`);
    } catch (e: unknown) {
      setStatusMsg((e as Error).message);
    }
  };

  const toggleSpaceApproval = (spaceId: string) => {
    try {
      assertCommRole(session, ['admin'], 'approve space listing');
      onUpdateShared({
        ...shared,
        spaces: shared.spaces.map((s) => (s.id === spaceId ? { ...s, approved: !s.approved } : s)),
      });
      setStatusMsg(`Toggled approval status for ${spaceId}.`);
    } catch (e: unknown) {
      setStatusMsg((e as Error).message);
    }
  };

  const toggleUserActive = (accId: string) => {
    try {
      assertCommRole(session, ['admin'], 'toggle user account');
      onUpdateShared({
        ...shared,
        accounts: shared.accounts.map((a) => (a.id === accId && a.role !== 'admin' ? { ...a, active: !a.active } : a)),
      });
      setStatusMsg(`Updated account ${accId}.`);
    } catch (e: unknown) {
      setStatusMsg((e as Error).message);
    }
  };

  const tenantBookings = session.role === 'admin' ? shared.bookings : shared.bookings.filter((b) => b.tenantEmail === session.email);
  const tenantVisits = session.role === 'admin' ? shared.visits : shared.visits.filter((v) => v.visitorEmail === session.email);
  const tenantInvoices = session.role === 'admin' ? shared.invoices : shared.invoices.filter((i) => i.tenantEmail === session.email);

  const navItems: { id: string; label: string; icon: React.ReactNode }[] =
    rolePage === 'tenant'
      ? [
          { id: 'primary', label: 'Lease Enquiries', icon: <FileText size={16} /> },
          { id: 'visits', label: 'Site Visits', icon: <Building2 size={16} /> },
          { id: 'invoices', label: 'Invoices (Demo)', icon: <BarChart3 size={16} /> },
        ]
      : rolePage === 'owner'
      ? [
          { id: 'primary', label: 'Listings & Availability', icon: <Building2 size={16} /> },
          { id: 'requests', label: 'Lease Requests', icon: <FileText size={16} /> },
          { id: 'income', label: 'Income Summary', icon: <BarChart3 size={16} /> },
        ]
      : rolePage === 'agent'
      ? [
          { id: 'primary', label: 'Active Leads', icon: <Users size={16} /> },
          { id: 'visits', label: 'Site Visit Schedule', icon: <Building2 size={16} /> },
        ]
      : [
          { id: 'primary', label: 'Listing Approvals', icon: <Building2 size={16} /> },
          { id: 'users', label: 'Users & Roles', icon: <Users size={16} /> },
          { id: 'reports', label: 'Portal Reports', icon: <BarChart3 size={16} /> },
        ];

  const approvedRevenue = shared.bookings
    .filter((b) => b.status === 'Approved')
    .reduce((acc, b) => acc + b.totalEstimate, 0);

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div className="cm-card" style={{ padding: 16, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            className="cm-btn cm-btn-outline cm-panel-menu-btn"
            onClick={() => setDrawerOpen((v) => !v)}
          >
            <Menu size={16} /> Menu
          </button>
          <div>
            <div style={{ fontSize: '0.78rem', color: cfg.theme.muted, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              {rolePage.toUpperCase()} WORKSPACE · DEMO SESSION
            </div>
            <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{session.name} ({session.role})</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(['tenant', 'owner', 'agent', 'admin'] as const).map((r) => (
            <button
              key={r}
              type="button"
              className={`cm-btn ${rolePage === r ? 'cm-btn-primary' : 'cm-btn-outline'}`}
              onClick={() => switchRolePage(r)}
            >
              {r[0].toUpperCase() + r.slice(1)}
            </button>
          ))}
          <button type="button" className="cm-btn cm-btn-outline" onClick={onLogout}>
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </div>

      {statusMsg && <div className="cm-alert cm-alert-ok">{statusMsg}</div>}

      <div className="cm-panel-shell">
        <aside className={`cm-card cm-panel-sidebar ${drawerOpen ? 'open' : ''}`} style={{ padding: 12, display: 'grid', gap: 8, alignContent: 'start' }}>
          {navItems.map((it) => (
            <button
              key={it.id}
              type="button"
              className={`cm-btn ${tab === it.id ? 'cm-btn-primary' : 'cm-btn-outline'}`}
              style={{ justifyContent: 'flex-start', width: '100%' }}
              onClick={() => {
                setTab(it.id);
                setDrawerOpen(false);
              }}
            >
              {it.icon} {it.label}
            </button>
          ))}
        </aside>

        <div className="cm-card" style={{ padding: 18 }}>
          {rolePage === 'tenant' && tab === 'primary' && (
            <div>
              <h3 style={{ marginTop: 0 }}>Your Lease Enquiries & Bookings</h3>
              <table className="cm-table">
                <thead>
                  <tr><th>ID</th><th>Space</th><th>Start Date</th><th>Monthly + CAM</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {tenantBookings.map((b) => (
                    <tr key={b.id}>
                      <td data-label="ID">{b.id}</td>
                      <td data-label="Space">{b.spaceTitle}</td>
                      <td data-label="Start Date">{b.startDate}</td>
                      <td data-label="Monthly + CAM">₹{b.totalEstimate.toLocaleString('en-IN')}</td>
                      <td data-label="Status"><span className="cm-badge">{b.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {rolePage === 'tenant' && tab === 'visits' && (
            <div>
              <h3 style={{ marginTop: 0 }}>Scheduled Site Visits</h3>
              <table className="cm-table">
                <thead>
                  <tr><th>ID</th><th>Space</th><th>Date</th><th>Slot</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {tenantVisits.map((v) => (
                    <tr key={v.id}>
                      <td data-label="ID">{v.id}</td>
                      <td data-label="Space">{v.spaceTitle}</td>
                      <td data-label="Date">{v.date}</td>
                      <td data-label="Slot">{v.slot}</td>
                      <td data-label="Status"><span className="cm-badge">{v.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {rolePage === 'tenant' && tab === 'invoices' && (
            <div>
              <h3 style={{ marginTop: 0 }}>Invoices (Simulated Payment)</h3>
              <table className="cm-table">
                <thead>
                  <tr><th>Invoice</th><th>Space</th><th>Description</th><th>Amount</th><th>Status</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {tenantInvoices.map((inv) => (
                    <tr key={inv.id}>
                      <td data-label="Invoice">{inv.id}</td>
                      <td data-label="Space">{inv.spaceTitle}</td>
                      <td data-label="Description">{inv.label}</td>
                      <td data-label="Amount">₹{inv.amount.toLocaleString('en-IN')}</td>
                      <td data-label="Status"><span className="cm-badge">{inv.status}</span></td>
                      <td data-label="Action">
                        {inv.status === 'Due' ? (
                          <button type="button" className="cm-btn cm-btn-primary" onClick={() => payDemoInvoice(inv.id)}>
                            Pay Demo
                          </button>
                        ) : (
                          'Cleared'
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {rolePage === 'owner' && tab === 'primary' && (
            <div>
              <h3 style={{ marginTop: 0 }}>Owned Commercial Listings & Availability</h3>
              <table className="cm-table">
                <thead>
                  <tr><th>ID</th><th>Space</th><th>Rent</th><th>Approval</th><th>Availability</th><th>Toggle</th></tr>
                </thead>
                <tbody>
                  {shared.spaces.map((s) => (
                    <tr key={s.id}>
                      <td data-label="ID">{s.id}</td>
                      <td data-label="Space">{s.title}</td>
                      <td data-label="Rent">₹{s.price.toLocaleString('en-IN')}</td>
                      <td data-label="Approval">{s.approved ? 'Approved' : 'Pending Admin'}</td>
                      <td data-label="Availability"><span className="cm-badge">{s.availability}</span></td>
                      <td data-label="Toggle">
                        <button type="button" className="cm-btn cm-btn-outline" onClick={() => cycleSpaceAvailability(s.id)}>
                          Cycle Status
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {rolePage === 'owner' && tab === 'requests' && (
            <div>
              <h3 style={{ marginTop: 0 }}>Incoming Lease Requests</h3>
              <table className="cm-table">
                <thead>
                  <tr><th>ID</th><th>Tenant</th><th>Space</th><th>Monthly + CAM</th><th>Status</th><th>Decision</th></tr>
                </thead>
                <tbody>
                  {shared.bookings.map((b) => (
                    <tr key={b.id}>
                      <td data-label="ID">{b.id}</td>
                      <td data-label="Tenant">{b.tenantName}</td>
                      <td data-label="Space">{b.spaceTitle}</td>
                      <td data-label="Monthly + CAM">₹{b.totalEstimate.toLocaleString('en-IN')}</td>
                      <td data-label="Status"><span className="cm-badge">{b.status}</span></td>
                      <td data-label="Decision" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        <button type="button" className="cm-btn cm-btn-primary" onClick={() => updateBookingStatus(b.id, 'Approved')}>
                          <CheckCircle2 size={14} /> Approve
                        </button>
                        <button type="button" className="cm-btn cm-btn-outline" onClick={() => updateBookingStatus(b.id, 'Rejected')}>
                          <XCircle size={14} /> Reject
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {rolePage === 'owner' && tab === 'income' && (
            <div style={{ display: 'grid', gap: 12 }}>
              <h3 style={{ margin: 0 }}>Sample Lease Income Report</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
                <div className="cm-card" style={{ padding: 14 }}>
                  <div style={{ fontSize: '0.8rem', color: cfg.theme.muted }}>Approved Monthly Run-Rate</div>
                  <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>₹{approvedRevenue.toLocaleString('en-IN')}</div>
                </div>
                <div className="cm-card" style={{ padding: 14 }}>
                  <div style={{ fontSize: '0.8rem', color: cfg.theme.muted }}>Approved Leases</div>
                  <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>{shared.bookings.filter((b) => b.status === 'Approved').length}</div>
                </div>
                <div className="cm-card" style={{ padding: 14 }}>
                  <div style={{ fontSize: '0.8rem', color: cfg.theme.muted }}>Live Portfolio Units</div>
                  <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>{shared.spaces.filter((s) => s.approved).length}</div>
                </div>
              </div>
            </div>
          )}

          {rolePage === 'agent' && tab === 'primary' && (
            <div>
              <h3 style={{ marginTop: 0 }}>Commercial Leasing Leads</h3>
              <table className="cm-table">
                <thead>
                  <tr><th>ID</th><th>Lead</th><th>Space</th><th>Start Date</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {shared.bookings.map((b) => (
                    <tr key={b.id}>
                      <td data-label="ID">{b.id}</td>
                      <td data-label="Lead">{b.tenantName} ({b.tenantEmail})</td>
                      <td data-label="Space">{b.spaceTitle}</td>
                      <td data-label="Start Date">{b.startDate}</td>
                      <td data-label="Status"><span className="cm-badge">{b.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {rolePage === 'agent' && tab === 'visits' && (
            <div>
              <h3 style={{ marginTop: 0 }}>Site Visits Assigned</h3>
              <table className="cm-table">
                <thead>
                  <tr><th>ID</th><th>Visitor</th><th>Space</th><th>Date & Slot</th><th>Status</th><th>Update</th></tr>
                </thead>
                <tbody>
                  {shared.visits.map((v) => (
                    <tr key={v.id}>
                      <td data-label="ID">{v.id}</td>
                      <td data-label="Visitor">{v.visitorName}</td>
                      <td data-label="Space">{v.spaceTitle}</td>
                      <td data-label="Date & Slot">{v.date} · {v.slot}</td>
                      <td data-label="Status"><span className="cm-badge">{v.status}</span></td>
                      <td data-label="Update">
                        <button type="button" className="cm-btn cm-btn-outline" onClick={() => toggleVisitStatus(v.id)}>
                          Toggle Done
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {rolePage === 'admin' && tab === 'primary' && (
            <div>
              <h3 style={{ marginTop: 0 }}>Space Approvals Queue</h3>
              <table className="cm-table">
                <thead>
                  <tr><th>ID</th><th>Space</th><th>Location</th><th>Status</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {shared.spaces.map((s) => (
                    <tr key={s.id}>
                      <td data-label="ID">{s.id}</td>
                      <td data-label="Space">{s.title}</td>
                      <td data-label="Location">{s.location}</td>
                      <td data-label="Status"><span className="cm-badge">{s.approved ? 'Approved' : 'Pending Approval'}</span></td>
                      <td data-label="Action">
                        <button type="button" className="cm-btn cm-btn-primary" onClick={() => toggleSpaceApproval(s.id)}>
                          {s.approved ? 'Unpublish' : 'Approve Listing'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {rolePage === 'admin' && tab === 'users' && (
            <div>
              <h3 style={{ marginTop: 0 }}>Portal Accounts & Role Controls</h3>
              <table className="cm-table">
                <thead>
                  <tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {shared.accounts.map((a) => (
                    <tr key={a.id}>
                      <td data-label="Name">{a.name}</td>
                      <td data-label="Email">{a.email}</td>
                      <td data-label="Role">{a.role}</td>
                      <td data-label="Status">{a.active ? 'Active' : 'Disabled'}</td>
                      <td data-label="Action">
                        {a.role !== 'admin' ? (
                          <button type="button" className="cm-btn cm-btn-outline" onClick={() => toggleUserActive(a.id)}>
                            {a.active ? 'Disable' : 'Enable'}
                          </button>
                        ) : (
                          'Protected'
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {rolePage === 'admin' && tab === 'reports' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
              <div className="cm-card" style={{ padding: 14 }}>
                <div style={{ fontSize: '0.8rem', color: cfg.theme.muted }}>Total Spaces</div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>{shared.spaces.length}</div>
              </div>
              <div className="cm-card" style={{ padding: 14 }}>
                <div style={{ fontSize: '0.8rem', color: cfg.theme.muted }}>Pending Approval</div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>{shared.spaces.filter((s) => !s.approved).length}</div>
              </div>
              <div className="cm-card" style={{ padding: 14 }}>
                <div style={{ fontSize: '0.8rem', color: cfg.theme.muted }}>Lease Enquiries</div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>{shared.bookings.length}</div>
              </div>
              <div className="cm-card" style={{ padding: 14 }}>
                <div style={{ fontSize: '0.8rem', color: cfg.theme.muted }}>Site Visits</div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>{shared.visits.length}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
