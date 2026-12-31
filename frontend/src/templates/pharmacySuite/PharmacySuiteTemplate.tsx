import React, { useMemo, useState } from 'react';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { usePersistedTemplatePage } from '../shared/templateUtils';
import {
  PHARMACY_CHAINS,
  PharmacyImageSlots,
  PharmacyPageId,
  PharmacyProduct,
} from './pharmacyData';
import { PHARMACY_IMAGES } from './pharmacyImages';
import { PharmacyTemplateId } from './pharmacyData';

interface PharmacySuiteTemplateProps {
  doc: TemplateDocument;
  chainId: PharmacyTemplateId;
}

const NAV_MAP: Record<string, PharmacyPageId> = {
  home: 'home',
  categories: 'categories',
  products: 'products',
  'upload-rx': 'upload-rx',
  cart: 'cart',
  'lab-tests': 'lab-tests',
  consult: 'consult',
  offers: 'offers',
  stores: 'stores',
  help: 'help',
  features: 'categories',
  interactive: 'products',
  reviews: 'account',
  faq: 'help',
};

interface CartItem {
  product: PharmacyProduct;
  qty: number;
  selectedVariantName: string;
  unitPriceInr: number;
}

const PHARMACY_PAGES: readonly PharmacyPageId[] = [
  'home', 'categories', 'products', 'product-detail', 'upload-rx', 'cart', 'checkout',
  'tracking', 'account', 'lab-tests', 'consult', 'offers', 'stores', 'help',
];

