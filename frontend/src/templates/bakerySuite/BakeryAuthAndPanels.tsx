import React, { useState } from 'react';
import {
  BarChart3, Calendar, Clock, Eye, EyeOff, FileText, Lock, LogOut, Menu,
  Package, ShieldCheck, Tag, ToggleLeft, ToggleRight, Users,
} from 'lucide-react';
import {
  BakerySession, assertBakeryRole, authenticateBakeryUser, registerBakeryCustomer,
} from './bakeryAuthService';
import { DEMO_BAKERY_ACCOUNTS } from './bakeryStore';
import { BakeryOrder, BakeryPageId, BakeryProduct, BakeryRole, BakerySharedState, BakeryTemplateConfig } from './bakeryTypes';

interface AuthProps {
  cfg: BakeryTemplateConfig;
  shared: BakerySharedState;
  onUpdateShared: (next: BakerySharedState) => void;
  onLoginSuccess: (s: BakerySession) => void;
  onNavigate: (p: BakeryPageId) => void;
}

export const BakeryAuthScreen: React.FC<AuthProps> = ({
  cfg,
  shared,
  onUpdateShared,
  onLoginSuccess,
  onNavigate,
}) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('customer@demo.bakery');
  const [password, setPassword] = useState('CustBakery!1');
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
        const res = await authenticateBakeryUser(shared, email, password);
        if (!res.ok) setErr(res.error);
        else {
          onLoginSuccess(res.session);
          onNavigate(res.session.role);
        }
      } else if (mode === 'signup') {
        const res = await registerBakeryCustomer(shared, name, email, password);
        if (!res.ok) setErr(res.error);
        else {
          onUpdateShared({ ...shared, accounts: [...shared.accounts, res.account] });
          onLoginSuccess(res.session);
          onNavigate('customer');
        }
      } else {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) setErr('Enter valid email.');
        else setMsg('Demo reset link prepared. No real email is sent.');
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ maxWidth: 920, margin: '0 auto', padding: '12px 0' }}>
      <div className="bk-card bk-auth-split">
        <div className="bk-auth-brand" style={{ background: `linear-gradient(145deg, ${cfg.theme.heroBg}, ${cfg.theme.primary})` }}>
          <div>
            <span className="bk-badge" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff' }}>
              {cfg.shortName} · Demo Bakery Auth
            </span>
            <h2 style={{ fontFamily: cfg.theme.headingFont, margin: '14px 0 8px', color: '#fff' }}>
              Customer, Baker Staff &amp; Admin Portal
            </h2>
            <p style={{ margin: 0, opacity: 0.9, fontSize: '0.92rem', lineHeight: 1.55, color: '#fff' }}>
              Public sign-up creates Customer accounts only. Use quick-fill demo buttons to inspect the Baking Queue and Admin controls.
            </p>
          </div>
          <div style={{ display: 'grid', gap: 8, marginTop: 18 }}>
            {DEMO_BAKERY_ACCOUNTS.map((d) => (
              <button
                key={d.role}
                type="button"
                className="bk-btn"
                style={{ background: 'rgba(255,255,255,0.14)', color: '#fff', borderColor: 'rgba(255,255,255,0.28)', justifyContent: 'flex-start' }}
                onClick={() => {
                  setMode('login');
                  setEmail(d.email);
                  setPassword(d.password);
                  setErr('');
                  setMsg(`Loaded ${d.label} credentials.`);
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
              <button key={m} type="button" className={`bk-btn ${mode === m ? 'bk-btn-primary' : 'bk-btn-outline'}`} onClick={() => { setMode(m); setErr(''); setMsg(''); }}>
                {m === 'login' ? 'Sign In' : m === 'signup' ? 'Sign Up' : 'Forgot Password'}
              </button>
            ))}
          </div>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
            {mode === 'signup' && (
              <div><label className="bk-label" htmlFor="bk-a-name">Full Name</label><input id="bk-a-name" className="bk-input" value={name} onChange={(e) => setName(e.target.value)} required /></div>
            )}
            <div><label className="bk-label" htmlFor="bk-a-email">Email</label><input id="bk-a-email" type="email" className="bk-input" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
            {mode !== 'forgot' && (
              <div>
                <label className="bk-label" htmlFor="bk-a-pwd">Password</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input id="bk-a-pwd" type={showPwd ? 'text' : 'password'} className="bk-input" value={password} onChange={(e) => setPassword(e.target.value)} required />
                  <button type="button" className="bk-btn bk-btn-outline" onClick={() => setShowPwd((v) => !v)} aria-label="Toggle password">
                    {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            )}
            {err && <div className="bk-alert bk-alert-err">{err}</div>}
            {msg && <div className="bk-alert bk-alert-ok">{msg}</div>}
            <button type="submit" disabled={busy} className="bk-btn bk-btn-primary"><Lock size={16} /> {busy ? 'Verifying...' : mode === 'login' ? 'Sign In' : mode === 'signup' ? 'Create Account' : 'Reset Demo'}</button>
          </form>
        </div>
      </div>
    </div>
  );
};

interface PanelProps {
  cfg: BakeryTemplateConfig;
  rolePage: BakeryRole;
  session: BakerySession;
  shared: BakerySharedState;
  onUpdateShared: (next: BakerySharedState) => void;
  onLogout: () => void;
  onNavigate: (p: BakeryPageId, extra?: string) => void;
}

export const BakeryRolePanels: React.FC<PanelProps> = ({
  cfg,
  rolePage,
  session,
  shared,
  onUpdateShared,
  onLogout,
  onNavigate,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [tab, setTab] = useState('primary');
  const [statusMsg, setStatusMsg] = useState('');
  const [newDateNote, setNewDateNote] = useState('');
  const [newSlot, setNewSlot] = useState('');
  const [newCode, setNewCode] = useState('');
  const [newDisc, setNewDisc] = useState('15');

  const switchRole = (r: BakeryRole) => {
    setDrawerOpen(false);
    setTab('primary');
    setStatusMsg('');
    onNavigate(r);
  };

  const updateOrderStatus = (id: string, status: BakeryOrder['status']) => {
    try {
      assertBakeryRole(session, ['staff', 'admin'], 'update baking queue status');
      onUpdateShared({ ...shared, orders: shared.orders.map((o) => (o.id === id ? { ...o, status } : o)) });
      setStatusMsg(`Order ${id} moved to ${status}.`);
    } catch (e: unknown) { setStatusMsg((e as Error).message); }
  };

  const toggleStock = (id: string) => {
    try {
      assertBakeryRole(session, ['staff', 'admin'], 'toggle stock');
      onUpdateShared({ ...shared, products: shared.products.map((p) => (p.id === id ? { ...p, inStock: !p.inStock } : p)) });
      setStatusMsg(`Updated stock status for ${id}.`);
    } catch (e: unknown) { setStatusMsg((e as Error).message); }
  };

  const adjustPrice = (p: BakeryProduct, delta: number) => {
    try {
      assertBakeryRole(session, ['admin'], 'adjust product price');
      onUpdateShared({ ...shared, products: shared.products.map((x) => (x.id === p.id ? { ...x, basePrice: Math.max(80, x.basePrice + delta) } : x)) });
      setStatusMsg(`Updated ${p.name} price.`);
    } catch (e: unknown) { setStatusMsg((e as Error).message); }
  };

  const addDeliverySlot = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      assertBakeryRole(session, ['admin'], 'add delivery slot');
      if (newSlot.trim().length < 4) return;
      onUpdateShared({ ...shared, deliverySlots: [...shared.deliverySlots, newSlot.trim()] });
      setNewSlot('');
      setStatusMsg('Added delivery slot.');
    } catch (e: unknown) { setStatusMsg((e as Error).message); }
  };

  const addCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      assertBakeryRole(session, ['admin'], 'add coupon');
      const code = newCode.trim().toUpperCase();
      const val = Math.max(5, Math.min(50, Number(newDisc) || 10));
      if (code.length < 3) return;
      onUpdateShared({ ...shared, offers: [...shared.offers, { code, title: `${val}% Off`, discountType: 'percent', value: val, minSubtotal: 200, active: true }] });
      setNewCode('');
      setStatusMsg(`Created coupon ${code}.`);
    } catch (e: unknown) { setStatusMsg((e as Error).message); }
  };

  const convertBulkQuote = (qid: string) => {
    try {
      assertBakeryRole(session, ['admin', 'staff'], 'convert bulk quotation');
      const q = shared.bulkQuotes.find((b) => b.id === qid);
      if (!q || q.status === 'Converted to Order') return;
      const newOrdId = `BKO-${Date.now().toString().slice(-4)}`;
      onUpdateShared({
        ...shared,
        bulkQuotes: shared.bulkQuotes.map((b) => (b.id === qid ? { ...b, status: 'Converted to Order', receivedAmount: b.quotedTotal } : b)),
        orders: [
          {
            id: newOrdId,
            customerEmail: q.customerEmail,
            customerName: q.customerName,
            mode: 'Delivery',
            scheduledDate: '2027-02-20',
            scheduledSlot: shared.deliverySlots[0] ?? '11:00 AM – 01:00 PM',
            items: [{ name: `${q.packageName} (${q.quantity} boxes)`, weight: 'Box', eggless: true, qty: 1, lineTotal: q.quotedTotal }],
            subtotal: q.quotedTotal,
            discount: 0,
            total: q.quotedTotal,
            status: 'Queued',
            createdAt: new Date().toISOString().slice(0, 10),
          },
          ...shared.orders,
        ],
      });
      setStatusMsg(`Converted ${qid} into Order ${newOrdId}.`);
    } catch (e: unknown) { setStatusMsg((e as Error).message); }
  };

  const myOrders = session.role === 'admin' ? shared.orders : shared.orders.filter((o) => o.customerEmail === session.email);
  const myReqs = session.role === 'admin' ? shared.customRequests : shared.customRequests.filter((r) => r.customerEmail === session.email);
  const curAcc = shared.accounts.find((a) => a.email === session.email);
  const revenue = shared.orders.reduce((acc, o) => acc + o.total, 0);

  const navItems =
    rolePage === 'customer'
      ? [
          { id: 'primary', label: 'My Orders', icon: <Package size={16} /> },
          { id: 'custom', label: 'Custom Requests', icon: <FileText size={16} /> },
          { id: 'dates', label: 'Saved Dates', icon: <Calendar size={16} /> },
        ]
      : rolePage === 'staff'
      ? [
          { id: 'primary', label: 'Baking Queue', icon: <Clock size={16} /> },
          { id: 'stock', label: 'Stock Switch', icon: <ToggleLeft size={16} /> },
        ]
      : [
          { id: 'primary', label: 'Products & Prices', icon: <Package size={16} /> },
          { id: 'offers', label: 'Offers & Coupons', icon: <Tag size={16} /> },
          { id: 'slots', label: 'Delivery Slots', icon: <Clock size={16} /> },
          { id: 'quotes', label: 'Bulk Quotations', icon: <FileText size={16} /> },
          { id: 'staff-list', label: 'Staff & Accounts', icon: <Users size={16} /> },
          { id: 'reports', label: 'Sales Reports', icon: <BarChart3 size={16} /> },
        ];

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div className="bk-card" style={{ padding: 16, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button type="button" className="bk-btn bk-btn-outline bk-panel-menu-btn" onClick={() => setDrawerOpen((v) => !v)}><Menu size={16} /> Menu</button>
          <div>
            <div style={{ fontSize: '0.78rem', color: cfg.theme.muted, textTransform: 'uppercase' }}>{rolePage} PANEL · DEMO</div>
            <div style={{ fontWeight: 700 }}>{session.name}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(['customer', 'staff', 'admin'] as const).map((r) => (
            <button key={r} type="button" className={`bk-btn ${rolePage === r ? 'bk-btn-primary' : 'bk-btn-outline'}`} onClick={() => switchRole(r)}>{r[0].toUpperCase() + r.slice(1)}</button>
          ))}
          <button type="button" className="bk-btn bk-btn-outline" onClick={onLogout}><LogOut size={16} /> Sign Out</button>
        </div>
      </div>

      {statusMsg && <div className="bk-alert bk-alert-ok">{statusMsg}</div>}

      <div className="bk-panel-shell">
        <aside className={`bk-card bk-panel-sidebar ${drawerOpen ? 'open' : ''}`} style={{ padding: 12, display: 'grid', gap: 8 }}>
          {navItems.map((it) => (
            <button key={it.id} type="button" className={`bk-btn ${tab === it.id ? 'bk-btn-primary' : 'bk-btn-outline'}`} style={{ justifyContent: 'flex-start', width: '100%' }} onClick={() => { setTab(it.id); setDrawerOpen(false); }}>
              {it.icon} {it.label}
            </button>
          ))}
        </aside>

        <div className="bk-card" style={{ padding: 18 }}>
          {rolePage === 'customer' && tab === 'primary' && (
            <div>
              <h3 style={{ marginTop: 0 }}>Your Bakery Orders</h3>
              <table className="bk-table">
                <thead><tr><th>Order ID</th><th>Schedule</th><th>Total</th><th>Status</th><th>Track</th></tr></thead>
                <tbody>
                  {myOrders.map((o) => (
                    <tr key={o.id}>
                      <td data-label="Order ID">{o.id}</td>
                      <td data-label="Schedule">{o.mode} · {o.scheduledDate}</td>
                      <td data-label="Total">₹{o.total}</td>
                      <td data-label="Status"><span className="bk-badge">{o.status}</span></td>
                      <td data-label="Track"><button type="button" className="bk-btn bk-btn-outline" onClick={() => onNavigate('tracking', o.id)}>Track</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {rolePage === 'customer' && tab === 'custom' && (
            <div>
              <h3 style={{ marginTop: 0 }}>Custom Cake &amp; Event Requests</h3>
              <table className="bk-table">
                <thead><tr><th>ID</th><th>Details</th><th>Date</th><th>Estimate</th><th>Status</th></tr></thead>
                <tbody>
                  {myReqs.map((r) => (
                    <tr key={r.id}>
                      <td data-label="ID">{r.id}</td>
                      <td data-label="Details">{r.summary}</td>
                      <td data-label="Date">{r.pickupDate}</td>
                      <td data-label="Estimate">₹{r.estimatedPrice}</td>
                      <td data-label="Status"><span className="bk-badge">{r.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {rolePage === 'customer' && tab === 'dates' && (
            <div style={{ display: 'grid', gap: 12 }}>
              <h3 style={{ margin: 0 }}>Saved Celebration Dates</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newDateNote.trim().length < 4) return;
                  onUpdateShared({
                    ...shared,
                    accounts: shared.accounts.map((a) => (a.email === session.email ? { ...a, savedDates: [...a.savedDates, newDateNote.trim()] } : a)),
                  });
                  setNewDateNote('');
                }}
                style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}
              >
                <input className="bk-input" style={{ maxWidth: 280 }} value={newDateNote} onChange={(e) => setNewDateNote(e.target.value)} placeholder="e.g. 2027-06-12 (Dad's 60th)" required />
                <button type="submit" className="bk-btn bk-btn-primary">Save Date</button>
              </form>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {(curAcc?.savedDates ?? []).map((d, i) => <span key={i} className="bk-badge">{d}</span>)}
              </div>
            </div>
          )}

          {rolePage === 'staff' && tab === 'primary' && (
            <div>
              <h3 style={{ marginTop: 0 }}>Live Baking &amp; Dispatch Queue</h3>
              <table className="bk-table">
                <thead><tr><th>Order</th><th>Customer</th><th>Schedule</th><th>Status</th><th>Update</th></tr></thead>
                <tbody>
                  {shared.orders.map((o) => (
                    <tr key={o.id}>
                      <td data-label="Order">{o.id}</td>
                      <td data-label="Customer">{o.customerName}</td>
                      <td data-label="Schedule">{o.mode} · {o.scheduledDate}</td>
                      <td data-label="Status"><span className="bk-badge">{o.status}</span></td>
                      <td data-label="Update" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        {(['Baking', 'Decorating', 'Ready', 'Delivered'] as const).map((st) => (
                          <button key={st} type="button" className="bk-btn bk-btn-outline" style={{ minHeight: 36, padding: '4px 10px' }} onClick={() => updateOrderStatus(o.id, st)}>{st}</button>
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
              <h3 style={{ marginTop: 0 }}>Bakery Stock Switch (Syncs Instantly)</h3>
              <table className="bk-table">
                <thead><tr><th>Product</th><th>Category</th><th>Status</th><th>Toggle</th></tr></thead>
                <tbody>
                  {shared.products.map((p) => (
                    <tr key={p.id}>
                      <td data-label="Product">{p.name}</td>
                      <td data-label="Category">{p.category}</td>
                      <td data-label="Status"><span className="bk-badge">{p.inStock ? 'In Stock' : 'Sold Out'}</span></td>
                      <td data-label="Toggle">
                        <button type="button" className={`bk-btn ${p.inStock ? 'bk-btn-outline' : 'bk-btn-primary'}`} onClick={() => toggleStock(p.id)}>
                          {p.inStock ? <ToggleRight size={16} /> : <ToggleLeft size={16} />} {p.inStock ? 'Mark Sold Out' : 'Restock'}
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
              <h3 style={{ marginTop: 0 }}>Products &amp; Pricing</h3>
              <table className="bk-table">
                <thead><tr><th>Product</th><th>Price</th><th>Stock</th><th>Adjust</th></tr></thead>
                <tbody>
                  {shared.products.map((p) => (
                    <tr key={p.id}>
                      <td data-label="Product">{p.name}</td>
                      <td data-label="Price">₹{p.basePrice}</td>
                      <td data-label="Stock">{p.inStock ? 'In Stock' : 'Sold Out'}</td>
                      <td data-label="Adjust" style={{ display: 'flex', gap: 6 }}>
                        <button type="button" className="bk-btn bk-btn-outline" onClick={() => adjustPrice(p, -50)}>-₹50</button>
                        <button type="button" className="bk-btn bk-btn-primary" onClick={() => adjustPrice(p, 50)}>+₹50</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {rolePage === 'admin' && tab === 'offers' && (
            <div style={{ display: 'grid', gap: 12 }}>
              <h3 style={{ margin: 0 }}>Offers &amp; Promo Codes</h3>
              <form onSubmit={addCoupon} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <input className="bk-input" style={{ maxWidth: 180 }} value={newCode} onChange={(e) => setNewCode(e.target.value)} placeholder="Code e.g. BDAY20" required />
                <input type="number" className="bk-input" style={{ maxWidth: 120 }} value={newDisc} onChange={(e) => setNewDisc(e.target.value)} required />
                <button type="submit" className="bk-btn bk-btn-primary">Add Coupon</button>
              </form>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {shared.offers.map((o) => <span key={o.code} className="bk-badge">{o.code} — {o.title}</span>)}
              </div>
            </div>
          )}

          {rolePage === 'admin' && tab === 'slots' && (
            <div style={{ display: 'grid', gap: 12 }}>
              <h3 style={{ margin: 0 }}>Delivery &amp; Pickup Slots</h3>
              <form onSubmit={addDeliverySlot} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <input className="bk-input" style={{ maxWidth: 260 }} value={newSlot} onChange={(e) => setNewSlot(e.target.value)} placeholder="e.g. 08:00 PM – 10:00 PM" required />
                <button type="submit" className="bk-btn bk-btn-primary">Add Slot</button>
              </form>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {shared.deliverySlots.map((s, i) => <span key={i} className="bk-badge">{s}</span>)}
              </div>
            </div>
          )}

          {rolePage === 'admin' && tab === 'quotes' && (
            <div>
              <h3 style={{ marginTop: 0 }}>Bulk Quotations (₹0 Received Until Converted)</h3>
              <table className="bk-table">
                <thead><tr><th>ID</th><th>Package</th><th>Qty</th><th>Quoted</th><th>Received</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  {shared.bulkQuotes.map((q) => (
                    <tr key={q.id}>
                      <td data-label="ID">{q.id}</td>
                      <td data-label="Package">{q.packageName}</td>
                      <td data-label="Qty">{q.quantity}</td>
                      <td data-label="Quoted">₹{q.quotedTotal}</td>
                      <td data-label="Received">₹{q.receivedAmount}</td>
                      <td data-label="Status"><span className="bk-badge">{q.status}</span></td>
                      <td data-label="Action">
                        {q.status === 'Quotation (₹0 Received)' ? (
                          <button type="button" className="bk-btn bk-btn-primary" onClick={() => convertBulkQuote(q.id)}>Convert to Order</button>
                        ) : 'Converted'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {rolePage === 'admin' && tab === 'staff-list' && (
            <div>
              <h3 style={{ marginTop: 0 }}>Staff &amp; Customer Accounts</h3>
              <table className="bk-table">
                <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th></tr></thead>
                <tbody>
                  {shared.accounts.map((a) => (
                    <tr key={a.id}><td data-label="Name">{a.name}</td><td data-label="Email">{a.email}</td><td data-label="Role">{a.role}</td><td data-label="Status">{a.active ? 'Active' : 'Disabled'}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {rolePage === 'admin' && tab === 'reports' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12 }}>
              <div className="bk-card" style={{ padding: 14 }}><div>Orders</div><strong>{shared.orders.length}</strong></div>
              <div className="bk-card" style={{ padding: 14 }}><div>Sample Revenue</div><strong>₹{revenue.toLocaleString('en-IN')}</strong></div>
              <div className="bk-card" style={{ padding: 14 }}><div>Open Quotations</div><strong>{shared.bulkQuotes.filter((q) => q.receivedAmount === 0).length}</strong></div>
              <div className="bk-card" style={{ padding: 14 }}><div>Sold-Out Items</div><strong>{shared.products.filter((p) => !p.inStock).length}</strong></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
