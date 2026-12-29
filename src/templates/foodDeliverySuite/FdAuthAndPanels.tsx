import React, { useState } from 'react';
import {
  BarChart3, Bike, CheckCircle2, Clock, Eye, EyeOff, Lock, LogOut,
  RotateCcw, ShieldCheck, Store, Tag, ToggleLeft, ToggleRight, Users, XCircle,
} from 'lucide-react';
import {
  FdSession, assertFdRole, authenticateFdUser, registerFdCustomer,
} from './fdAuthService';
import { getVisibleOrdersForRole, transitionOrderStatus } from './fdServerEngine';
import { DEMO_FD_ACCOUNTS } from './fdStore';
import { FdDatabase, FdOrderStatus, FdPageId } from './fdTypes';

interface AuthProps {
  db: FdDatabase;
  onUpdateDb: (next: FdDatabase) => void;
  onLoginSuccess: (s: FdSession) => void;
  onNavigate: (p: FdPageId) => void;
}

export const FdAuthScreen: React.FC<AuthProps> = ({ db, onUpdateDb, onLoginSuccess, onNavigate }) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('customer@demo.zest');
  const [password, setPassword] = useState('CustZest!1');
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
        const res = await authenticateFdUser(db, email, password);
        if (!res.ok) setErr(res.error);
        else {
          onLoginSuccess(res.session);
          onNavigate(
            res.session.role === 'restaurant'
              ? 'partner-rest'
              : res.session.role === 'partner'
              ? 'partner-delivery'
              : res.session.role === 'admin'
              ? 'admin'
              : 'home',
          );
        }
      } else if (mode === 'signup') {
        const res = await registerFdCustomer(db, name, email, password);
        if (!res.ok) setErr(res.error);
        else {
          onUpdateDb({ ...db, accounts: [...db.accounts, res.account] });
          onLoginSuccess(res.session);
          onNavigate('home');
        }
      } else {
        setMsg('Demo reset link prepared. No real emails are sent.');
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ maxWidth: 920, margin: '16px auto' }}>
      <div className="zd-card" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))' }}>
        <div style={{ background: 'linear-gradient(145deg, #18181B, #EA3815)', color: '#fff', padding: 28, display: 'grid', gap: 16, alignContent: 'space-between' }}>
          <div>
            <span className="zd-badge" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}>ZestDash · Salted SHA-256 Demo Auth</span>
            <h2 style={{ margin: '14px 0 8px', color: '#fff' }}>Sign in to ZestDash</h2>
            <p style={{ margin: 0, opacity: 0.92, fontSize: '0.92rem', lineHeight: 1.5 }}>
              Public sign-up creates Customer accounts only. Switch roles with the demo credentials to test Restaurant, Delivery Partner, and Admin panels sharing one live database.
            </p>
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            {DEMO_FD_ACCOUNTS.map((d) => (
              <button
                key={d.role}
                type="button"
                className="zd-btn"
                style={{ background: 'rgba(255,255,255,0.14)', color: '#fff', borderColor: 'rgba(255,255,255,0.28)', justifyContent: 'flex-start' }}
                onClick={() => { setMode('login'); setEmail(d.email); setPassword(d.password); setErr(''); setMsg(`Loaded ${d.label} demo credentials.`); }}
              >
                <ShieldCheck size={15} /> {d.label} ({d.email})
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: 24 }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
            {(['login', 'signup', 'forgot'] as const).map((m) => (
              <button key={m} type="button" className={`zd-btn ${mode === m ? 'zd-btn-primary' : 'zd-btn-outline'}`} onClick={() => { setMode(m); setErr(''); setMsg(''); }}>
                {m === 'login' ? 'Sign In' : m === 'signup' ? 'Sign Up' : 'Forgot'}
              </button>
            ))}
          </div>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
            {mode === 'signup' && (
              <div><label style={{ fontWeight: 700, fontSize: '0.84rem' }} htmlFor="zd-a-name">Full Name</label><input id="zd-a-name" className="zd-input" value={name} onChange={(e) => setName(e.target.value)} required /></div>
            )}
            <div><label style={{ fontWeight: 700, fontSize: '0.84rem' }} htmlFor="zd-a-email">Email</label><input id="zd-a-email" type="email" className="zd-input" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
            {mode !== 'forgot' && (
              <div>
                <label style={{ fontWeight: 700, fontSize: '0.84rem' }} htmlFor="zd-a-pwd">Password</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input id="zd-a-pwd" type={showPwd ? 'text' : 'password'} className="zd-input" value={password} onChange={(e) => setPassword(e.target.value)} required />
                  <button type="button" className="zd-btn zd-btn-outline" onClick={() => setShowPwd((v) => !v)} aria-label="Toggle password">{showPwd ? <EyeOff size={16} /> : <Eye size={16} />}</button>
                </div>
              </div>
            )}
            {err && <div className="zd-alert zd-alert-err">{err}</div>}
            {msg && <div className="zd-alert zd-alert-ok">{msg}</div>}
            <button type="submit" disabled={busy} className="zd-btn zd-btn-primary"><Lock size={16} /> {busy ? 'Checking...' : mode === 'login' ? 'Sign In' : mode === 'signup' ? 'Create Account' : 'Reset Demo'}</button>
          </form>
        </div>
      </div>
    </div>
  );
};

