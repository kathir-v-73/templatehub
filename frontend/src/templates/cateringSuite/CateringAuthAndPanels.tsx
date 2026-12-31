import React, { useState } from 'react';
import {
  BarChart3, Calendar, CheckCircle2, ChefHat, ClipboardList, Eye, EyeOff,
  Lock, LogOut, MessageSquare, ShieldCheck, Truck, Users,
} from 'lucide-react';
import {
  CateringSession, assertCateringRole, authenticateCateringUser, registerCateringCustomer,
} from './cateringAuthService';
import { getCateringEventsForRole, transitionCateringStatus } from './cateringServerEngine';
import { DEMO_CATERING_ACCOUNTS } from './cateringStore';
import { CateringDatabase, CateringPageId, CateringRole, CateringStatus, CateringThemeConfig } from './cateringTypes';

interface AuthProps {
  cfg: CateringThemeConfig;
  db: CateringDatabase;
  onUpdateDb: (next: CateringDatabase) => void;
  onLoginSuccess: (s: CateringSession) => void;
  onNavigate: (p: CateringPageId) => void;
}

export const CateringAuthScreen: React.FC<AuthProps> = ({ cfg, db, onUpdateDb, onLoginSuccess, onNavigate }) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('customer@demo.cater');
  const [password, setPassword] = useState('CustCater!1');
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
        const res = await authenticateCateringUser(db, email, password);
        if (!res.ok) setErr(res.error);
        else {
          onLoginSuccess(res.session);
          onNavigate(res.session.role);
        }
      } else if (mode === 'signup') {
        const res = await registerCateringCustomer(db, name, email, password);
        if (!res.ok) setErr(res.error);
        else {
          onUpdateDb({ ...db, accounts: [...db.accounts, res.account] });
          onLoginSuccess(res.session);
          onNavigate('customer');
        }
      } else {
        setMsg('Demo reset link prepared. No real emails are sent.');
      }
    } finally { setBusy(false); }
  };

  return (
    <div style={{ maxWidth: 920, margin: '12px auto' }}>
      <div className="ct-card" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))' }}>
        <div style={{ background: `linear-gradient(145deg, ${cfg.theme.heroBg}, ${cfg.theme.primary})`, color: '#fff', padding: 28, display: 'grid', gap: 16, alignContent: 'space-between' }}>
          <div>
            <span className="ct-badge" style={{ background: 'rgba(255,255,255,0.18)', color: '#fff' }}>{cfg.shortName} · Demo Auth</span>
            <h2 style={{ margin: '14px 0 8px', color: '#fff' }}>Catering Portal Sign In</h2>
            <p style={{ margin: 0, opacity: 0.9, fontSize: '0.92rem' }}>
              Switch between Customer, Admin, Kitchen Staff, and Service Staff sharing one live catering database.
            </p>
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            {DEMO_CATERING_ACCOUNTS.map((d) => (
              <button
                key={d.role}
                type="button"
                className="ct-btn"
                style={{ background: 'rgba(255,255,255,0.14)', color: '#fff', borderColor: 'rgba(255,255,255,0.28)', justifyContent: 'flex-start' }}
                onClick={() => { setMode('login'); setEmail(d.email); setPassword(d.password); setErr(''); setMsg(`Loaded ${d.label}.`); }}
              >
                <ShieldCheck size={15} /> {d.label} ({d.email})
              </button>
            ))}
          </div>
        </div>
        <div style={{ padding: 24 }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
            {(['login', 'signup', 'forgot'] as const).map((m) => (
              <button key={m} type="button" className={`ct-btn ${mode === m ? 'ct-btn-primary' : 'ct-btn-outline'}`} onClick={() => { setMode(m); setErr(''); setMsg(''); }}>
                {m === 'login' ? 'Sign In' : m === 'signup' ? 'Sign Up' : 'Forgot'}
              </button>
            ))}
          </div>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
            {mode === 'signup' && <div><label className="ct-label" htmlFor="ct-a-name">Full Name</label><input id="ct-a-name" className="ct-input" value={name} onChange={(e) => setName(e.target.value)} required /></div>}
            <div><label className="ct-label" htmlFor="ct-a-email">Email</label><input id="ct-a-email" type="email" className="ct-input" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
            {mode !== 'forgot' && (
              <div>
                <label className="ct-label" htmlFor="ct-a-pwd">Password</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input id="ct-a-pwd" type={showPwd ? 'text' : 'password'} className="ct-input" value={password} onChange={(e) => setPassword(e.target.value)} required />
                  <button type="button" className="ct-btn ct-btn-outline" onClick={() => setShowPwd((v) => !v)} aria-label="Toggle password">{showPwd ? <EyeOff size={16} /> : <Eye size={16} />}</button>
                </div>
              </div>
            )}
            {err && <div className="ct-alert ct-alert-err">{err}</div>}
            {msg && <div className="ct-alert ct-alert-ok">{msg}</div>}
            <button type="submit" disabled={busy} className="ct-btn ct-btn-primary"><Lock size={16} /> {busy ? 'Checking...' : mode === 'login' ? 'Sign In' : mode === 'signup' ? 'Create Host Account' : 'Reset Demo'}</button>
          </form>
        </div>
      </div>
    </div>
  );
};