export const PharmacySuiteTemplate: React.FC<PharmacySuiteTemplateProps> = ({ doc, chainId }) => {
  const cfg = PHARMACY_CHAINS[chainId];
  const imgs: PharmacyImageSlots = PHARMACY_IMAGES[chainId];

  const [page, setPage] = usePersistedTemplatePage<PharmacyPageId>(doc.id, 'home', PHARMACY_PAGES);
  const [selectedProdId, setSelectedProdId] = useState<string>(cfg.products[0].id);
  const [selectedCat, setSelectedCat] = useState<string>('All');
  const [rxFilter, setRxFilter] = useState<'All' | 'Rx' | 'OTC'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Shared Cart & Safety State
  const [cart, setCart] = useState<CartItem[]>([
    {
      product: cfg.products[2], // OTC sample default
      qty: 1,
      selectedVariantName: cfg.products[2].name,
      unitPriceInr: cfg.products[2].priceInr,
    },
  ]);
  const [rxFileName, setRxFileName] = useState<string | null>(null);
  const [pharmacistApproved, setPharmacistApproved] = useState(false);
  const [orderPlacedId, setOrderPlacedId] = useState<string | null>(null);
  const [trackOrderInput, setTrackOrderInput] = useState('ORD-DEMO-9042');

  // T2: Online Consult -> E-Prescription
  const [consultConcern, setConsultConcern] = useState('General Cardiology Follow-up (Sample)');
  const [eRxGenerated, setERxGenerated] = useState(false);

  // T3: Pill Reminders & Refill Subscription
  const [reminders, setReminders] = useState([
    { id: 'r1', label: 'Morning Routine Slot (08:00 AM)', item: cfg.products[0].name, active: true },
    { id: 'r2', label: 'Evening Wellness Slot (08:30 PM)', item: cfg.products[2].name, active: true },
  ]);
  const [refillCadence, setRefillCadence] = useState<'30 Days' | '60 Days' | '90 Days'>('30 Days');
  const [refillSaved, setRefillSaved] = useState(false);

  // T4: Monthly Delivery Scheduler
  const [monthlyDay, setMonthlyDay] = useState<number>(5);
  const [monthlyWindow, setMonthlyWindow] = useState('09:00 AM – 12:00 PM');
  const [monthlySaved, setMonthlySaved] = useState(false);

  // T5: Store Stock Search, Click & Pick + Reward Points
  const [pickupStoreId, setPickupStoreId] = useState(cfg.stores[0].id);
  const [useRewardPoints, setUseRewardPoints] = useState(false);
  const [promoApplied, setPromoApplied] = useState<string | null>(null);

  // Lab Test & Contact demo state
  const [labBookedMsg, setLabBookedMsg] = useState<string | null>(null);
  const [helpSent, setHelpSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const navigate = (next: PharmacyPageId, prodId?: string) => {
    setPage(next);
    if (prodId) setSelectedProdId(prodId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { id: 'home', label: 'Home', href: '#home', icon: 'home' },
    { id: 'categories', label: 'Categories', href: '#categories', icon: 'layers' },
    { id: 'products', label: 'Medicines & OTC', href: '#products', icon: 'tag' },
    { id: 'upload-rx', label: 'Upload Rx', href: '#upload-rx', icon: 'shield' },
    { id: 'lab-tests', label: 'Lab Tests', href: '#lab-tests', icon: 'heart' },
    { id: 'consult', label: 'Doctor Consult', href: '#consult', icon: 'video' },
    { id: 'offers', label: 'Offers', href: '#offers', icon: 'sparkles' },
    { id: 'stores', label: 'Stores', href: '#stores', icon: 'globe' },
    { id: 'cart', label: `Cart (${cart.reduce((s, c) => s + c.qty, 0)})`, href: '#cart', icon: 'shopping-bag' },
    { id: 'help', label: 'Account & Help', href: '#help', icon: 'phone' },
  ];

  const hasRxInCart = useMemo(() => cart.some((c) => c.product.rxRequired), [cart]);
  const subtotalInr = useMemo(() => cart.reduce((s, c) => s + c.unitPriceInr * c.qty, 0), [cart]);
  const discountInr = promoApplied ? Math.min(150, Math.round(subtotalInr * 0.12)) : 0;
  const rewardRedeemInr = cfg.specialFeature === 'store-stock-rewards' && useRewardPoints ? Math.min(100, subtotalInr) : 0;
  const finalTotalInr = Math.max(0, subtotalInr - discountInr - rewardRedeemInr);

  const addToCart = (prod: PharmacyProduct, variantName?: string, priceOverride?: number) => {
    const vName = variantName || prod.name;
    const price = priceOverride ?? prod.priceInr;
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.product.id === prod.id && i.selectedVariantName === vName);
      if (idx >= 0) {
        return prev.map((it, k) => (k === idx ? { ...it, qty: it.qty + 1 } : it));
      }
      return [...prev, { product: prod, qty: 1, selectedVariantName: vName, unitPriceInr: price }];
    });
  };

  const activeProduct = cfg.products.find((p) => p.id === selectedProdId) || cfg.products[0];

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return cfg.products.filter((p) => {
      if (selectedCat !== 'All' && p.category !== selectedCat) return false;
      if (rxFilter === 'Rx' && !p.rxRequired) return false;
      if (rxFilter === 'OTC' && p.rxRequired) return false;
      if (q && !p.name.toLowerCase().includes(q) && !p.composition.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [cfg.products, selectedCat, rxFilter, searchQuery]);

  const cardStyle: React.CSSProperties = {
    background: cfg.theme.surface,
    border: `1px solid ${cfg.theme.border}`,
    borderRadius: cfg.theme.radius,
  };

  const renderSlotMedia = (url: string | null, alt: string, height = 165, fallbackLabel?: string) => {
    if (url) {
      return <img src={url} alt={alt} style={{ width: '100%', height, objectFit: 'cover', display: 'block' }} />;
    }
    return (
      <div
        style={{
          width: '100%',
          height,
          background: cfg.theme.bg,
          borderBottom: `1px solid ${cfg.theme.border}`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 14,
          textAlign: 'center',
          color: cfg.theme.muted,
          fontSize: '0.78rem',
        }}
      >
        <strong style={{ color: cfg.theme.primary, marginBottom: 4 }}>{fallbackLabel || alt}</strong>
        <span>(Unique image slot listed in missing-image report — never duplicated)</span>
      </div>
    );
  };

  const renderSpecialFeature = () => {
    if (cfg.specialFeature === 'medicine-info-substitute') {
      const p = activeProduct;
      return (
        <section style={{ ...cardStyle, padding: 22, borderLeft: `5px solid ${cfg.theme.primary}` }}>
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: cfg.theme.primary }}>
            SPECIAL FEATURE · MEDICINE INFO & SUBSTITUTE COMPARISON (ASK YOUR DOCTOR OR PHARMACIST)
          </div>
          <h2 style={{ margin: '4px 0 8px', fontFamily: cfg.theme.headingFont, fontSize: '1.3rem' }}>
            {p.name} — Composition: {p.composition}
          </h2>
          <div style={{ background: '#FEF3C7', border: '1px solid #FDE68A', color: '#92400E', padding: 10, borderRadius: 8, fontSize: '0.82rem', fontWeight: 700, marginBottom: 14 }}>
            Safety Notice: This portal NEVER substitutes a medicine automatically. Always ask your doctor or pharmacist before choosing any alternative. No dosing advice is given.
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
            <div style={{ ...cardStyle, padding: 14, borderColor: cfg.theme.primary }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.primary }}>PRESCRIBED / PRIMARY (SAMPLE)</div>
              <div style={{ fontWeight: 800, marginTop: 4 }}>{p.name}</div>
              <div style={{ fontSize: '1.15rem', fontWeight: 800, color: cfg.theme.primary, margin: '6px 0' }}>₹{p.priceInr}</div>
              <button type="button" onClick={() => addToCart(p)} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 7, padding: '7px 12px', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>
                Add Primary to Cart
              </button>
            </div>
            {p.substituteGroup.map((sub) => (
              <div key={sub.name} style={{ ...cardStyle, padding: 14 }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.muted }}>MANUAL COMPARISON · {sub.maker}</div>
                <div style={{ fontWeight: 800, marginTop: 4 }}>{sub.name}</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#059669', margin: '6px 0' }}>₹{sub.priceInr} <span style={{ fontSize: '0.72rem', fontWeight: 500 }}>(Ask doctor/pharmacist)</span></div>
                <button type="button" onClick={() => addToCart(p, `${sub.name} (Pharmacist Approval Required)`, sub.priceInr)} style={{ background: cfg.theme.bg, color: cfg.theme.text, border: `1px solid ${cfg.theme.border}`, borderRadius: 7, padding: '7px 12px', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>
                  Select Only After Doctor OK
                </button>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (cfg.specialFeature === 'consult-to-eprescription') {
      return (
        <section style={{ ...cardStyle, padding: 22, borderLeft: `5px solid ${cfg.theme.primary}` }}>
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: cfg.theme.primary }}>
            SPECIAL FEATURE · ONLINE CONSULTATION TO SAMPLE E-PRESCRIPTION & ORDER (DEMO)
          </div>
          <h2 style={{ margin: '4px 0 10px', fontFamily: cfg.theme.headingFont, fontSize: '1.3rem' }}>
            Virtual Doctor Evaluation → Signed Sample E-Prescription
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
            <select value={consultConcern} onChange={(e) => setConsultConcern(e.target.value)} style={{ padding: '8px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
              <option>General Cardiology Follow-up (Sample)</option>
              <option>Glucose Monitoring Review (Sample)</option>
              <option>Preventive Wellness Screening (Sample)</option>
            </select>
            <button
              type="button"
              onClick={() => {
                setERxGenerated(true);
                setRxFileName('Sample_Signed_eRx_CurePulse_2026.pdf (Demo)');
                setPharmacistApproved(true);
                addToCart(cfg.products[0]);
              }}
              style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '9px 15px', fontWeight: 700, cursor: 'pointer' }}
            >
              Complete Demo Consult & Issue Sample e-Rx →
            </button>
          </div>
          {eRxGenerated && (
            <div style={{ marginTop: 12, background: '#ECFDF5', color: '#065F46', padding: 10, borderRadius: 8, fontSize: '0.83rem', fontWeight: 700 }}>
              Sample e-Prescription RX-DEMO-2026 issued for "{consultConcern}" (no dosing advice displayed), approved by demo pharmacist, and added to Cart.
            </div>
          )}
        </section>
      );
    }

    if (cfg.specialFeature === 'pill-reminders-refill') {
      return (
        <section style={{ ...cardStyle, padding: 22, borderLeft: `5px solid ${cfg.theme.primary}` }}>
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: cfg.theme.primary }}>
            SPECIAL FEATURE · PILL REMINDERS & AUTO-REFILL SUBSCRIPTION (DEMO — NO DOSING ADVICE)
          </div>
          <h2 style={{ margin: '4px 0 10px', fontFamily: cfg.theme.headingFont, fontSize: '1.3rem' }}>
            Follow Your Doctor’s Schedule & Automate Refill Dispatch
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
            {reminders.map((r) => (
              <label key={r.id} style={{ ...cardStyle, padding: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.88rem' }}>{r.label}</div>
                  <div style={{ fontSize: '0.78rem', color: cfg.theme.muted }}>{r.item} · Per physician instruction</div>
                </div>
                <input
                  type="checkbox"
                  checked={r.active}
                  onChange={() => setReminders((prev) => prev.map((x) => (x.id === r.id ? { ...x, active: !x.active } : x)))}
                />
              </label>
            ))}
          </div>
          <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
            {(['30 Days', '60 Days', '90 Days'] as const).map((cad) => (
              <button key={cad} type="button" onClick={() => { setRefillCadence(cad); setRefillSaved(false); }} style={{ padding: '7px 12px', borderRadius: 8, border: refillCadence === cad ? `2px solid ${cfg.theme.primary}` : `1px solid ${cfg.theme.border}`, background: cfg.theme.surface, fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}>
                Every {cad}
              </button>
            ))}
            <button type="button" onClick={() => setRefillSaved(true)} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>
              Save Demo Refill Plan
            </button>
          </div>
          {refillSaved && <div style={{ marginTop: 8, color: '#065F46', fontSize: '0.82rem', fontWeight: 700 }}>Demo Auto-Refill saved locally ({refillCadence} cadence).</div>}
        </section>
      );
    }

    if (cfg.specialFeature === 'monthly-scheduler') {
      return (
        <section style={{ ...cardStyle, padding: 22, borderLeft: `5px solid ${cfg.theme.primary}` }}>
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: cfg.theme.primary }}>
            SPECIAL FEATURE · MONTHLY MEDICINE DELIVERY SCHEDULER (DEMO)
          </div>
          <h2 style={{ margin: '4px 0 10px', fontFamily: cfg.theme.headingFont, fontSize: '1.3rem' }}>
            Pick Your Monthly Dispatch Date & Courier Slot
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            {[1, 5, 10, 15, 20, 25].map((d) => (
              <button key={d} type="button" onClick={() => { setMonthlyDay(d); setMonthlySaved(false); }} style={{ padding: '7px 13px', borderRadius: 8, border: monthlyDay === d ? `2px solid ${cfg.theme.primary}` : `1px solid ${cfg.theme.border}`, background: monthlyDay === d ? cfg.theme.primary : '#FFFFFF', color: monthlyDay === d ? '#FFFFFF' : cfg.theme.text, fontWeight: 700, cursor: 'pointer' }}>
                Day {d}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
            <select value={monthlyWindow} onChange={(e) => setMonthlyWindow(e.target.value)} style={{ padding: '8px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
              <option>09:00 AM – 12:00 PM</option>
              <option>02:00 PM – 05:00 PM</option>
              <option>06:00 PM – 09:00 PM</option>
            </select>
            <button type="button" onClick={() => setMonthlySaved(true)} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 16px', fontWeight: 700, cursor: 'pointer' }}>
              Lock Monthly Schedule (Demo)
            </button>
          </div>
          {monthlySaved && <div style={{ marginTop: 10, background: '#ECFDF5', color: '#065F46', padding: 9, borderRadius: 8, fontSize: '0.82rem', fontWeight: 700 }}>Demo Schedule Confirmed: Monthly dispatch on Day {monthlyDay} ({monthlyWindow}).</div>}
        </section>
      );
    }

    // T5: Store Stock Search + Click-and-Pick + Reward Points
    const selectedStore = cfg.stores.find((s) => s.id === pickupStoreId) || cfg.stores[0];
    return (
      <section style={{ ...cardStyle, padding: 22, borderLeft: `5px solid ${cfg.theme.primary}` }}>
        <div style={{ fontSize: '0.74rem', fontWeight: 700, color: cfg.theme.primary }}>
          SPECIAL FEATURE · STORE STOCK SEARCH, CLICK-AND-PICK & HEALTHPOINTS (SAMPLE)
        </div>
        <h2 style={{ margin: '4px 0 10px', fontFamily: cfg.theme.headingFont, fontSize: '1.3rem' }}>
          Live Branch Stock & 2-Hour Store Pickup
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginBottom: 12 }}>
          <select value={pickupStoreId} onChange={(e) => setPickupStoreId(e.target.value)} style={{ padding: '8px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
            {cfg.stores.map((st) => <option key={st.id} value={st.id}>{st.name}</option>)}
          </select>
          <span style={{ fontSize: '0.82rem', color: cfg.theme.primary, fontWeight: 700 }}>
            Pickup Window: {selectedStore.pickupWindow}
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
          {cfg.products.map((pr) => (
            <div key={pr.id} style={{ background: cfg.theme.bg, padding: 10, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, fontSize: '0.8rem' }}>
              <div style={{ fontWeight: 800 }}>{pr.name}</div>
              <div style={{ color: '#059669', fontWeight: 700 }}>In Stock: {pr.stockStores[pickupStoreId] ?? 10} packs (Sample)</div>
            </div>
          ))}
        </div>
      </section>
    );
  };

  const renderHome = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
      {/* 1. Storefront Hero */}
      <section className="ph-hero" style={{ background: cfg.theme.heroBg, color: cfg.theme.heroText, borderRadius: cfg.theme.radius, padding: 28, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 24, alignItems: 'center' }}>
        <div>
          <span style={{ display: 'inline-block', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.05em', opacity: 0.9, marginBottom: 10 }}>
            {cfg.tagline.toUpperCase()}
          </span>
          <h1 style={{ fontFamily: cfg.theme.headingFont, fontSize: 'clamp(1.7rem, 3vw, 2.4rem)', lineHeight: 1.15, margin: '0 0 12px', color: cfg.theme.heroText }}>
            {cfg.heroTitle}
          </h1>
          <p style={{ opacity: 0.9, fontSize: '0.94rem', lineHeight: 1.6, margin: '0 0 18px' }}>{cfg.heroSub}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button type="button" onClick={() => navigate('upload-rx')} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '11px 18px', fontWeight: 700, cursor: 'pointer' }}>
              Upload Prescription
            </button>
            <button type="button" onClick={() => navigate('products')} style={{ background: '#FFFFFF', color: '#0F172A', border: 'none', borderRadius: 8, padding: '11px 18px', fontWeight: 700, cursor: 'pointer' }}>
              Browse Medicines
            </button>
          </div>
        </div>
        <div style={{ borderRadius: cfg.theme.radius, overflow: 'hidden' }}>
          {renderSlotMedia(imgs.storefront, `${cfg.brandName} Storefront`, 250)}
        </div>
      </section>

      {/* 2. Upload Rx & Pharmacist Verification Strip (pharmacist) */}
      <section style={{ ...cardStyle, padding: 18, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, alignItems: 'center' }}>
        <div style={{ borderRadius: 10, overflow: 'hidden' }}>
          {renderSlotMedia(imgs.pharmacist, `${cfg.brandName} Pharmacist`, 160)}
        </div>
        <div>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#B45309' }}>SAFETY FIRST · PHARMACIST VERIFICATION</span>
          <h2 style={{ margin: '4px 0 6px', fontSize: '1.15rem', fontWeight: 800 }}>Prescription Medicines Require Uploaded Rx + Pharmacist Approval</h2>
          <p style={{ margin: '0 0 10px', fontSize: '0.83rem', color: cfg.theme.muted }}>
            Status: <strong>{rxFileName ? (pharmacistApproved ? `Approved (${rxFileName})` : `Uploaded (${rxFileName}) — Pending Pharmacist Approval`) : 'No Prescription Uploaded Yet'}</strong>
          </p>
          <button type="button" onClick={() => navigate('upload-rx')} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer', fontSize: '0.82rem' }}>
            Upload Rx & Request Pharmacist Approval (Demo) →
          </button>
        </div>
      </section>

      {/* Signature Special Feature */}
      {renderSpecialFeature()}

      {/* 3. Categories (catCardiac, catWellness, catDevices) */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont, fontSize: '1.45rem' }}>Shop by Health Category</h2>
          <button type="button" onClick={() => navigate('categories')} style={{ background: 'none', border: 'none', color: cfg.theme.primary, fontWeight: 700, cursor: 'pointer' }}>All Categories →</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
          {cfg.categories.map((cat) => (
            <div key={cat.id} style={{ ...cardStyle, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              {renderSlotMedia(imgs[cat.imgKey], cat.name, 145)}
              <div style={{ padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 800 }}>{cat.name}</h3>
                  <div style={{ fontSize: '0.76rem', color: cfg.theme.muted }}>{cat.count}</div>
                </div>
                <button type="button" onClick={() => { setSelectedCat(cat.name); navigate('products'); }} style={{ background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, borderRadius: 7, padding: '6px 10px', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}>
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Featured Products (prod1..prod4 — fictional names, no real brand packaging) */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont, fontSize: '1.45rem' }}>Medicines & Wellness Essentials (Sample)</h2>
          <button type="button" onClick={() => navigate('products')} style={{ background: 'none', border: 'none', color: cfg.theme.primary, fontWeight: 700, cursor: 'pointer' }}>Full Catalog →</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
          {cfg.products.map((p) => (
            <div key={p.id} style={{ ...cardStyle, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              {renderSlotMedia(imgs[p.imageKey], p.name, 150)}
              <div style={{ padding: 14, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 8 }}>
                <div>
                  <span style={{ display: 'inline-block', fontSize: '0.68rem', fontWeight: 800, padding: '2px 7px', borderRadius: 999, background: p.rxRequired ? '#FEE2E2' : '#DCFCE7', color: p.rxRequired ? '#991B1B' : '#166534', marginBottom: 6 }}>
                    {p.rxRequired ? 'Rx Required' : 'OTC Safe Sample'}
                  </span>
                  <h3 style={{ margin: '0 0 4px', fontSize: '0.96rem', fontWeight: 800 }}>{p.name}</h3>
                  <div style={{ fontSize: '0.76rem', color: cfg.theme.muted }}>{p.packSize} · ₹{p.priceInr} <span style={{ textDecoration: 'line-through' }}>₹{p.mrpInr}</span></div>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button type="button" onClick={() => navigate('product-detail', p.id)} style={{ flex: 1, background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, borderRadius: 7, padding: '7px', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}>Info</button>
                  <button type="button" onClick={() => addToCart(p)} style={{ flex: 1, background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 7, padding: '7px', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}>Add</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Dispensary & Delivery Banner (shelves & delivery) */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
        <div style={{ ...cardStyle, overflow: 'hidden' }}>
          {renderSlotMedia(imgs.shelves, 'Pharmacy Dispensary Shelves', 165)}
          <div style={{ padding: 14 }}>
            <h3 style={{ margin: '0 0 4px', fontSize: '1rem', fontWeight: 800 }}>Temperature-Controlled Dispensary</h3>
            <p style={{ margin: 0, fontSize: '0.82rem', color: cfg.theme.muted }}>Batch-checked sample inventory stored in climate-regulated racks.</p>
          </div>
        </div>
        <div style={{ ...cardStyle, overflow: 'hidden' }}>
          {renderSlotMedia(imgs.delivery, 'Express Pharmacy Delivery', 165)}
          <div style={{ padding: 14 }}>
            <h3 style={{ margin: '0 0 4px', fontSize: '1rem', fontWeight: 800 }}>Tamper-Evident Insulated Dispatch</h3>
            <p style={{ margin: '0 0 8px', fontSize: '0.82rem', color: cfg.theme.muted }}>Simulated live order tracking from dispensary pack to doorstep.</p>
            <button type="button" onClick={() => navigate('tracking')} style={{ background: 'none', border: 'none', padding: 0, color: cfg.theme.primary, fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}>Track Order →</button>
          </div>
        </div>
      </section>

      {/* 6. Lab Tests & Doctor Consultation Preview (lab & doctor) */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
        <div style={{ ...cardStyle, overflow: 'hidden' }}>
          {renderSlotMedia(imgs.lab, 'NABL-Model Diagnostic Lab', 165)}
          <div style={{ padding: 14 }}>
            <h3 style={{ margin: '0 0 4px', fontSize: '1rem', fontWeight: 800 }}>Home Sample Lab Tests (Sample INR)</h3>
            <p style={{ margin: '0 0 8px', fontSize: '0.82rem', color: cfg.theme.muted }}>Morning phlebotomy visits & digital PDF reports in Account Records.</p>
            <button type="button" onClick={() => navigate('lab-tests')} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 7, padding: '7px 12px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}>Book Lab Test →</button>
          </div>
        </div>
        <div style={{ ...cardStyle, overflow: 'hidden' }}>
          {renderSlotMedia(imgs.doctor, 'Online Doctor Consultation', 165)}
          <div style={{ padding: 14 }}>
            <h3 style={{ margin: '0 0 4px', fontSize: '1rem', fontWeight: 800 }}>Tele-Consult With Physicians (Demo)</h3>
            <p style={{ margin: '0 0 8px', fontSize: '0.82rem', color: cfg.theme.muted }}>Consult online before buying Rx medicines — ask your doctor or pharmacist.</p>
            <button type="button" onClick={() => navigate('consult')} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 7, padding: '7px 12px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}>Consult Now →</button>
          </div>
        </div>
      </section>

      {/* 7. Offers & FAQs */}
      <section style={{ ...cardStyle, padding: 20 }}>
        <h2 style={{ margin: '0 0 12px', fontFamily: cfg.theme.headingFont, fontSize: '1.3rem' }}>Safety & Pharmacy FAQs</h2>
        {[
          { q: 'Why must I upload a prescription for Rx medicines?', a: 'Safety policy: Prescription medicines require BOTH a valid uploaded Rx and simulated pharmacist approval before checkout.' },
          { q: 'Do you automatically substitute medicines or give dosing advice?', a: 'Never. Alternatives are shown only for comparison with "ask your doctor or pharmacist", and no dosing instructions are provided.' },
        ].map((f, idx) => (
          <div key={f.q} style={{ borderBottom: `1px solid ${cfg.theme.border}`, padding: '10px 0' }}>
            <button type="button" onClick={() => setOpenFaq(openFaq === idx ? null : idx)} style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', color: cfg.theme.text }}>
              <span>{f.q}</span>
              <span>{openFaq === idx ? '−' : '+'}</span>
            </button>
            {openFaq === idx && <div style={{ fontSize: '0.82rem', color: cfg.theme.muted, marginTop: 6 }}>{f.a}</div>}
          </div>
        ))}
      </section>
    </div>
  );

  const renderPage = () => {
    switch (page) {
      case 'categories':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>Medicine & Wellness Categories</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
              {cfg.categories.map((cat) => (
                <div key={cat.id} style={{ ...cardStyle, overflow: 'hidden' }}>
                  {renderSlotMedia(imgs[cat.imgKey], cat.name, 170)}
                  <div style={{ padding: 16 }}>
                    <h2 style={{ margin: '0 0 4px', fontSize: '1.1rem' }}>{cat.name}</h2>
                    <div style={{ fontSize: '0.82rem', color: cfg.theme.muted, marginBottom: 10 }}>{cat.count}</div>
                    <button type="button" onClick={() => { setSelectedCat(cat.name); navigate('products'); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>Browse Category</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'products':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>Medicines & Wellness Catalog (Sample)</h1>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <select value={selectedCat} onChange={(e) => setSelectedCat(e.target.value)} style={{ padding: '7px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                  <option value="All">All Categories</option>
                  {Array.from(new Set(cfg.products.map((p) => p.category))).map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <select value={rxFilter} onChange={(e) => setRxFilter(e.target.value as 'All' | 'Rx' | 'OTC')} style={{ padding: '7px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                  <option value="All">All Types</option>
                  <option value="Rx">Rx Only</option>
                  <option value="OTC">OTC Only</option>
                </select>
              </div>
            </div>
            {filteredProducts.length === 0 ? (
              <div style={{ ...cardStyle, padding: 24, textAlign: 'center' }}>
                <p style={{ margin: '0 0 10px', fontWeight: 700 }}>No medicines match this filter or search.</p>
                <button type="button" onClick={() => { setSelectedCat('All'); setRxFilter('All'); setSearchQuery(''); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>
                  Reset Filters
                </button>
              </div>
            ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: 16 }}>
              {filteredProducts.map((p) => (
                <div key={p.id} style={{ ...cardStyle, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  {renderSlotMedia(imgs[p.imageKey], p.name, 160)}
                  <div style={{ padding: 14, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 8 }}>
                    <div>
                      <span style={{ display: 'inline-block', fontSize: '0.68rem', fontWeight: 800, padding: '2px 7px', borderRadius: 999, background: p.rxRequired ? '#FEE2E2' : '#DCFCE7', color: p.rxRequired ? '#991B1B' : '#166534' }}>
                        {p.rxRequired ? 'Rx + Pharmacist Approval Required' : 'OTC Safe Sample'}
                      </span>
                      <h2 style={{ margin: '6px 0 4px', fontSize: '1rem', fontWeight: 800 }}>{p.name}</h2>
                      <div style={{ fontSize: '0.78rem', color: cfg.theme.muted }}>{p.composition}</div>
                      <div style={{ fontSize: '1.1rem', fontWeight: 800, color: cfg.theme.primary, marginTop: 6 }}>₹{p.priceInr}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button type="button" onClick={() => navigate('product-detail', p.id)} style={{ flex: 1, background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, borderRadius: 7, padding: '8px', fontWeight: 700, cursor: 'pointer' }}>Details</button>
                      <button type="button" onClick={() => { addToCart(p); navigate('cart'); }} style={{ flex: 1, background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 7, padding: '8px', fontWeight: 700, cursor: 'pointer' }}>Add to Cart</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            )}
          </div>
        );

      case 'product-detail':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ ...cardStyle, overflow: 'hidden', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
              <div>{renderSlotMedia(imgs[activeProduct.imageKey], activeProduct.name, 280)}</div>
              <div style={{ padding: 24 }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 800, color: activeProduct.rxRequired ? '#B91C1C' : '#059669' }}>
                  {activeProduct.rxRequired ? 'PRESCRIPTION MEDICINE (DEMO) · NO DOSING ADVICE' : 'OVER-THE-COUNTER SAMPLE'}
                </span>
                <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '6px 0 8px' }}>{activeProduct.name}</h1>
                <div style={{ fontSize: '0.86rem', color: cfg.theme.muted, marginBottom: 8 }}>
                  <strong>Composition:</strong> {activeProduct.composition} · <strong>Pack:</strong> {activeProduct.packSize}
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: cfg.theme.primary, marginBottom: 12 }}>₹{activeProduct.priceInr} <span style={{ fontSize: '0.85rem', color: cfg.theme.muted, textDecoration: 'line-through' }}>MRP ₹{activeProduct.mrpInr}</span></div>
                <p style={{ fontSize: '0.84rem', color: cfg.theme.text, background: '#FEF3C7', padding: 10, borderRadius: 8 }}>{activeProduct.usageNote}</p>
                <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
                  <button type="button" onClick={() => { addToCart(activeProduct); navigate('cart'); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '10px 18px', fontWeight: 700, cursor: 'pointer' }}>Add to Cart</button>
                  {activeProduct.rxRequired && (
                    <button type="button" onClick={() => navigate('upload-rx')} style={{ background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, borderRadius: 8, padding: '10px 16px', fontWeight: 700, cursor: 'pointer' }}>Upload Prescription</button>
                  )}
                </div>
              </div>
            </div>
            {cfg.specialFeature === 'medicine-info-substitute' && renderSpecialFeature()}
          </div>
        );

      case 'upload-rx':
        return (
          <div style={{ ...cardStyle, overflow: 'hidden', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            <div>{renderSlotMedia(imgs.packaging, 'Tamper-Proof Dispensing Pouch', 280)}</div>
            <div style={{ padding: 24 }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.primary }}>DEMO PRESCRIPTION UPLOAD & PHARMACIST REVIEW</span>
              <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '6px 0 8px' }}>Upload Valid Prescription</h1>
              <p style={{ fontSize: '0.85rem', color: cfg.theme.muted }}>Simulated upload only — do not upload real patient documents. Rx items require both upload and pharmacist approval before checkout.</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14 }}>
                <label style={{ background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, borderRadius: 8, padding: '9px 14px', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}>
                  Select File (Demo)
                  <input type="file" style={{ display: 'none' }} onChange={(e) => { if (e.target.files?.[0]) { setRxFileName(e.target.files[0].name); setPharmacistApproved(false); } }} />
                </label>
                <button type="button" onClick={() => { setRxFileName('Sample_Prescription_Doc_2026.pdf'); setPharmacistApproved(false); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '9px 14px', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}>
                  Use Sample Rx File (Demo)
                </button>
              </div>
              {rxFileName && (
                <div style={{ marginTop: 14, padding: 12, borderRadius: 8, background: '#F8FAFC', border: '1px solid #CBD5E1' }}>
                  <div style={{ fontSize: '0.84rem', fontWeight: 700 }}>Attached: {rxFileName}</div>
                  <div style={{ marginTop: 8, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                    <button type="button" onClick={() => setPharmacistApproved(true)} style={{ background: '#059669', color: '#FFFFFF', border: 'none', borderRadius: 7, padding: '7px 14px', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}>
                      {pharmacistApproved ? '✓ Pharmacist Approved (Demo)' : 'Simulate Pharmacist Approval'}
                    </button>
                    <button type="button" onClick={() => navigate('checkout')} style={{ background: '#0F172A', color: '#FFFFFF', border: 'none', borderRadius: 7, padding: '7px 14px', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}>
                      Go to Checkout →
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case 'cart':
        return (
          <div style={{ ...cardStyle, padding: 24, maxWidth: 900, margin: '0 auto' }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 12px' }}>Pharmacy Cart (Demo)</h1>
            {cart.length === 0 ? (
              <p>Your sample cart is empty. <button type="button" onClick={() => navigate('products')} style={{ color: cfg.theme.primary, fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer' }}>Browse Medicines</button></p>
            ) : (
              <>
                {cart.map((it) => (
                  <div key={`${it.product.id}-${it.selectedVariantName}`} style={{ padding: '12px 0', borderBottom: `1px solid ${cfg.theme.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                    <div>
                      <div style={{ fontWeight: 800 }}>{it.selectedVariantName}</div>
                      <div style={{ fontSize: '0.78rem', color: cfg.theme.muted }}>
                        ₹{it.unitPriceInr} × {it.qty} · {it.product.rxRequired ? 'Rx Required' : 'OTC Safe'}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <button type="button" onClick={() => setCart((p) => p.map((x) => x.selectedVariantName === it.selectedVariantName ? { ...x, qty: Math.max(1, x.qty - 1) } : x))} style={{ padding: '4px 10px', borderRadius: 6, border: `1px solid ${cfg.theme.border}`, cursor: 'pointer' }}>−</button>
                      <strong>{it.qty}</strong>
                      <button type="button" onClick={() => setCart((p) => p.map((x) => x.selectedVariantName === it.selectedVariantName ? { ...x, qty: x.qty + 1 } : x))} style={{ padding: '4px 10px', borderRadius: 6, border: `1px solid ${cfg.theme.border}`, cursor: 'pointer' }}>+</button>
                      <button type="button" onClick={() => setCart((p) => p.filter((x) => x.selectedVariantName !== it.selectedVariantName))} style={{ padding: '4px 10px', borderRadius: 6, border: 'none', background: '#FEE2E2', color: '#991B1B', fontWeight: 700, cursor: 'pointer' }}>Remove</button>
                    </div>
                  </div>
                ))}
                {cfg.specialFeature === 'store-stock-rewards' && (
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12, fontSize: '0.84rem', fontWeight: 700 }}>
                    <input type="checkbox" checked={useRewardPoints} onChange={(e) => setUseRewardPoints(e.target.checked)} />
                    Redeem ₹100 Sample HealthPoints Balance (Demo)
                  </label>
                )}
                <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>Total: ₹{finalTotalInr} <span style={{ fontSize: '0.78rem', color: cfg.theme.muted }}>(Sample INR)</span></div>
                  <button type="button" onClick={() => navigate('checkout')} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '10px 18px', fontWeight: 700, cursor: 'pointer' }}>Proceed to Checkout →</button>
                </div>
              </>
            )}
          </div>
        );

      case 'checkout': {
        const blockedByRxSafety = hasRxInCart && (!rxFileName || !pharmacistApproved);
        return (
          <div style={{ ...cardStyle, padding: 24, maxWidth: 820, margin: '0 auto' }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 8px' }}>Checkout (Simulated Demo — No Real Payment)</h1>
            {blockedByRxSafety ? (
              <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', color: '#991B1B', padding: 16, borderRadius: 10 }}>
                <strong>SAFETY CHECKOUT GATE:</strong> Your cart includes prescription medicine(s). Upload a valid prescription AND complete Pharmacist Approval before placing an order.
                <div style={{ marginTop: 10 }}>
                  <button type="button" onClick={() => navigate('upload-rx')} style={{ background: '#DC2626', color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>Go to Upload Prescription & Approval →</button>
                </div>
              </div>
            ) : (
              <div>
                <p style={{ fontSize: '0.86rem', color: cfg.theme.muted }}>
                  Payable Total: <strong>₹{finalTotalInr}</strong> · {hasRxInCart ? `Rx Verified (${rxFileName})` : 'OTC Only Basket'}
                </p>
                <button
                  type="button"
                  onClick={() => setOrderPlacedId(`ORD-DEMO-${Math.floor(1000 + Math.random() * 9000)}`)}
                  style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '11px 20px', fontWeight: 800, cursor: 'pointer' }}
                >
                  Place Simulated Order (No Real Payment)
                </button>
                {orderPlacedId && (
                  <div style={{ marginTop: 14, background: '#ECFDF5', color: '#065F46', padding: 12, borderRadius: 8, fontWeight: 700, fontSize: '0.85rem' }}>
                    Demo Order Placed: {orderPlacedId}! <button type="button" onClick={() => { setTrackOrderInput(orderPlacedId); navigate('tracking'); }} style={{ background: 'none', border: 'none', color: cfg.theme.primary, fontWeight: 800, textDecoration: 'underline', cursor: 'pointer' }}>Track Order →</button>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      }

      case 'tracking':
        return (
          <div style={{ ...cardStyle, overflow: 'hidden', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            <div>{renderSlotMedia(imgs.delivery, 'Order Tracking Dispatch', 260)}</div>
            <div style={{ padding: 24 }}>
              <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 8px' }}>Order Tracking (Demo)</h1>
              <input type="text" value={trackOrderInput} onChange={(e) => setTrackOrderInput(e.target.value)} style={{ padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, marginBottom: 12 }} />
              <ol style={{ paddingLeft: 18, lineHeight: 1.9, fontSize: '0.86rem' }}>
                <li>✓ Order Received ({trackOrderInput})</li>
                <li>✓ Pharmacist Verification Cleared (Sample)</li>
                <li>✓ Sealed Tamper-Proof Pouch Packed</li>
                <li>→ Out for Simulated Courier Delivery</li>
              </ol>
            </div>
          </div>
        );

      case 'account':
        return (
          <div style={{ ...cardStyle, padding: 24 }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 6px' }}>My Account & Medical Records (Sample Demo)</h1>
            <p style={{ fontSize: '0.84rem', color: cfg.theme.muted }}>Account: Nikhil V. (Sample Account) · Uploaded Rx: {rxFileName || 'None attached yet'} · Past Demo Order: {orderPlacedId || 'ORD-DEMO-9042'}</p>
            {cfg.specialFeature === 'pill-reminders-refill' || cfg.specialFeature === 'monthly-scheduler' ? renderSpecialFeature() : null}
          </div>
        );

      case 'lab-tests':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ ...cardStyle, overflow: 'hidden', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
              <div>{renderSlotMedia(imgs.lab, 'Pathology Lab Tests', 220)}</div>
              <div style={{ padding: 22 }}>
                <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 6px' }}>Diagnostic Lab Tests (Sample INR)</h1>
                <p style={{ color: cfg.theme.muted, fontSize: '0.86rem' }}>Home blood sample collection with digital PDF report previews.</p>
                {labBookedMsg && <div style={{ background: '#ECFDF5', color: '#065F46', padding: 10, borderRadius: 8, fontSize: '0.82rem', fontWeight: 700 }}>{labBookedMsg}</div>}
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 14 }}>
              {cfg.labTests.map((lt) => (
                <div key={lt.id} style={{ ...cardStyle, padding: 18 }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.primary }}>{lt.parameters} PARAMETERS · {lt.turnaround}</div>
                  <h2 style={{ margin: '6px 0', fontSize: '1.05rem' }}>{lt.name}</h2>
                  <div style={{ fontSize: '1.35rem', fontWeight: 800, color: cfg.theme.primary, marginBottom: 10 }}>₹{lt.priceInr}</div>
                  <button type="button" onClick={() => setLabBookedMsg(`Demo Lab Slot Booked: ${lt.name} (${lt.fasting}).`)} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>Book Home Sample (Demo)</button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'consult':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ ...cardStyle, overflow: 'hidden', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
              <div>{renderSlotMedia(imgs.doctor, 'Online Physician Tele-Consult', 230)}</div>
              <div style={{ padding: 24 }}>
                <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 8px' }}>Online Doctor Consultation (Demo)</h1>
                <p style={{ fontSize: '0.86rem', color: cfg.theme.muted }}>Connect with licensed physicians for sample evaluations. Zero dosing advice is generated outside licensed consultation.</p>
                <button type="button" onClick={() => { setERxGenerated(true); setRxFileName('Sample_Consult_eRx_2026.pdf'); setPharmacistApproved(true); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '10px 16px', fontWeight: 700, cursor: 'pointer' }}>
                  Simulate Tele-Consult & Issue Sample e-Rx
                </button>
                {eRxGenerated && <div style={{ marginTop: 10, color: '#065F46', fontSize: '0.82rem', fontWeight: 700 }}>Sample e-Prescription Issued Locally! Ready for Checkout.</div>}
              </div>
            </div>
          </div>
        );

      case 'offers':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>Pharmacy Offers & Coupons (Sample)</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
              {cfg.offers.map((o) => (
                <div key={o.code} style={{ ...cardStyle, padding: 18 }}>
                  <div style={{ fontFamily: 'monospace', fontWeight: 800, color: cfg.theme.primary }}>{o.code}</div>
                  <h2 style={{ margin: '4px 0', fontSize: '1.08rem' }}>{o.title}</h2>
                  <p style={{ fontSize: '0.82rem', color: cfg.theme.muted }}>{o.desc}</p>
                  <button type="button" onClick={() => { setPromoApplied(o.code); navigate('cart'); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '7px 14px', fontWeight: 700, cursor: 'pointer' }}>Apply Code (Demo)</button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'stores':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: 0 }}>Store Locator & Click-and-Pick Counters</h1>
            {cfg.specialFeature === 'store-stock-rewards' && renderSpecialFeature()}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 14 }}>
              {cfg.stores.map((st) => (
                <div key={st.id} style={{ ...cardStyle, padding: 16 }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.theme.primary }}>{st.pickupWindow}</div>
                  <h2 style={{ margin: '4px 0 6px', fontSize: '1rem' }}>{st.name}</h2>
                  <div style={{ fontSize: '0.82rem', color: cfg.theme.muted }}>{st.address}</div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, marginTop: 6 }}>{st.phone} · {st.hours}</div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'help':
        return (
          <div style={{ ...cardStyle, padding: 24, maxWidth: 820, margin: '0 auto' }}>
            <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 8px' }}>Help, Records & Contact</h1>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
              <button type="button" onClick={() => navigate('account')} style={{ background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>Open My Account & Records</button>
              <button type="button" onClick={() => navigate('tracking')} style={{ background: cfg.theme.bg, border: `1px solid ${cfg.theme.border}`, borderRadius: 8, padding: '8px 14px', fontWeight: 700, cursor: 'pointer' }}>Order Tracking</button>
            </div>
            <button type="button" onClick={() => setHelpSent(true)} style={{ background: cfg.theme.primary, color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '9px 16px', fontWeight: 700, cursor: 'pointer' }}>Request Pharmacist Callback (Demo)</button>
            {helpSent && <div style={{ marginTop: 10, color: '#065F46', fontSize: '0.83rem', fontWeight: 700 }}>Demo callback logged locally — no real patient data collected.</div>}
          </div>
        );

      case 'home':
      default:
        return renderHome();
    }
  };

  return (
    <NavigationShell
      navMode={doc.navMode}
      brandName={cfg.brandName}
      logoIcon={doc.logoIcon}
      navItems={navItems}
      ctaLabel="Upload Rx"
      activeNavId={page}
      onNavigate={(id) => navigate(NAV_MAP[id] || (id as PharmacyPageId) || 'home')}
    >
      <style>{`.ph-hero h1 { color: ${cfg.theme.heroText} !important; }`}</style>
      <div style={{ fontFamily: cfg.theme.bodyFont, background: cfg.theme.bg, color: cfg.theme.text, minHeight: '100vh' }}>
        {/* Top Safety & Search Utility Strip */}
        <div style={{ background: cfg.theme.primary, color: '#FFFFFF', padding: '8px 20px', fontSize: '0.78rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <strong>Pharmacist Desk: {cfg.helpline}</strong>
            <span>· Sample Fictional Medicines · Ask Doctor/Pharmacist</span>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search medicines or compositions..."
              style={{ padding: '5px 10px', borderRadius: 6, border: 'none', fontSize: '0.78rem', color: '#0F172A' }}
            />
            <button type="button" onClick={() => navigate('account')} style={{ background: 'rgba(255,255,255,0.18)', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '5px 10px', fontSize: '0.74rem', fontWeight: 700, cursor: 'pointer' }}>Account</button>
            <button type="button" onClick={() => navigate('tracking')} style={{ background: 'rgba(255,255,255,0.18)', color: '#FFFFFF', border: 'none', borderRadius: 6, padding: '5px 10px', fontSize: '0.74rem', fontWeight: 700, cursor: 'pointer' }}>Track</button>
          </div>
        </div>

        {/* Breadcrumbs */}
        {page !== 'home' && (
          <div style={{ background: cfg.theme.surface, borderBottom: `1px solid ${cfg.theme.border}`, padding: '8px 24px', fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <button type="button" onClick={() => navigate('home')} style={{ background: 'none', border: 'none', color: cfg.theme.primary, fontWeight: 700, cursor: 'pointer', padding: 0 }}>{cfg.brandName}</button>
              <span style={{ margin: '0 8px' }}>/</span>
              <strong>{page}</strong>
            </div>
            <span style={{ fontSize: '0.74rem', color: cfg.theme.muted }}>Demo Online Pharmacy · No real patient or card data collected</span>
          </div>
        )}

        <main style={{ maxWidth: 1180, margin: '0 auto', padding: '24px 20px' }}>{renderPage()}</main>

        {/* 14-Page Footer */}
        <footer style={{ background: '#0F172A', color: '#CBD5E1', padding: '28px 20px', marginTop: 28 }}>
          <div style={{ maxWidth: 1180, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 18 }}>
            <div>
              <div style={{ fontWeight: 800, color: '#FFFFFF', marginBottom: 6 }}>{cfg.brandName}</div>
              <div style={{ fontSize: '0.76rem', color: '#94A3B8' }}>{cfg.tagline}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {(['home', 'categories', 'products', 'product-detail', 'upload-rx', 'cart', 'checkout'] as PharmacyPageId[]).map((pid) => (
                <button key={`pf1-${pid}`} type="button" onClick={() => navigate(pid)} style={{ background: 'none', border: 'none', color: '#CBD5E1', textAlign: 'left', padding: 0, fontSize: '0.79rem', cursor: 'pointer' }}>{pid}</button>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {(['tracking', 'account', 'lab-tests', 'consult', 'offers', 'stores', 'help'] as PharmacyPageId[]).map((pid) => (
                <button key={`pf2-${pid}`} type="button" onClick={() => navigate(pid)} style={{ background: 'none', border: 'none', color: '#CBD5E1', textAlign: 'left', padding: 0, fontSize: '0.79rem', cursor: 'pointer' }}>{pid}</button>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </NavigationShell>
  );
};