interface PanelProps {
  db: FdDatabase;
  session: FdSession;
  panel: 'partner-rest' | 'partner-delivery' | 'admin';
  onUpdateDb: (next: FdDatabase) => void;
  onLogout: () => void;
  onNavigate: (p: FdPageId) => void;
}

export const FdPartnerAndAdminPanels: React.FC<PanelProps> = ({
  db,
  session,
  panel,
  onUpdateDb,
  onLogout,
}) => {
  const [tab, setTab] = useState('orders');
  const [feedback, setFeedback] = useState('');
  const [newCode, setNewCode] = useState('');
  const [newPct, setNewPct] = useState('15');
  const [prepInput, setPrepInput] = useState('25');

  const visibleOrders = getVisibleOrdersForRole(db, session.role, session.email, session.restaurantId);

  const changeOrderStatus = (orderId: string, nextStatus: FdOrderStatus) => {
    try {
      const ord = db.orders.find((o) => o.id === orderId);
      if (!ord) return;
      const res = transitionOrderStatus(ord, nextStatus, session.role, session.email);
      if (!res.ok) { setFeedback(res.error); return; }
      onUpdateDb({
        ...db,
        orders: db.orders.map((o) =>
          o.id === orderId
            ? {
                ...o,
                status: res.next,
                prepMins: nextStatus === 'Accepted' ? Math.max(10, Number(prepInput) || 25) : o.prepMins,
                partnerEmail: session.role === 'partner' ? session.email : o.partnerEmail,
                partnerName: session.role === 'partner' ? session.name : o.partnerName,
              }
            : o,
        ),
      });
      setFeedback(`Order ${orderId} updated to ${res.next}.`);
    } catch (e: unknown) { setFeedback((e as Error).message); }
  };

  // RESTAURANT PARTNER PANEL
  if (panel === 'partner-rest') {
    const restId = session.restaurantId || 'r1';
    const myRest = db.restaurants.find((r) => r.id === restId) ?? db.restaurants[0];
    const restEarnings = visibleOrders.filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + o.bill.discountedSubtotal, 0);

    return (
      <div style={{ display: 'grid', gap: 16 }}>
        <div className="zd-card" style={{ padding: 16, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '0.78rem', color: '#71717A', fontWeight: 700 }}>RESTAURANT PARTNER · {myRest.name.toUpperCase()}</div>
            <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>{session.name}</div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className={`zd-btn ${tab === 'orders' ? 'zd-btn-primary' : 'zd-btn-outline'}`} onClick={() => setTab('orders')}>Live Orders ({visibleOrders.length})</button>
            <button type="button" className={`zd-btn ${tab === 'menu' ? 'zd-btn-primary' : 'zd-btn-outline'}`} onClick={() => setTab('menu')}>Menu &amp; Sold-Out</button>
            <button type="button" className={`zd-btn ${tab === 'earnings' ? 'zd-btn-primary' : 'zd-btn-outline'}`} onClick={() => setTab('earnings')}>Earnings (₹{restEarnings.toFixed(0)})</button>
            <button type="button" className="zd-btn zd-btn-outline" onClick={onLogout}><LogOut size={16} /> Sign Out</button>
          </div>
        </div>

        {feedback && <div className="zd-alert zd-alert-ok">{feedback}</div>}

        {tab === 'orders' && (
          <div className="zd-card" style={{ padding: 16, display: 'grid', gap: 12 }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              <label style={{ fontWeight: 700, fontSize: '0.88rem' }} htmlFor="zd-prep">Prep Time (mins):</label>
              <input id="zd-prep" type="number" className="zd-input" style={{ maxWidth: 100 }} value={prepInput} onChange={(e) => setPrepInput(e.target.value)} />
            </div>
            <table className="zd-table">
              <thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {visibleOrders.map((o) => (
                  <tr key={o.id}>
                    <td data-label="Order">{o.id}</td>
                    <td data-label="Customer">{o.customerName}</td>
                    <td data-label="Items">{o.items.map((i) => `${i.qty}x ${i.name}`).join(', ')}</td>
                    <td data-label="Total">₹{o.bill.total.toFixed(2)}</td>
                    <td data-label="Status"><span className="zd-badge">{o.status}</span></td>
                    <td data-label="Actions" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {o.status === 'Placed' && (
                        <>
                          <button type="button" className="zd-btn zd-btn-primary" onClick={() => changeOrderStatus(o.id, 'Accepted')}><CheckCircle2 size={14} /> Accept</button>
                          <button type="button" className="zd-btn zd-btn-outline" onClick={() => changeOrderStatus(o.id, 'Cancelled')}><XCircle size={14} /> Reject</button>
                        </>
                      )}
                      {o.status === 'Accepted' && <button type="button" className="zd-btn zd-btn-primary" onClick={() => changeOrderStatus(o.id, 'Preparing')}>Start Preparing</button>}
                      {o.status === 'Preparing' && <button type="button" className="zd-btn zd-btn-primary" onClick={() => changeOrderStatus(o.id, 'Ready')}>Mark Ready</button>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'menu' && (
          <div className="zd-card" style={{ padding: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h3 style={{ margin: 0 }}>Menu &amp; Sold-Out Controls</h3>
              <button
                type="button"
                className="zd-btn zd-btn-outline"
                onClick={() => {
                  assertFdRole(session, ['restaurant', 'admin'], 'toggle restaurant open');
                  onUpdateDb({ ...db, restaurants: db.restaurants.map((r) => (r.id === myRest.id ? { ...r, open: !r.open } : r)) });
                }}
              >
                Store: {myRest.open ? 'OPEN' : 'CLOSED'} (Toggle)
              </button>
            </div>
            <table className="zd-table">
              <thead><tr><th>Dish</th><th>Price</th><th>Stock</th><th>Switch</th></tr></thead>
              <tbody>
                {myRest.dishes.map((d) => (
                  <tr key={d.id}>
                    <td data-label="Dish">{d.name}</td>
                    <td data-label="Price">₹{d.price}</td>
                    <td data-label="Stock">{d.soldOut ? 'Sold Out' : 'Available'}</td>
                    <td data-label="Switch">
                      <button
                        type="button"
                        className={`zd-btn ${d.soldOut ? 'zd-btn-primary' : 'zd-btn-outline'}`}
                        onClick={() => {
                          assertFdRole(session, ['restaurant', 'admin'], 'toggle dish sold out');
                          onUpdateDb({
                            ...db,
                            restaurants: db.restaurants.map((r) =>
                              r.id === myRest.id
                                ? { ...r, dishes: r.dishes.map((x) => (x.id === d.id ? { ...x, soldOut: !x.soldOut } : x)) }
                                : r,
                            ),
                          });
                        }}
                      >
                        {d.soldOut ? <ToggleRight size={15} /> : <ToggleLeft size={15} />} {d.soldOut ? 'Restock' : 'Mark Sold Out'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'earnings' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
            <div className="zd-card" style={{ padding: 16 }}><div>Gross Restaurant Sales</div><strong style={{ fontSize: '1.4rem' }}>₹{restEarnings.toFixed(2)}</strong></div>
            <div className="zd-card" style={{ padding: 16 }}><div>Completed / Active Orders</div><strong style={{ fontSize: '1.4rem' }}>{visibleOrders.filter((o) => o.status !== 'Cancelled').length}</strong></div>
          </div>
        )}
      </div>
    );
  }

  // DELIVERY PARTNER PANEL
  if (panel === 'partner-delivery') {
    const completedCount = visibleOrders.filter((o) => o.status === 'Delivered' && o.partnerEmail === session.email).length;
    return (
      <div style={{ display: 'grid', gap: 16 }}>
        <div className="zd-card" style={{ padding: 16, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '0.78rem', color: '#71717A', fontWeight: 700 }}>DELIVERY PARTNER CONSOLE</div>
            <div style={{ fontWeight: 800, fontSize: '1.1rem' }}><Bike size={18} style={{ verticalAlign: 'middle' }} /> {session.name} · Delivered: {completedCount} (₹{completedCount * 40})</div>
          </div>
          <button type="button" className="zd-btn zd-btn-outline" onClick={onLogout}><LogOut size={16} /> Sign Out</button>
        </div>

        {feedback && <div className="zd-alert zd-alert-ok">{feedback}</div>}

        <div className="zd-card" style={{ padding: 16 }}>
          <h3 style={{ marginTop: 0 }}>Available &amp; Active Delivery Jobs</h3>
          {visibleOrders.length === 0 ? 'No ready pickup jobs right now. Restaurants must mark orders Ready.' : (
            <table className="zd-table">
              <thead><tr><th>Order</th><th>Restaurant</th><th>Drop Address</th><th>Pay</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                {visibleOrders.map((o) => (
                  <tr key={o.id}>
                    <td data-label="Order">{o.id}</td>
                    <td data-label="Restaurant">{o.restaurantName}</td>
                    <td data-label="Drop">{o.address}</td>
                    <td data-label="Pay">₹40 fee</td>
                    <td data-label="Status"><span className="zd-badge">{o.status}</span></td>
                    <td data-label="Action" style={{ display: 'flex', gap: 6 }}>
                      {o.status === 'Ready' && <button type="button" className="zd-btn zd-btn-primary" onClick={() => changeOrderStatus(o.id, 'Picked up')}>Accept &amp; Pick Up</button>}
                      {o.status === 'Picked up' && <button type="button" className="zd-btn zd-btn-primary" onClick={() => changeOrderStatus(o.id, 'Delivered')}>Mark Delivered</button>}
                      {o.status === 'Delivered' && 'Completed'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    );
  }

  // ADMIN PANEL
  const totalGmv = db.orders.filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + o.bill.total, 0);
  const statusCounts = ['Placed', 'Accepted', 'Preparing', 'Ready', 'Picked up', 'Delivered', 'Cancelled'].map((st) => ({
    label: st,
    count: db.orders.filter((o) => o.status === st).length,
  }));

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div className="zd-card" style={{ padding: 16, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: '0.78rem', color: '#71717A', fontWeight: 700 }}>ZESTDASH PLATFORM ADMIN</div>
          <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>{session.name}</div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[
            { id: 'orders', label: 'Orders & Refunds', icon: <Clock size={15} /> },
            { id: 'restaurants', label: 'Restaurants', icon: <Store size={15} /> },
            { id: 'coupons', label: 'Coupons', icon: <Tag size={15} /> },
            { id: 'users', label: 'Users', icon: <Users size={15} /> },
            { id: 'charts', label: 'Charts', icon: <BarChart3 size={15} /> },
          ].map((t) => (
            <button key={t.id} type="button" className={`zd-btn ${tab === t.id ? 'zd-btn-primary' : 'zd-btn-outline'}`} onClick={() => setTab(t.id)}>
              {t.icon} {t.label}
            </button>
          ))}
          <button type="button" className="zd-btn zd-btn-outline" onClick={onLogout}><LogOut size={16} /> Sign Out</button>
        </div>
      </div>

      {feedback && <div className="zd-alert zd-alert-ok">{feedback}</div>}

      {tab === 'orders' && (
        <div className="zd-card" style={{ padding: 16 }}>
          <h3 style={{ marginTop: 0 }}>All Platform Orders &amp; Refunds</h3>
          <table className="zd-table">
            <thead><tr><th>ID</th><th>Restaurant</th><th>Customer</th><th>Total</th><th>Status</th><th>Refund</th></tr></thead>
            <tbody>
              {db.orders.map((o) => (
                <tr key={o.id}>
                  <td data-label="ID">{o.id}</td>
                  <td data-label="Restaurant">{o.restaurantName}</td>
                  <td data-label="Customer">{o.customerName}</td>
                  <td data-label="Total">₹{o.bill.total.toFixed(2)}</td>
                  <td data-label="Status"><span className="zd-badge">{o.status}</span></td>
                  <td data-label="Refund">
                    {o.refundStatus === 'Refunded (Demo)' ? 'Refunded (Demo)' : (
                      <button
                        type="button"
                        className="zd-btn zd-btn-outline"
                        onClick={() => {
                          assertFdRole(session, ['admin'], 'issue refund');
                          onUpdateDb({ ...db, orders: db.orders.map((x) => (x.id === o.id ? { ...x, refundStatus: 'Refunded (Demo)' } : x)) });
                          setFeedback(`Issued demo refund for ${o.id}.`);
                        }}
                      >
                        <RotateCcw size={14} /> {o.refundStatus === 'Requested' ? 'Approve Refund' : 'Refund (Demo)'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'restaurants' && (
        <div className="zd-card" style={{ padding: 16 }}>
          <h3 style={{ marginTop: 0 }}>12 Restaurants Control</h3>
          <table className="zd-table">
            <thead><tr><th>Name</th><th>Cuisine</th><th>Status</th><th>Toggle</th></tr></thead>
            <tbody>
              {db.restaurants.map((r) => (
                <tr key={r.id}>
                  <td data-label="Name">{r.name}</td>
                  <td data-label="Cuisine">{r.cuisine}</td>
                  <td data-label="Status">{r.open ? 'Open' : 'Closed'}</td>
                  <td data-label="Toggle">
                    <button
                      type="button"
                      className="zd-btn zd-btn-outline"
                      onClick={() => {
                        assertFdRole(session, ['admin'], 'toggle restaurant');
                        onUpdateDb({ ...db, restaurants: db.restaurants.map((x) => (x.id === r.id ? { ...x, open: !x.open } : x)) });
                      }}
                    >
                      Toggle Open/Closed
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'coupons' && (
        <div className="zd-card" style={{ padding: 16, display: 'grid', gap: 12 }}>
          <h3 style={{ margin: 0 }}>Platform Coupons</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              assertFdRole(session, ['admin'], 'add coupon');
              const code = newCode.trim().toUpperCase();
              const pct = Math.max(5, Math.min(50, Number(newPct) || 10));
              if (code.length < 3) return;
              onUpdateDb({ ...db, coupons: [...db.coupons, { code, title: `${pct}% Off`, discountType: 'percent', value: pct, minItemTotal: 150, active: true }] });
              setNewCode('');
              setFeedback(`Added coupon ${code}.`);
            }}
            style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}
          >
            <input className="zd-input" style={{ maxWidth: 180 }} value={newCode} onChange={(e) => setNewCode(e.target.value)} placeholder="Code e.g. ZEST15" required />
            <input type="number" className="zd-input" style={{ maxWidth: 120 }} value={newPct} onChange={(e) => setNewPct(e.target.value)} required />
            <button type="submit" className="zd-btn zd-btn-primary">Create Coupon</button>
          </form>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {db.coupons.map((c) => <span key={c.code} className="zd-badge">{c.code} — {c.title}</span>)}
          </div>
        </div>
      )}

      {tab === 'users' && (
        <div className="zd-card" style={{ padding: 16 }}>
          <h3 style={{ marginTop: 0 }}>Users &amp; Partners</h3>
          <table className="zd-table">
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th></tr></thead>
            <tbody>
              {db.accounts.map((a) => (
                <tr key={a.id}><td data-label="Name">{a.name}</td><td data-label="Email">{a.email}</td><td data-label="Role">{a.role}</td><td data-label="Status">{a.active ? 'Active' : 'Suspended'}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'charts' && (
        <div className="zd-card" style={{ padding: 18, display: 'grid', gap: 16 }}>
          <h3 style={{ margin: 0 }}>Platform Analytics (GMV: ₹{totalGmv.toFixed(2)})</h3>
          <svg viewBox="0 0 560 180" width="100%" height="180" aria-label="Orders by Status Bar Chart">
            {statusCounts.map((s, idx) => {
              const barH = Math.min(120, s.count * 30 + 6);
              const x = 18 + idx * 76;
              return (
                <g key={s.label}>
                  <rect x={x} y={140 - barH} width="46" height={barH} rx="6" fill="#EA3815" />
                  <text x={x + 23} y={134 - barH} textAnchor="middle" fontSize="11" fontWeight="700" fill="#18181B">{s.count}</text>
                  <text x={x + 23} y="162" textAnchor="middle" fontSize="10" fill="#52525B">{s.label}</text>
                </g>
              );
            })}
          </svg>
        </div>
      )}
    </div>
  );
};
