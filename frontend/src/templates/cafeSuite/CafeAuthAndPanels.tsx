import React, { useState } from 'react';
import {
  Award, BarChart3, Coffee, Eye, EyeOff, Heart, Lock, LogOut, Menu,
  ShieldCheck, Tag, ToggleLeft, ToggleRight, Users, Utensils,
} from 'lucide-react';
import {
  CafeSession, assertCafeRole, authenticateCafeUser, registerCafeCustomer,
} from './cafeAuthService';
import { DEMO_CAFE_ACCOUNTS } from './cafeStore';
import { CafeMenuItem, CafeOrder, CafePageId, CafeRole, CafeSharedState, CafeTemplateConfig } from './cafeTypes';

interface AuthProps {
  cfg: CafeTemplateConfig;
  shared: CafeSharedState;
  onUpdateShared: (next: CafeSharedState) => void;
  onLoginSuccess: (s: CafeSession) => void;
  onNavigate: (p: CafePageId) => void;
}

export const CafeAuthScreen: React.FC<AuthProps> = ({
  cfg,
  shared,
  onUpdateShared,
  onLoginSuccess,
  onNavigate,
}) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('customer@demo.cafe');
  const [password, setPassword] = useState('CustCafe!1');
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
        const res = await authenticateCafeUser(shared, email, password);
        if (!res.ok) setErr(res.error);
        else {
          onLoginSuccess(res.session);
          onNavigate(res.session.role);
        }
      } else if (mode === 'signup') {
        const res = await registerCafeCustomer(shared, name, email, password);
        if (!res.ok) setErr(res.error);
        else {
          onUpdateShared({ ...shared, accounts: [...shared.accounts, res.account] });
          onLoginSuccess(res.session);
          onNavigate('customer');
        }
      } else {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) setErr('Enter a valid email.');
        else setMsg('Demo reset link prepared. No real email is sent.');
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ maxWidth: 920, margin: '0 auto', padding: '12px 0' }}>
      <div className="cf-card cf-auth-split">
        <div
          className="cf-auth-brand"
          style={{ background: `linear-gradient(145deg, ${cfg.theme.heroBg}, ${cfg.theme.primary})` }}
        >
          <div>
            <span className="cf-badge" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff' }}>
              {cfg.shortName} · Demo Cafe Auth
            </span>
            <h2 style={{ fontFamily: cfg.theme.headingFont, margin: '14px 0 8px', color: '#fff' }}>
              Guest, Staff &amp; Cafe Admin Portal
            </h2>
            <p style={{ margin: 0, opacity: 0.9, fontSize: '0.92rem', lineHeight: 1.55, color: '#fff' }}>
              Public sign-up creates Customer accounts only. Use the quick-fill demo buttons to test Staff order queues and Admin menu pricing.
            </p>
          </div>
          <div style={{ display: 'grid', gap: 8, marginTop: 18 }}>
            {DEMO_CAFE_ACCOUNTS.map((d) => (
              <button
                key={d.role}
                type="button"
                className="cf-btn"
                style={{ background: 'rgba(255,255,255,0.14)', color: '#fff', borderColor: 'rgba(255,255,255,0.28)', justifyContent: 'flex-start' }}
                onClick={() => {
                  setMode('login');
                  setEmail(d.email);
                  setPassword(d.password);
                  setErr('');
                  setMsg(`Loaded ${d.label} demo credentials.`);
                }}
              >
                <ShieldCheck size={15} /> {d.label} ({d.email})
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: 24 }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
            {(['login', 'signup', 'forgot'] as const).map((m) => (
              <button
                key={m}
                type="button"
                className={`cf-btn ${mode === m ? 'cf-btn-primary' : 'cf-btn-outline'}`}
                onClick={() => { setMode(m); setErr(''); setMsg(''); }}
              >
                {m === 'login' ? 'Sign In' : m === 'signup' ? 'Sign Up' : 'Forgot Password'}
              </button>
            ))}
          </div>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
            {mode === 'signup' && (
              <div>
                <label className="cf-label" htmlFor="cf-auth-name">Full Name</label>
                <input id="cf-auth-name" className="cf-input" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
            )}
            <div>
              <label className="cf-label" htmlFor="cf-auth-email">Email</label>
              <input id="cf-auth-email" type="email" className="cf-input" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            {mode !== 'forgot' && (
              <div>
                <label className="cf-label" htmlFor="cf-auth-pwd">Password</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input id="cf-auth-pwd" type={showPwd ? 'text' : 'password'} className="cf-input" value={password} onChange={(e) => setPassword(e.target.value)} required />
                  <button type="button" className="cf-btn cf-btn-outline" onClick={() => setShowPwd((v) => !v)} aria-label="Toggle password">
                    {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            )}
            {err && <div className="cf-alert cf-alert-err">{err}</div>}
            {msg && <div className="cf-alert cf-alert-ok">{msg}</div>}
            <button type="submit" disabled={busy} className="cf-btn cf-btn-primary">
              <Lock size={16} /> {busy ? 'Checking...' : mode === 'login' ? 'Sign In' : mode === 'signup' ? 'Create Guest Account' : 'Reset Demo'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

interface PanelProps {
  cfg: CafeTemplateConfig;
  rolePage: CafeRole;
  session: CafeSession;
  shared: CafeSharedState;
  favIds: string[];
  onUpdateShared: (next: CafeSharedState) => void;
  onLogout: () => void;
  onNavigate: (p: CafePageId, itemId?: string) => void;
}

export const CafeRolePanels: React.FC<PanelProps> = ({
  cfg,
  rolePage,
  session,
  shared,
  favIds,
  onUpdateShared,
  onLogout,
  onNavigate,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [tab, setTab] = useState('primary');
  const [statusMsg, setStatusMsg] = useState('');
  const [newOfferCode, setNewOfferCode] = useState('');
  const [newOfferVal, setNewOfferVal] = useState('15');

  const switchRole = (r: CafeRole) => {
    setDrawerOpen(false);
    setTab('primary');
    setStatusMsg('');
    onNavigate(r);
  };

  const advanceOrder = (orderId: string, status: CafeOrder['status']) => {
    try {
      assertCafeRole(session, ['staff', 'admin'], 'update order status');
      onUpdateShared({
        ...shared,
        orders: shared.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
      });
      setStatusMsg(`Order ${orderId} updated to ${status}.`);
    } catch (e: unknown) {
      setStatusMsg((e as Error).message);
    }
  };

  const toggleSoldOut = (itemId: string) => {
    try {
      assertCafeRole(session, ['staff', 'admin'], 'toggle sold-out status');
      onUpdateShared({
        ...shared,
        menu: shared.menu.map((m) => (m.id === itemId ? { ...m, soldOut: !m.soldOut } : m)),
      });
      setStatusMsg(`Toggled availability for ${itemId}.`);
    } catch (e: unknown) {
      setStatusMsg((e as Error).message);
    }
  };

  const updateItemPrice = (item: CafeMenuItem, delta: number) => {
    try {
      assertCafeRole(session, ['admin'], 'update menu price');
      onUpdateShared({
        ...shared,
        menu: shared.menu.map((m) => (m.id === item.id ? { ...m, basePrice: Math.max(40, m.basePrice + delta) } : m)),
      });
      setStatusMsg(`Updated ${item.name} price.`);
    } catch (e: unknown) {
      setStatusMsg((e as Error).message);
    }
  };

  const addOffer = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      assertCafeRole(session, ['admin'], 'create promo code');
      const code = newOfferCode.trim().toUpperCase();
      const val = Math.max(5, Math.min(50, Number(newOfferVal) || 10));
      if (code.length < 3) return;
      onUpdateShared({
        ...shared,
        offers: [...shared.offers, { code, title: `${val}% Off Storewide`, discountType: 'percent', value: val, minSubtotal: 100, active: true }],
      });
      setNewOfferCode('');
      setStatusMsg(`Promo ${code} added.`);
    } catch (err: unknown) {
      setStatusMsg((err as Error).message);
    }
  };

  const myOrders = session.role === 'admin' ? shared.orders : shared.orders.filter((o) => o.customerEmail === session.email);
  const myBookings = session.role === 'admin' ? shared.seatBookings : shared.seatBookings.filter((b) => b.customerEmail === session.email);
  const currentAcc = shared.accounts.find((a) => a.email === session.email);
  const totalRevenue = shared.orders.reduce((acc, o) => acc + o.total, 0);

  const navItems =
    rolePage === 'customer'
      ? [
          { id: 'primary', label: 'My Orders', icon: <Coffee size={16} /> },
          { id: 'bookings', label: 'Bookings', icon: <Utensils size={16} /> },
          { id: 'favs', label: `Favourites (${favIds.length})`, icon: <Heart size={16} /> },
          { id: 'rewards', label: 'Rewards & Stamps', icon: <Award size={16} /> },
        ]
      : rolePage === 'staff'
      ? [
          { id: 'primary', label: 'Live Order Queue', icon: <Coffee size={16} /> },
          { id: 'stock', label: 'Sold-Out Switch', icon: <ToggleLeft size={16} /> },
        ]
      : [
          { id: 'primary', label: 'Menu & Prices', icon: <Utensils size={16} /> },
          { id: 'offers', label: 'Offers & Coupons', icon: <Tag size={16} /> },
          { id: 'staff-list', label: 'Staff & Accounts', icon: <Users size={16} /> },
          { id: 'reports', label: 'Sales Reports', icon: <BarChart3 size={16} /> },
        ];

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div className="cf-card" style={{ padding: 16, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button type="button" className="cf-btn cf-btn-outline cf-panel-menu-btn" onClick={() => setDrawerOpen((v) => !v)}>
            <Menu size={16} /> Menu
          </button>
          <div>
            <div style={{ fontSize: '0.78rem', color: cfg.theme.muted, textTransform: 'uppercase' }}>{rolePage} PANEL · DEMO</div>
            <div style={{ fontWeight: 700 }}>{session.name}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(['customer', 'staff', 'admin'] as const).map((r) => (
            <button key={r} type="button" className={`cf-btn ${rolePage === r ? 'cf-btn-primary' : 'cf-btn-outline'}`} onClick={() => switchRole(r)}>
              {r[0].toUpperCase() + r.slice(1)}
            </button>
          ))}
          <button type="button" className="cf-btn cf-btn-outline" onClick={onLogout}><LogOut size={16} /> Sign Out</button>
        </div>
      </div>

      {statusMsg && <div className="cf-alert cf-alert-ok">{statusMsg}</div>}

      <div className="cf-panel-shell">
        <aside className={`cf-card cf-panel-sidebar ${drawerOpen ? 'open' : ''}`} style={{ padding: 12, display: 'grid', gap: 8 }}>
          {navItems.map((it) => (
            <button
              key={it.id}
              type="button"
              className={`cf-btn ${tab === it.id ? 'cf-btn-primary' : 'cf-btn-outline'}`}
              style={{ justifyContent: 'flex-start', width: '100%' }}
              onClick={() => { setTab(it.id); setDrawerOpen(false); }}
            >
              {it.icon} {it.label}
            </button>
          ))}
        </aside>

        <div className="cf-card" style={{ padding: 18 }}>
          {rolePage === 'customer' && tab === 'primary' && (
            <div>
              <h3 style={{ marginTop: 0 }}>Your Cafe Orders</h3>
              <table className="cf-table">
                <thead><tr><th>Order ID</th><th>Mode</th><th>Total</th><th>Status</th></tr></thead>
                <tbody>
                  {myOrders.map((o) => (
                    <tr key={o.id}>
                      <td data-label="Order ID">{o.id}</td>
                      <td data-label="Mode">{o.mode}{o.pickupTime ? ` (${o.pickupTime})` : ''}</td>
                      <td data-label="Total">₹{o.total}</td>
                      <td data-label="Status"><span className="cf-badge">{o.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {rolePage === 'customer' && tab === 'bookings' && (
            <div>
              <h3 style={{ marginTop: 0 }}>Your Seat &amp; Event Bookings</h3>
              {myBookings.length === 0 ? 'No bookings yet.' : (
                <table className="cf-table">
                  <thead><tr><th>ID</th><th>Seat / Zone</th><th>Date</th><th>Slot</th><th>Status</th></tr></thead>
                  <tbody>
                    {myBookings.map((b) => (
                      <tr key={b.id}>
                        <td data-label="ID">{b.id}</td>
                        <td data-label="Seat / Zone">{b.seatLabel}</td>
                        <td data-label="Date">{b.date}</td>
                        <td data-label="Slot">{b.slot}</td>
                        <td data-label="Status"><span className="cf-badge">{b.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {rolePage === 'customer' && tab === 'favs' && (
            <div style={{ display: 'grid', gap: 10 }}>
              <h3 style={{ marginTop: 0 }}>Saved Favourites</h3>
              {favIds.length === 0 ? 'No favourites saved yet.' : shared.menu.filter((m) => favIds.includes(m.id)).map((m) => (
                <div key={m.id} className="cf-card" style={{ padding: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong>{m.name} (₹{m.basePrice})</strong>
                  <button type="button" className="cf-btn cf-btn-outline" onClick={() => onNavigate('item', m.id)}>Open Item</button>
                </div>
              ))}
            </div>
          )}

          {rolePage === 'customer' && tab === 'rewards' && (
            <div style={{ display: 'grid', gap: 10 }}>
              <h3 style={{ marginTop: 0 }}>Loyalty Stamps &amp; Rewards</h3>
              <div className="cf-card" style={{ padding: 16, background: cfg.theme.surfaceAlt }}>
                <strong>{currentAcc?.stamps ?? 0} / 8 Stamps Collected</strong>
                <p style={{ margin: '6px 0 0', color: cfg.theme.muted }}>Complete 8 cafe orders to unlock 1 complimentary handcrafted drink (Demo).</p>
              </div>
            </div>
          )}

          {rolePage === 'staff' && tab === 'primary' && (
            <div>
              <h3 style={{ marginTop: 0 }}>Live Barista &amp; Kitchen Order Queue</h3>
              <table className="cf-table">
                <thead><tr><th>Order</th><th>Guest</th><th>Items</th><th>Status</th><th>Advance</th></tr></thead>
                <tbody>
                  {shared.orders.map((o) => (
                    <tr key={o.id}>
                      <td data-label="Order">{o.id}</td>
                      <td data-label="Guest">{o.customerName}</td>
                      <td data-label="Items">{o.items.map((i) => `${i.qty}x ${i.name}`).join(', ')}</td>
                      <td data-label="Status"><span className="cf-badge">{o.status}</span></td>
                      <td data-label="Advance" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        {(['Preparing', 'Ready', 'Completed'] as const).map((st) => (
                          <button key={st} type="button" className="cf-btn cf-btn-outline" style={{ minHeight: 36, padding: '4px 10px' }} onClick={() => advanceOrder(o.id, st)}>
                            {st}
                          </button>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {rolePage === 'staff' && tab === 'stock' && (
            <div>
              <h3 style={{ marginTop: 0 }}>Menu Sold-Out Switch (Syncs Instantly)</h3>
              <table className="cf-table">
                <thead><tr><th>Item</th><th>Category</th><th>Status</th><th>Toggle</th></tr></thead>
                <tbody>
                  {shared.menu.map((m) => (
                    <tr key={m.id}>
                      <td data-label="Item">{m.name}</td>
                      <td data-label="Category">{m.category}</td>
                      <td data-label="Status"><span className="cf-badge">{m.soldOut ? 'Sold Out' : 'In Stock'}</span></td>
                      <td data-label="Toggle">
                        <button type="button" className={`cf-btn ${m.soldOut ? 'cf-btn-primary' : 'cf-btn-outline'}`} onClick={() => toggleSoldOut(m.id)}>
                          {m.soldOut ? <ToggleRight size={16} /> : <ToggleLeft size={16} />} {m.soldOut ? 'Restock' : 'Mark Sold Out'}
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
              <h3 style={{ marginTop: 0 }}>Menu &amp; Price Controls</h3>
              <table className="cf-table">
                <thead><tr><th>Item</th><th>Price</th><th>Stock</th><th>Adjust Price</th></tr></thead>
                <tbody>
                  {shared.menu.map((m) => (
                    <tr key={m.id}>
                      <td data-label="Item">{m.name}</td>
                      <td data-label="Price">₹{m.basePrice}</td>
                      <td data-label="Stock">{m.soldOut ? 'Sold Out' : 'Available'}</td>
                      <td data-label="Adjust Price" style={{ display: 'flex', gap: 6 }}>
                        <button type="button" className="cf-btn cf-btn-outline" onClick={() => updateItemPrice(m, -20)}>-₹20</button>
                        <button type="button" className="cf-btn cf-btn-primary" onClick={() => updateItemPrice(m, 20)}>+₹20</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {rolePage === 'admin' && tab === 'offers' && (
            <div style={{ display: 'grid', gap: 14 }}>
              <h3 style={{ margin: 0 }}>Offers &amp; Promo Codes</h3>
              <form onSubmit={addOffer} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <input className="cf-input" style={{ maxWidth: 180 }} value={newOfferCode} onChange={(e) => setNewOfferCode(e.target.value)} placeholder="Code e.g. LATTE20" required />
                <input type="number" className="cf-input" style={{ maxWidth: 120 }} value={newOfferVal} onChange={(e) => setNewOfferVal(e.target.value)} placeholder="% Off" required />
                <button type="submit" className="cf-btn cf-btn-primary">Add Coupon</button>
              </form>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {shared.offers.map((of) => <span key={of.code} className="cf-badge">{of.code} — {of.title}</span>)}
              </div>
            </div>
          )}

          {rolePage === 'admin' && tab === 'staff-list' && (
            <div>
              <h3 style={{ marginTop: 0 }}>Staff &amp; Guest Accounts</h3>
              <table className="cf-table">
                <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th></tr></thead>
                <tbody>
                  {shared.accounts.map((a) => (
                    <tr key={a.id}>
                      <td data-label="Name">{a.name}</td>
                      <td data-label="Email">{a.email}</td>
                      <td data-label="Role">{a.role}</td>
                      <td data-label="Status">{a.active ? 'Active' : 'Disabled'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {rolePage === 'admin' && tab === 'reports' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12 }}>
              <div className="cf-card" style={{ padding: 14 }}><div>Orders</div><strong>{shared.orders.length}</strong></div>
              <div className="cf-card" style={{ padding: 14 }}><div>Sample Revenue</div><strong>₹{totalRevenue.toLocaleString('en-IN')}</strong></div>
              <div className="cf-card" style={{ padding: 14 }}><div>Seat Bookings</div><strong>{shared.seatBookings.length}</strong></div>
              <div className="cf-card" style={{ padding: 14 }}><div>Sold-Out Items</div><strong>{shared.menu.filter((m) => m.soldOut).length}</strong></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