interface PanelProps {
  cfg: CateringThemeConfig;
  rolePage: CateringRole;
  session: CateringSession;
  db: CateringDatabase;
  onUpdateDb: (next: CateringDatabase) => void;
  onLogout: () => void;
  onNavigate: (p: CateringPageId, eid?: string) => void;
}

export const CateringRolePanels: React.FC<PanelProps> = ({
  cfg,
  rolePage,
  session,
  db,
  onUpdateDb,
  onLogout,
  onNavigate,
}) => {
  const [tab, setTab] = useState('primary');
  const [feedback, setFeedback] = useState('');
  const [blockDate, setBlockDate] = useState('2027-03-15');
  const [msgInput, setMsgInput] = useState('');
  const [msgTargetId, setMsgTargetId] = useState(db.events[0]?.id ?? '');

  const visibleEvents = getCateringEventsForRole(db, session.role, session.email);

  const changeStatus = (id: string, next: CateringStatus) => {
    const ev = db.events.find((e) => e.id === id);
    if (!ev) return;
    const res = transitionCateringStatus(ev.status, next, session.role);
    if (!res.ok) { setFeedback(res.error); return; }
    onUpdateDb({ ...db, events: db.events.map((e) => (e.id === id ? { ...e, status: res.next } : e)) });
    setFeedback(`Event ${id} moved to ${res.next}.`);
  };

  const toggleChecklistItem = (eventId: string, idx: number) => {
    try {
      assertCateringRole(session, ['kitchen', 'admin'], 'update kitchen checklist');
      onUpdateDb({
        ...db,
        events: db.events.map((e) =>
          e.id === eventId
            ? { ...e, kitchenChecklist: e.kitchenChecklist.map((c, i) => (i === idx ? { ...c, done: !c.done } : c)) }
            : e,
        ),
      });
    } catch (e: unknown) { setFeedback((e as Error).message); }
  };

  const confirmedRevenue = db.events.filter((e) => e.status !== 'Lost/Cancelled' && e.status !== 'Quoted' && e.status !== 'Enquiry').reduce((s, e) => s + e.calc.grandTotal, 0);
  const collectedAdvance = db.events.reduce((s, e) => s + e.receivedAmount, 0);

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div className="ct-card" style={{ padding: 16, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: '0.78rem', color: cfg.theme.muted, fontWeight: 700 }}>{rolePage.toUpperCase()} PANEL · DEMO</div>
          <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>{session.name}</div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(['customer', 'admin', 'kitchen', 'service'] as const).map((r) => (
            <button key={r} type="button" className={`ct-btn ${rolePage === r ? 'ct-btn-primary' : 'ct-btn-outline'}`} onClick={() => { setTab('primary'); onNavigate(r); }}>{r[0].toUpperCase() + r.slice(1)}</button>
          ))}
          <button type="button" className="ct-btn ct-btn-outline" onClick={onLogout}><LogOut size={16} /> Sign Out</button>
        </div>
      </div>

      {feedback && <div className="ct-alert ct-alert-ok">{feedback}</div>}

      {rolePage === 'customer' && (
        <div className="ct-card" style={{ padding: 18, display: 'grid', gap: 14 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className={`ct-btn ${tab === 'primary' ? 'ct-btn-primary' : 'ct-btn-outline'}`} onClick={() => setTab('primary')}>Quotations &amp; Bookings</button>
            <button type="button" className={`ct-btn ${tab === 'msgs' ? 'ct-btn-primary' : 'ct-btn-outline'}`} onClick={() => setTab('msgs')}><MessageSquare size={15} /> Messages</button>
          </div>
          {tab === 'primary' ? (
            <table className="ct-table">
              <thead><tr><th>ID</th><th>Event</th><th>Date</th><th>Total</th><th>Received</th><th>Balance</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                {visibleEvents.map((e) => (
                  <tr key={e.id}>
                    <td data-label="ID">{e.id}</td>
                    <td data-label="Event">{e.eventType} ({e.guests})</td>
                    <td data-label="Date">{e.eventDate}</td>
                    <td data-label="Total">₹{e.calc.grandTotal.toLocaleString('en-IN')}</td>
                    <td data-label="Received">₹{e.receivedAmount.toLocaleString('en-IN')}</td>
                    <td data-label="Balance">₹{e.balanceAmount.toLocaleString('en-IN')}</td>
                    <td data-label="Status"><span className="ct-badge">{e.status}</span></td>
                    <td data-label="Action"><button type="button" className="ct-btn ct-btn-outline" onClick={() => onNavigate(e.status === 'Quoted' ? 'quote' : 'booking', e.id)}>Open</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div style={{ display: 'grid', gap: 10 }}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!msgInput.trim()) return;
                  onUpdateDb({ ...db, events: db.events.map((ev) => (ev.id === msgTargetId ? { ...ev, messages: [...ev.messages, `${session.name}: ${msgInput.trim()}`] } : ev)) });
                  setMsgInput('');
                }}
                style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}
              >
                <select className="ct-select" style={{ maxWidth: 200 }} value={msgTargetId} onChange={(e) => setMsgTargetId(e.target.value)}>
                  {visibleEvents.map((ev) => <option key={ev.id} value={ev.id}>{ev.id} — {ev.eventType}</option>)}
                </select>
                <input className="ct-input" style={{ flex: 1, minWidth: 200 }} value={msgInput} onChange={(e) => setMsgInput(e.target.value)} placeholder="Message catering coordinator..." required />
                <button type="submit" className="ct-btn ct-btn-primary">Send</button>
              </form>
              {visibleEvents.map((ev) => ev.messages.length > 0 && (
                <div key={ev.id} className="ct-card" style={{ padding: 12 }}><strong>{ev.id}:</strong> {ev.messages.join(' | ')}</div>
              ))}
            </div>
          )}
        </div>
      )}

      {rolePage === 'admin' && (
        <div className="ct-card" style={{ padding: 18, display: 'grid', gap: 14 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className={`ct-btn ${tab === 'primary' ? 'ct-btn-primary' : 'ct-btn-outline'}`} onClick={() => setTab('primary')}>Enquiries &amp; Bookings</button>
            <button type="button" className={`ct-btn ${tab === 'calendar' ? 'ct-btn-primary' : 'ct-btn-outline'}`} onClick={() => setTab('calendar')}><Calendar size={15} /> Calendar &amp; Capacity</button>
            <button type="button" className={`ct-btn ${tab === 'packages' ? 'ct-btn-primary' : 'ct-btn-outline'}`} onClick={() => setTab('packages')}>Packages &amp; Prices</button>
            <button type="button" className={`ct-btn ${tab === 'staff' ? 'ct-btn-primary' : 'ct-btn-outline'}`} onClick={() => setTab('staff')}><Users size={15} /> Staff</button>
            <button type="button" className={`ct-btn ${tab === 'charts' ? 'ct-btn-primary' : 'ct-btn-outline'}`} onClick={() => setTab('charts')}><BarChart3 size={15} /> Revenue Charts</button>
          </div>

          {tab === 'primary' && (
            <table className="ct-table">
              <thead><tr><th>ID</th><th>Host</th><th>Date</th><th>Total</th><th>Status</th><th>Update</th></tr></thead>
              <tbody>
                {db.events.map((e) => (
                  <tr key={e.id}>
                    <td data-label="ID">{e.id}</td>
                    <td data-label="Host">{e.customerName} ({e.guests})</td>
                    <td data-label="Date">{e.eventDate}</td>
                    <td data-label="Total">₹{e.calc.grandTotal.toLocaleString('en-IN')}</td>
                    <td data-label="Status"><span className="ct-badge">{e.status}</span></td>
                    <td data-label="Update" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {(['Quoted', 'Confirmed', 'Preparing', 'Delivered', 'Completed', 'Lost/Cancelled'] as const).map((st) => (
                        <button key={st} type="button" className="ct-btn ct-btn-outline" style={{ minHeight: 34, padding: '2px 8px', fontSize: '0.78rem' }} onClick={() => changeStatus(e.id, st)}>{st}</button>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {tab === 'calendar' && (
            <div style={{ display: 'grid', gap: 12 }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                <label className="ct-label" style={{ margin: 0 }} htmlFor="ct-cap">Daily Max Confirmed Events:</label>
                <input id="ct-cap" type="number" min={1} max={10} className="ct-input" style={{ maxWidth: 90 }} value={db.dailyMaxEvents} onChange={(e) => onUpdateDb({ ...db, dailyMaxEvents: Math.max(1, Number(e.target.value) || 2) })} />
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                <input type="date" className="ct-input" style={{ maxWidth: 200 }} value={blockDate} onChange={(e) => setBlockDate(e.target.value)} />
                <button type="button" className="ct-btn ct-btn-primary" onClick={() => { if (!db.unavailableDates.includes(blockDate)) onUpdateDb({ ...db, unavailableDates: [...db.unavailableDates, blockDate] }); }}>Block Unavailable Date</button>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {db.unavailableDates.map((d) => <span key={d} className="ct-badge">Blocked: {d}</span>)}
              </div>
            </div>
          )}

          {tab === 'packages' && (
            <table className="ct-table">
              <thead><tr><th>Package</th><th>Rate / Guest</th><th>Max Swaps</th><th>Adjust</th></tr></thead>
              <tbody>
                {db.packages.map((p) => (
                  <tr key={p.id}>
                    <td data-label="Package">{p.name}</td>
                    <td data-label="Rate">₹{p.pricePerGuest}</td>
                    <td data-label="Max Swaps">{p.maxSwaps}</td>
                    <td data-label="Adjust" style={{ display: 'flex', gap: 6 }}>
                      <button type="button" className="ct-btn ct-btn-outline" onClick={() => onUpdateDb({ ...db, packages: db.packages.map((x) => (x.id === p.id ? { ...x, pricePerGuest: Math.max(150, x.pricePerGuest - 25) } : x)) })}>-₹25</button>
                      <button type="button" className="ct-btn ct-btn-primary" onClick={() => onUpdateDb({ ...db, packages: db.packages.map((x) => (x.id === p.id ? { ...x, pricePerGuest: x.pricePerGuest + 25 } : x)) })}>+₹25</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {tab === 'staff' && (
            <table className="ct-table">
              <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th></tr></thead>
              <tbody>
                {db.accounts.map((a) => <tr key={a.id}><td data-label="Name">{a.name}</td><td data-label="Email">{a.email}</td><td data-label="Role">{a.role}</td><td data-label="Status">{a.active ? 'Active' : 'Disabled'}</td></tr>)}
              </tbody>
            </table>
          )}

          {tab === 'charts' && (
            <div style={{ display: 'grid', gap: 12 }}>
              <div>Confirmed Booking Value: <strong>₹{confirmedRevenue.toLocaleString('en-IN')}</strong> · Collected Advances: <strong>₹{collectedAdvance.toLocaleString('en-IN')}</strong></div>
              <svg viewBox="0 0 560 170" width="100%" height="170" aria-label="Catering Status Chart">
                {(['Enquiry', 'Quoted', 'Confirmed', 'Preparing', 'Delivered', 'Completed'] as const).map((st, idx) => {
                  const cnt = db.events.filter((e) => e.status === st).length;
                  const h = Math.min(115, cnt * 28 + 6);
                  const x = 18 + idx * 88;
                  return (
                    <g key={st}>
                      <rect x={x} y={135 - h} width="52" height={h} rx="6" fill={cfg.theme.primary} />
                      <text x={x + 26} y={128 - h} textAnchor="middle" fontSize="11" fontWeight="700" fill={cfg.theme.text}>{cnt}</text>
                      <text x={x + 26} y="156" textAnchor="middle" fontSize="10" fill={cfg.theme.muted}>{st}</text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </div>
      )}

      {rolePage === 'kitchen' && (
        <div className="ct-card" style={{ padding: 18, display: 'grid', gap: 14 }}>
          <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}><ChefHat size={20} /> Kitchen Event Sheets &amp; Prep Checklists</h3>
          {visibleEvents.map((e) => (
            <div key={e.id} className="ct-card" style={{ padding: 14, display: 'grid', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                <strong>{e.id} — {e.eventType} · {e.guests} Guests · {e.eventDate} ({e.eventTime})</strong>
                <span className="ct-badge">{e.status}</span>
              </div>
              <div style={{ fontSize: '0.86rem', color: cfg.theme.muted }}>Dishes Scaled for {e.guests} pax: {e.selectedDishes.join(', ')}</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {e.kitchenChecklist.map((c, idx) => (
                  <button key={idx} type="button" className={`ct-btn ${c.done ? 'ct-btn-primary' : 'ct-btn-outline'}`} onClick={() => toggleChecklistItem(e.id, idx)}>
                    <ClipboardList size={14} /> {c.item} {c.done ? '✓' : ''}
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {e.status === 'Confirmed' && <button type="button" className="ct-btn ct-btn-primary" onClick={() => changeStatus(e.id, 'Preparing')}>Start Preparing</button>}
                {e.status === 'Preparing' && <button type="button" className="ct-btn ct-btn-primary" onClick={() => changeStatus(e.id, 'Delivered')}>Mark Delivered to Venue</button>}
              </div>
            </div>
          ))}
        </div>
      )}

      {rolePage === 'service' && (
        <div className="ct-card" style={{ padding: 18, display: 'grid', gap: 14 }}>
          <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}><Truck size={20} /> Assigned Banquet Events &amp; Timing</h3>
          <table className="ct-table">
            <thead><tr><th>Event</th><th>Venue &amp; Timing</th><th>Guests</th><th>Extras</th><th>Status</th><th>Complete</th></tr></thead>
            <tbody>
              {visibleEvents.map((e) => (
                <tr key={e.id}>
                  <td data-label="Event">{e.id} ({e.eventType})</td>
                  <td data-label="Venue & Timing">{e.venue} · {e.eventDate} {e.eventTime}</td>
                  <td data-label="Guests">{e.guests}</td>
                  <td data-label="Extras">{e.hasCounter ? 'Live Counter' : 'Standard'} · {e.hasStaff ? 'Service Staff' : 'Self-Service'}</td>
                  <td data-label="Status"><span className="ct-badge">{e.status}</span></td>
                  <td data-label="Complete">
                    {e.status === 'Delivered' ? (
                      <button type="button" className="ct-btn ct-btn-primary" onClick={() => changeStatus(e.id, 'Completed')}><CheckCircle2 size={14} /> Mark Completed</button>
                    ) : e.status === 'Completed' ? 'Completed ✓' : 'Awaiting Kitchen Delivery'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
