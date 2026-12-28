import React, { useState } from 'react';
import { EcomSession, assertMutationRole, authenticateDemoUser, registerCustomerAccount } from './ecomAuthService';
import { DEMO_ACCOUNTS_INFO } from './ecomStore';
import { EcomOrder, EcomPageId, EcomRole, EcomSharedState, EcomTemplateConfig } from './ecomTypes';

interface AuthProps {
  cfg: EcomTemplateConfig;
  state: EcomSharedState;
  onUpdateState: (next: EcomSharedState) => void;
  onLoginSuccess: (session: EcomSession) => void;
  onNavigate: (page: EcomPageId) => void;
}

export const EcomAuthSplitScreen: React.FC<AuthProps> = ({ cfg, state, onUpdateState, onLoginSuccess, onNavigate }) => {
  const [mode, setMode] = useState<'signin' | 'signup' | 'forgot'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setErr(null);
    setInfo(null);

    if (mode === 'forgot') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setErr('Enter a valid email address to send a demo reset link.');
        return;
      }
      setInfo(`Demo Reset Link Sent: If "${email.trim()}" exists, a simulated reset token has been logged.`);
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 140));
    try {
      if (mode === 'signin') {
        const res = await authenticateDemoUser(state, email, password);
        if (!res.ok) {
          setErr(res.error);
        } else {
          onLoginSuccess(res.session);
        }
      } else {
        const res = await registerCustomerAccount(state, name, email, password);
        if (!res.ok) {
          setErr(res.error);
        } else {
          onUpdateState({ ...state, accounts: [...state.accounts, res.account] });
          onLoginSuccess(res.session);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ec-auth-split">
      {/* Split Left: Brand Visual Panel (Desktop) */}
      <div
        className="ec-auth-brand-pane"
        style={{
          background: cfg.theme.heroBg,
          color: cfg.theme.heroText,
          borderRadius: cfg.theme.radius,
          border: `1px solid ${cfg.theme.border}`,
        }}
      >
        <div>
          <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.85 }}>
            {cfg.brandName} · Member & Operations Access
          </span>
          <h1 style={{ fontFamily: cfg.theme.headingFont, fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', margin: '12px 0' }}>
            {cfg.tagline}
          </h1>
          <p style={{ opacity: 0.9, fontSize: 15 }}>
            Unified storefront, customer portal, staff fulfillment desk, and admin analytics—powered by shared local data.
          </p>
        </div>
        <img
          src={cfg.images.hero}
          alt={`${cfg.brandName} visual`}
          loading="lazy"
          style={{ width: '100%', maxHeight: 220, objectFit: 'cover', borderRadius: cfg.theme.radius, marginTop: 18 }}
        />
        <div style={{ marginTop: 16, padding: 12, borderRadius: 10, background: 'rgba(255,255,255,0.1)', fontSize: 13 }}>
          <strong>Demo Security Notice:</strong> Simulated authentication with salted SHA-256 verification. Public sign-up creates <strong>Customer</strong> accounts only.
        </div>
      </div>

      {/* Split Right / Mobile Single Card */}
      <div
        style={{
          background: cfg.theme.surface,
          border: `1px solid ${cfg.theme.border}`,
          borderRadius: cfg.theme.radius,
          padding: 24,
        }}
      >
        <div style={{ display: 'flex', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}>
          {(['signin', 'signup', 'forgot'] as const).map((m) => (
            <button
              key={m}
              type="button"
              className="ec-btn"
              onClick={() => { setMode(m); setErr(null); setInfo(null); }}
              style={{
                background: mode === m ? cfg.theme.primary : cfg.theme.surfaceAlt,
                color: mode === m ? '#FFFFFF' : cfg.theme.text,
                borderRadius: cfg.theme.radius,
                flex: 1,
                minWidth: 90,
              }}
            >
              {m === 'signin' ? 'Sign In' : m === 'signup' ? 'Sign Up' : 'Forgot'}
            </button>
          ))}
        </div>

        <h2 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 6px', fontSize: 22 }}>
          {mode === 'signin' ? 'Welcome Back' : mode === 'signup' ? 'Create Customer Account' : 'Reset Demo Password'}
        </h2>
        <p style={{ margin: '0 0 16px', color: cfg.theme.muted, fontSize: 14 }}>
          {mode === 'signup'
            ? 'Public sign-up creates a Customer role only.'
            : 'Demo Authentication Mode — sample accounts provided below.'}
        </p>

        {err && (
          <div role="alert" style={{ padding: 12, marginBottom: 14, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontSize: 14, fontWeight: 600 }}>
            {err}
          </div>
        )}
        {info && (
          <div role="status" style={{ padding: 12, marginBottom: 14, borderRadius: 8, background: '#DCFCE7', color: '#166534', fontSize: 14, fontWeight: 600 }}>
            {info}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate style={{ display: 'grid', gap: 12 }}>
          {mode === 'signup' && (
            <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>
              Full Name
              <input
                type="text"
                className="ec-input"
                aria-label="Full Name"
                placeholder="e.g. Priya Nair"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }}
              />
            </label>
          )}

          <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>
            Email Address
            <input
              type="email"
              className="ec-input"
              aria-label="Email Address"
              placeholder="name@demo.store"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }}
            />
          </label>

          {mode !== 'forgot' && (
            <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>
              Password
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  type={showPwd ? 'text' : 'password'}
                  className="ec-input"
                  aria-label="Password"
                  placeholder="Min 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }}
                />
                <button
                  type="button"
                  className="ec-btn"
                  aria-label={showPwd ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPwd((v) => !v)}
                  style={{
                    border: `1px solid ${cfg.theme.border}`,
                    background: cfg.theme.surfaceAlt,
                    color: cfg.theme.text,
                    borderRadius: 8,
                    minWidth: 74,
                  }}
                >
                  {showPwd ? 'Hide' : 'Show'}
                </button>
              </div>
            </label>
          )}

          <button
            type="submit"
            disabled={loading}
            className="ec-btn"
            style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: cfg.theme.radius, marginTop: 4 }}
          >
            {loading ? 'Verifying...' : mode === 'signin' ? 'Sign In' : mode === 'signup' ? 'Create Customer Account' : 'Send Reset Link (Demo)'}
          </button>
        </form>

        {/* Demo Quick-Fill Credentials */}
        <div style={{ marginTop: 20, padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt, border: `1px solid ${cfg.theme.border}` }}>
          <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 8 }}>Demo Accounts (Click to Fill):</div>
          <div style={{ display: 'grid', gap: 8 }}>
            {DEMO_ACCOUNTS_INFO.map((d) => (
              <button
                key={d.role}
                type="button"
                className="ec-btn"
                onClick={() => {
                  setMode('signin');
                  setEmail(d.email);
                  setPassword(d.password);
                  setErr(null);
                }}
                style={{
                  justifyContent: 'space-between',
                  background: cfg.theme.surface,
                  color: cfg.theme.text,
                  border: `1px solid ${cfg.theme.border}`,
                  borderRadius: 8,
                  fontSize: 13,
                  padding: '8px 12px',
                }}
              >
                <span><strong>{d.label}</strong> ({d.email})</span>
                <span style={{ color: cfg.theme.primary }}>{d.password}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="ec-btn"
          onClick={() => onNavigate('home')}
          style={{ marginTop: 12, width: '100%', background: 'transparent', color: cfg.theme.muted }}
        >
          ← Back to Storefront
        </button>
      </div>
    </div>
  );
};

/* ---------------- 3 ROLE PANELS (USER, STAFF, ADMIN) ---------------- */

interface PanelProps {
  cfg: EcomTemplateConfig;
  session: EcomSession;
  state: EcomSharedState;
  wishlist: string[];
  onUpdateState: (next: EcomSharedState) => void;
  onSignOut: () => void;
  onNavigate: (page: EcomPageId, trackId?: string) => void;
  onToast: (msg: string) => void;
}

export const EcomRolePanelShell: React.FC<PanelProps & { panelRole: EcomRole }> = ({
  cfg,
  session,
  state,
  wishlist,
  onUpdateState,
  onSignOut,
  onNavigate,
  onToast,
  panelRole,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [userTab, setUserTab] = useState<'orders' | 'profile' | 'addresses' | 'returns' | 'wishlist' | 'notifications'>('orders');
  const [staffTab, setStaffTab] = useState<'orders' | 'stock' | 'returns' | 'queries'>('orders');
  const [adminTab, setAdminTab] = useState<'dashboard' | 'products' | 'categories' | 'orders' | 'customers' | 'coupons' | 'staff' | 'reports' | 'settings'>('dashboard');

  // Local interactive states for forms inside panels
  const [newAddress, setNewAddress] = useState('');
  const [newProdTitle, setNewProdTitle] = useState('');
  const [newProdPrice, setNewProdPrice] = useState('1499');
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponPct, setNewCouponPct] = useState('15');
  const [replyText, setReplyText] = useState<Record<string, string>>({});

  const myAccount = state.accounts.find((a) => a.email.toLowerCase() === session.email.toLowerCase());
  const myOrders = state.orders.filter((o) => o.customerEmail.toLowerCase() === session.email.toLowerCase());
  const myReturns = state.returns.filter((r) => r.customerEmail.toLowerCase() === session.email.toLowerCase());

  const navButtons =
    panelRole === 'customer'
      ? [
          { id: 'orders', label: 'My Orders & Tracking' },
          { id: 'profile', label: 'My Profile' },
          { id: 'addresses', label: 'Saved Addresses' },
          { id: 'returns', label: 'My Returns' },
          { id: 'wishlist', label: `Wishlist (${wishlist.length})` },
          { id: 'notifications', label: 'Notifications' },
        ]
      : panelRole === 'staff'
      ? [
          { id: 'orders', label: 'Assigned Orders' },
          { id: 'stock', label: 'Stock Updates' },
          { id: 'returns', label: 'Return Requests' },
          { id: 'queries', label: 'Customer Queries' },
        ]
      : [
          { id: 'dashboard', label: 'Sales Dashboard' },
          { id: 'products', label: 'Products & Stock' },
          { id: 'categories', label: 'Categories' },
          { id: 'orders', label: 'All Orders' },
          { id: 'customers', label: 'Customers' },
          { id: 'coupons', label: 'Coupons' },
          { id: 'staff', label: 'Staff & Roles' },
          { id: 'reports', label: 'Reports' },
          { id: 'settings', label: 'Settings' },
        ];

  const activeTab = panelRole === 'customer' ? userTab : panelRole === 'staff' ? staffTab : adminTab;
  const setTab = (id: string) => {
    if (panelRole === 'customer') setUserTab(id as any);
    else if (panelRole === 'staff') setStaffTab(id as any);
    else setAdminTab(id as any);
    setDrawerOpen(false);
  };

  const updateOrderStatus = (orderId: string, status: EcomOrder['status']) => {
    assertMutationRole(session, ['staff', 'admin'], 'updateOrderStatus');
    const nextOrders = state.orders.map((o) => (o.id === orderId ? { ...o, status } : o));
    onUpdateState({ ...state, orders: nextOrders });
    onToast(`Order ${orderId} updated to ${status} across all panels.`);
  };

  const adjustStock = (productId: string, delta: number) => {
    assertMutationRole(session, ['staff', 'admin'], 'adjustStock');
    const nextProducts = state.products.map((p) => (p.id === productId ? { ...p, stock: Math.max(0, p.stock + delta) } : p));
    onUpdateState({ ...state, products: nextProducts });
    onToast('Inventory stock updated.');
  };

  const totalRevenue = state.orders.reduce((s, o) => s + o.total, 0);

  const sidebarContent = (
    <div
      style={{
        background: cfg.theme.surface,
        border: `1px solid ${cfg.theme.border}`,
        borderRadius: cfg.theme.radius,
        padding: 14,
        display: 'grid',
        gap: 6,
      }}
    >
      <div style={{ padding: '6px 8px', borderBottom: `1px solid ${cfg.theme.border}`, marginBottom: 4 }}>
        <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', color: cfg.theme.primary }}>
          {panelRole === 'customer' ? 'Customer Panel' : panelRole === 'staff' ? 'Staff Operations' : 'Admin Console'}
        </div>
        <div style={{ fontWeight: 700, fontSize: 14 }}>{session.name}</div>
      </div>
      {navButtons.map((b) => (
        <button
          key={b.id}
          type="button"
          className="ec-btn"
          onClick={() => setTab(b.id)}
          style={{
            justifyContent: 'flex-start',
            background: activeTab === b.id ? cfg.theme.primary : 'transparent',
            color: activeTab === b.id ? '#FFFFFF' : cfg.theme.text,
            borderRadius: 8,
            fontSize: 14,
            padding: '8px 12px',
          }}
        >
          {b.label}
        </button>
      ))}
      <button
        type="button"
        className="ec-btn"
        onClick={onSignOut}
        style={{
          marginTop: 8,
          background: '#FEE2E2',
          color: '#991B1B',
          borderRadius: 8,
          fontSize: 14,
        }}
      >
        Sign Out
      </button>
    </div>
  );

  return (
    <div className="ec-panel-shell">
      {/* Mobile Drawer Bar */}
      <div className="ec-panel-mobile-bar">
        <button
          type="button"
          className="ec-btn"
          onClick={() => setDrawerOpen(true)}
          style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}
        >
          ☰ Panel Menu ({navButtons.find((n) => n.id === activeTab)?.label})
        </button>
        <button
          type="button"
          className="ec-btn"
          onClick={onSignOut}
          style={{ background: '#FEE2E2', color: '#991B1B', borderRadius: 8 }}
        >
          Sign Out
        </button>
      </div>

      {drawerOpen && (
        <div className="ec-sheet-backdrop" onClick={() => setDrawerOpen(false)}>
          <div className="ec-sheet-card" style={{ background: cfg.theme.bg }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <strong>{panelRole.toUpperCase()} MENU</strong>
              <button type="button" className="ec-btn" onClick={() => setDrawerOpen(false)}>Close</button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="ec-panel-sidebar">{sidebarContent}</aside>

      {/* Main Content */}
      <div
        style={{
          background: cfg.theme.surface,
          border: `1px solid ${cfg.theme.border}`,
          borderRadius: cfg.theme.radius,
          padding: 20,
          display: 'grid',
          gap: 16,
        }}
      >
        {/* USER PANEL */}
        {panelRole === 'customer' && userTab === 'orders' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>My Orders ({myOrders.length})</h2>
            {myOrders.length === 0 ? (
              <p style={{ color: cfg.theme.muted }}>No orders placed yet for {session.email}.</p>
            ) : (
              <table className="ec-resp-table">
                <thead>
                  <tr style={{ textAlign: 'left', borderBottom: `1px solid ${cfg.theme.border}` }}>
                    <th style={{ padding: 8 }}>Order ID</th>
                    <th style={{ padding: 8 }}>Date</th>
                    <th style={{ padding: 8 }}>Total</th>
                    <th style={{ padding: 8 }}>Status</th>
                    <th style={{ padding: 8 }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {myOrders.map((o) => (
                    <tr key={o.id} style={{ borderBottom: `1px solid ${cfg.theme.border}` }}>
                      <td data-label="Order ID" style={{ padding: 8, fontWeight: 700 }}>{o.id}</td>
                      <td data-label="Date" style={{ padding: 8 }}>{o.createdAt}</td>
                      <td data-label="Total" style={{ padding: 8 }}>₹{o.total.toLocaleString('en-IN')}</td>
                      <td data-label="Status" style={{ padding: 8 }}>{o.status}</td>
                      <td data-label="Action" style={{ padding: 8 }}>
                        <button type="button" className="ec-btn" onClick={() => onNavigate('tracking', o.id)} style={{ background: cfg.theme.surfaceAlt, color: cfg.theme.text, borderRadius: 8 }}>
                          Track
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}

        {panelRole === 'customer' && userTab === 'profile' && (
          <div>
            <h2 style={{ marginTop: 0, fontFamily: cfg.theme.headingFont }}>Customer Profile</h2>
            <p><strong>Name:</strong> {session.name}</p>
            <p><strong>Email:</strong> {session.email}</p>
            <p><strong>Role:</strong> {session.role}</p>
          </div>
        )}

        {panelRole === 'customer' && userTab === 'addresses' && (
          <div style={{ display: 'grid', gap: 12 }}>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Saved Addresses</h2>
            {(myAccount?.addresses || []).map((addr, idx) => (
              <div key={idx} style={{ padding: 12, borderRadius: 8, background: cfg.theme.surfaceAlt }}>{addr}</div>
            ))}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <input
                type="text"
                className="ec-input"
                placeholder="Add new delivery address..."
                value={newAddress}
                onChange={(e) => setNewAddress(e.target.value)}
                style={{ flex: 1, minWidth: 220, border: `1px solid ${cfg.theme.border}` }}
              />
              <button
                type="button"
                className="ec-btn"
                onClick={() => {
                  if (newAddress.trim().length < 6) return onToast('Enter a valid address.');
                  const nextAcc = state.accounts.map((a) =>
                    a.email.toLowerCase() === session.email.toLowerCase()
                      ? { ...a, addresses: [...(a.addresses || []), newAddress.trim()] }
                      : a,
                  );
                  onUpdateState({ ...state, accounts: nextAcc });
                  setNewAddress('');
                  onToast('Address saved.');
                }}
                style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}
              >
                Save Address
              </button>
            </div>
          </div>
        )}

        {panelRole === 'customer' && userTab === 'returns' && (
          <div>
            <h2 style={{ marginTop: 0, fontFamily: cfg.theme.headingFont }}>My Returns ({myReturns.length})</h2>
            {myReturns.map((r) => (
              <div key={r.id} style={{ padding: 12, marginBottom: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                <strong>{r.id}</strong> · Order {r.orderId} · <span>{r.status}</span>
                <div style={{ fontSize: 13, color: cfg.theme.muted }}>{r.reason}</div>
              </div>
            ))}
            <button type="button" className="ec-btn" onClick={() => onNavigate('returns')} style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>
              Request New Return
            </button>
          </div>
        )}

        {panelRole === 'customer' && userTab === 'wishlist' && (
          <div>
            <h2 style={{ marginTop: 0, fontFamily: cfg.theme.headingFont }}>Saved Wishlist ({wishlist.length})</h2>
            <button type="button" className="ec-btn" onClick={() => onNavigate('wishlist')} style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>
              Open Full Wishlist
            </button>
          </div>
        )}

        {panelRole === 'customer' && userTab === 'notifications' && (
          <div style={{ display: 'grid', gap: 10 }}>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Account Notifications</h2>
            <div style={{ padding: 12, borderRadius: 8, background: cfg.theme.surfaceAlt }}>
              Active orders for {session.email}: {myOrders.length}. Coupon WELCOME15 active on demo checkout.
            </div>
          </div>
        )}

        {/* STAFF PANEL */}
        {panelRole === 'staff' && staffTab === 'orders' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Assigned Orders ({state.orders.length})</h2>
            <table className="ec-resp-table">
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: `1px solid ${cfg.theme.border}` }}>
                  <th style={{ padding: 8 }}>Order</th>
                  <th style={{ padding: 8 }}>Customer</th>
                  <th style={{ padding: 8 }}>Total</th>
                  <th style={{ padding: 8 }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {state.orders.map((o) => (
                  <tr key={o.id} style={{ borderBottom: `1px solid ${cfg.theme.border}` }}>
                    <td data-label="Order" style={{ padding: 8, fontWeight: 700 }}>{o.id}</td>
                    <td data-label="Customer" style={{ padding: 8 }}>{o.customerName}</td>
                    <td data-label="Total" style={{ padding: 8 }}>₹{o.total.toLocaleString('en-IN')}</td>
                    <td data-label="Status" style={{ padding: 8 }}>
                      <select
                        aria-label={`Order status for ${o.id}`}
                        className="ec-select"
                        value={o.status}
                        onChange={(e) => updateOrderStatus(o.id, e.target.value as EcomOrder['status'])}
                        style={{ border: `1px solid ${cfg.theme.border}` }}
                      >
                        <option value="Placed">Placed</option>
                        <option value="Packed">Packed</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {panelRole === 'staff' && staffTab === 'stock' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Warehouse Stock Updates</h2>
            {state.products.map((p) => (
              <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, flexWrap: 'wrap', gap: 8 }}>
                <div><strong>{p.title}</strong> ({p.sku}) · Stock: <strong>{p.stock}</strong></div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="button" className="ec-btn" onClick={() => adjustStock(p.id, -1)} style={{ border: `1px solid ${cfg.theme.border}` }}>-1</button>
                  <button type="button" className="ec-btn" onClick={() => adjustStock(p.id, 5)} style={{ background: cfg.theme.primary, color: '#FFFFFF' }}>+5 Restock</button>
                </div>
              </div>
            ))}
          </>
        )}

        {panelRole === 'staff' && staffTab === 'returns' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Return Requests ({state.returns.length})</h2>
            {state.returns.map((r) => (
              <div key={r.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, flexWrap: 'wrap', gap: 8 }}>
                <div>
                  <strong>{r.id}</strong> (Order {r.orderId}) · {r.customerEmail} · <strong>{r.status}</strong>
                  <div style={{ fontSize: 13, color: cfg.theme.muted }}>{r.reason}</div>
                </div>
                <button
                  type="button"
                  className="ec-btn"
                  onClick={() => {
                    assertMutationRole(session, ['staff', 'admin'], 'approveReturn');
                    onUpdateState({
                      ...state,
                      returns: state.returns.map((x) => (x.id === r.id ? { ...x, status: 'Approved' } : x)),
                    });
                    onToast(`Return ${r.id} approved.`);
                  }}
                  style={{ background: cfg.theme.primary, color: '#FFFFFF' }}
                >
                  Approve
                </button>
              </div>
            ))}
          </>
        )}

        {panelRole === 'staff' && staffTab === 'queries' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Customer Queries ({state.queries.length})</h2>
            {state.queries.map((q) => (
              <div key={q.id} style={{ padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, display: 'grid', gap: 8 }}>
                <div><strong>{q.subject}</strong> · {q.customerEmail} · <span>{q.status}</span></div>
                <div style={{ fontSize: 14 }}>{q.message}</div>
                {q.reply && <div style={{ fontSize: 13, color: cfg.theme.primary }}>Reply: {q.reply}</div>}
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    className="ec-input"
                    placeholder="Write staff reply..."
                    value={replyText[q.id] || ''}
                    onChange={(e) => setReplyText({ ...replyText, [q.id]: e.target.value })}
                    style={{ flex: 1, minWidth: 200, border: `1px solid ${cfg.theme.border}` }}
                  />
                  <button
                    type="button"
                    className="ec-btn"
                    onClick={() => {
                      assertMutationRole(session, ['staff', 'admin'], 'replyQuery');
                      const txt = (replyText[q.id] || '').trim();
                      if (!txt) return onToast('Enter a reply first.');
                      onUpdateState({
                        ...state,
                        queries: state.queries.map((x) => (x.id === q.id ? { ...x, reply: txt, status: 'Resolved' } : x)),
                      });
                      onToast(`Query ${q.id} resolved.`);
                    }}
                    style={{ background: cfg.theme.primary, color: '#FFFFFF' }}
                  >
                    Send Reply
                  </button>
                </div>
              </div>
            ))}
          </>
        )}

        {/* ADMIN PANEL */}
        {panelRole === 'admin' && adminTab === 'dashboard' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Admin Sales Dashboard</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
              <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
                <div style={{ fontSize: 12, color: cfg.theme.muted }}>Total Demo Revenue</div>
                <div style={{ fontSize: 22, fontWeight: 800 }}>₹{totalRevenue.toLocaleString('en-IN')}</div>
              </div>
              <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
                <div style={{ fontSize: 12, color: cfg.theme.muted }}>Total Orders</div>
                <div style={{ fontSize: 22, fontWeight: 800 }}>{state.orders.length}</div>
              </div>
              <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
                <div style={{ fontSize: 12, color: cfg.theme.muted }}>Catalog SKUs</div>
                <div style={{ fontSize: 22, fontWeight: 800 }}>{state.products.length}</div>
              </div>
              <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
                <div style={{ fontSize: 12, color: cfg.theme.muted }}>Registered Users</div>
                <div style={{ fontSize: 22, fontWeight: 800 }}>{state.accounts.length}</div>
              </div>
            </div>
            {/* Lightweight SVG Bar Chart */}
            <div style={{ padding: 14, borderRadius: 10, border: `1px solid ${cfg.theme.border}` }}>
              <div style={{ fontWeight: 700, marginBottom: 10 }}>Order Status Breakdown</div>
              {(['Placed', 'Packed', 'Shipped', 'Delivered'] as const).map((st) => {
                const count = state.orders.filter((o) => o.status === st).length;
                const pct = state.orders.length ? Math.round((count / state.orders.length) * 100) : 0;
                return (
                  <div key={st} style={{ marginBottom: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                      <span>{st}</span><span>{count} ({pct}%)</span>
                    </div>
                    <div style={{ height: 8, borderRadius: 99, background: cfg.theme.surfaceAlt, overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: cfg.theme.primary }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {panelRole === 'admin' && adminTab === 'products' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Admin Catalog & Product Editor</h2>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', padding: 12, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
              <input
                type="text"
                className="ec-input"
                aria-label="New Product Title"
                placeholder="New product title..."
                value={newProdTitle}
                onChange={(e) => setNewProdTitle(e.target.value)}
                style={{ flex: 2, minWidth: 180, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.surface }}
              />
              <input
                type="number"
                className="ec-input"
                aria-label="New Product Price"
                placeholder="Price"
                value={newProdPrice}
                onChange={(e) => setNewProdPrice(e.target.value)}
                style={{ flex: 1, minWidth: 110, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.surface }}
              />
              <button
                type="button"
                className="ec-btn"
                onClick={() => {
                  assertMutationRole(session, ['admin'], 'addProduct');
                  const priceNum = Math.max(1, Number(newProdPrice) || 999);
                  if (newProdTitle.trim().length < 2) return onToast('Enter a product title.');
                  const nextProd = {
                    ...state.products[0],
                    id: `sku-${Date.now()}`,
                    sku: `NEW-${Math.floor(100 + Math.random() * 899)}`,
                    title: newProdTitle.trim(),
                    price: priceNum,
                    stock: 20,
                  };
                  onUpdateState({ ...state, products: [nextProd, ...state.products] });
                  setNewProdTitle('');
                  onToast(`Added "${nextProd.title}" to live storefront catalog.`);
                }}
                style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}
              >
                + Add Product
              </button>
            </div>
            {state.products.map((p) => (
              <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, flexWrap: 'wrap', gap: 8 }}>
                <div>
                  <strong>{p.title}</strong> · ₹{p.price.toLocaleString('en-IN')} · Stock {p.stock}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    className="ec-btn"
                    onClick={() => {
                      assertMutationRole(session, ['admin'], 'editProductPrice');
                      onUpdateState({
                        ...state,
                        products: state.products.map((x) => (x.id === p.id ? { ...x, price: x.price + 100 } : x)),
                      });
                      onToast(`Updated "${p.title}" price +₹100.`);
                    }}
                    style={{ border: `1px solid ${cfg.theme.border}` }}
                  >
                    +₹100 Price
                  </button>
                  <button type="button" className="ec-btn" onClick={() => adjustStock(p.id, 10)} style={{ background: cfg.theme.primary, color: '#FFFFFF' }}>
                    +10 Stock
                  </button>
                </div>
              </div>
            ))}
          </>
        )}

        {panelRole === 'admin' && adminTab === 'categories' && (
          <div>
            <h2 style={{ marginTop: 0, fontFamily: cfg.theme.headingFont }}>Active Categories</h2>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {cfg.categories.map((c) => (
                <span key={c} style={{ padding: '8px 14px', borderRadius: 99, background: cfg.theme.surfaceAlt, fontWeight: 700 }}>{c}</span>
              ))}
            </div>
          </div>
        )}

        {panelRole === 'admin' && adminTab === 'orders' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>All Store Orders ({state.orders.length})</h2>
            <table className="ec-resp-table">
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: `1px solid ${cfg.theme.border}` }}>
                  <th style={{ padding: 8 }}>Order</th><th style={{ padding: 8 }}>Customer</th><th style={{ padding: 8 }}>Total</th><th style={{ padding: 8 }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {state.orders.map((o) => (
                  <tr key={o.id} style={{ borderBottom: `1px solid ${cfg.theme.border}` }}>
                    <td data-label="Order" style={{ padding: 8, fontWeight: 700 }}>{o.id}</td>
                    <td data-label="Customer" style={{ padding: 8 }}>{o.customerEmail}</td>
                    <td data-label="Total" style={{ padding: 8 }}>₹{o.total.toLocaleString('en-IN')}</td>
                    <td data-label="Status" style={{ padding: 8 }}>
                      <select
                        aria-label={`Admin status ${o.id}`}
                        className="ec-select"
                        value={o.status}
                        onChange={(e) => updateOrderStatus(o.id, e.target.value as EcomOrder['status'])}
                        style={{ border: `1px solid ${cfg.theme.border}` }}
                      >
                        <option value="Placed">Placed</option>
                        <option value="Packed">Packed</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {panelRole === 'admin' && adminTab === 'customers' && (
          <div>
            <h2 style={{ marginTop: 0, fontFamily: cfg.theme.headingFont }}>Customer Directory</h2>
            {state.accounts.filter((a) => a.role === 'customer').map((c) => (
              <div key={c.id} style={{ padding: 10, marginBottom: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                <strong>{c.name}</strong> · {c.email}
              </div>
            ))}
          </div>
        )}

        {panelRole === 'admin' && adminTab === 'coupons' && (
          <div style={{ display: 'grid', gap: 12 }}>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Promo Coupons</h2>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <input type="text" className="ec-input" placeholder="Code (e.g. FEST20)" value={newCouponCode} onChange={(e) => setNewCouponCode(e.target.value)} style={{ flex: 1, border: `1px solid ${cfg.theme.border}` }} />
              <input type="number" className="ec-input" placeholder="%" value={newCouponPct} onChange={(e) => setNewCouponPct(e.target.value)} style={{ width: 90, border: `1px solid ${cfg.theme.border}` }} />
              <button
                type="button"
                className="ec-btn"
                onClick={() => {
                  assertMutationRole(session, ['admin'], 'addCoupon');
                  const code = newCouponCode.trim().toUpperCase();
                  if (!code) return onToast('Enter coupon code.');
                  onUpdateState({ ...state, coupons: [...state.coupons, { code, pct: Math.min(50, Math.max(5, Number(newCouponPct) || 10)), active: true }] });
                  setNewCouponCode('');
                  onToast(`Coupon ${code} created.`);
                }}
                style={{ background: cfg.theme.primary, color: '#FFFFFF' }}
              >
                Add Coupon
              </button>
            </div>
            {state.coupons.map((cp) => (
              <div key={cp.code} style={{ display: 'flex', justifyContent: 'space-between', padding: 10, borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                <span><strong>{cp.code}</strong> · {cp.pct}% OFF · {cp.active ? 'Active' : 'Paused'}</span>
                <button
                  type="button"
                  className="ec-btn"
                  onClick={() => {
                    assertMutationRole(session, ['admin'], 'toggleCoupon');
                    onUpdateState({ ...state, coupons: state.coupons.map((x) => (x.code === cp.code ? { ...x, active: !x.active } : x)) });
                  }}
                  style={{ border: `1px solid ${cfg.theme.border}` }}
                >
                  {cp.active ? 'Pause' : 'Activate'}
                </button>
              </div>
            ))}
          </div>
        )}

        {panelRole === 'admin' && adminTab === 'staff' && (
          <div style={{ display: 'grid', gap: 10 }}>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Staff Accounts & Roles (Admin Only)</h2>
            {state.accounts.map((acc) => (
              <div key={acc.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 10, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, flexWrap: 'wrap', gap: 8 }}>
                <div><strong>{acc.name}</strong> ({acc.email})</div>
                <select
                  aria-label={`Role for ${acc.email}`}
                  className="ec-select"
                  style={{ width: 140, border: `1px solid ${cfg.theme.border}` }}
                  value={acc.role}
                  onChange={(e) => {
                    assertMutationRole(session, ['admin'], 'changeRole');
                    onUpdateState({
                      ...state,
                      accounts: state.accounts.map((x) => (x.id === acc.id ? { ...x, role: e.target.value as EcomRole } : x)),
                    });
                    onToast(`Role updated for ${acc.email}.`);
                  }}
                >
                  <option value="customer">customer</option>
                  <option value="staff">staff</option>
                  <option value="admin">admin</option>
                </select>
              </div>
            ))}
          </div>
        )}

        {panelRole === 'admin' && adminTab === 'reports' && (
          <div>
            <h2 style={{ marginTop: 0, fontFamily: cfg.theme.headingFont }}>Export Demo Reports</h2>
            <p style={{ color: cfg.theme.muted }}>Total Orders: {state.orders.length} · Gross Demo Revenue: ₹{totalRevenue.toLocaleString('en-IN')}</p>
            <button
              type="button"
              className="ec-btn"
              onClick={() => {
                const txt = `${cfg.brandName} Demo Report\nOrders: ${state.orders.length}\nRevenue: INR ${totalRevenue}\n`;
                const blob = new Blob([txt], { type: 'text/plain' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `${cfg.id}-report.txt`;
                a.click();
                URL.revokeObjectURL(url);
                onToast('Sample report downloaded.');
              }}
              style={{ background: cfg.theme.primary, color: '#FFFFFF' }}
            >
              Download Sample Sales Report (.txt)
            </button>
          </div>
        )}

        {panelRole === 'admin' && adminTab === 'settings' && (
          <div style={{ display: 'grid', gap: 12 }}>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Store Settings (Admin Only)</h2>
            <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>
              Store Display Name
              <input
                type="text"
                className="ec-input"
                value={state.storeSettings.storeName}
                onChange={(e) => {
                  assertMutationRole(session, ['admin'], 'updateSettings');
                  onUpdateState({ ...state, storeSettings: { ...state.storeSettings, storeName: e.target.value } });
                }}
                style={{ border: `1px solid ${cfg.theme.border}` }}
              />
            </label>
            <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>
              Free Shipping Threshold (₹)
              <input
                type="number"
                className="ec-input"
                value={state.storeSettings.freeShippingAbove}
                onChange={(e) => {
                  assertMutationRole(session, ['admin'], 'updateSettings');
                  onUpdateState({ ...state, storeSettings: { ...state.storeSettings, freeShippingAbove: Math.max(0, Number(e.target.value) || 0) } });
                }}
                style={{ border: `1px solid ${cfg.theme.border}` }}
              />
            </label>
          </div>
        )}
      </div>
    </div>
  );
};
