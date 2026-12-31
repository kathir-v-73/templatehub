import React, { useEffect, useState } from 'react';
import { EcomProduct, EcomTemplateConfig } from './ecomTypes';

interface Props {
  cfg: EcomTemplateConfig;
  products: EcomProduct[];
  onAddToCart: (product: EcomProduct, variant?: string) => void;
  onSelectProduct: (product: EcomProduct) => void;
  onToast: (msg: string) => void;
}

export const EcomUniqueFeatures: React.FC<Props> = ({ cfg, products, onAddToCart, onSelectProduct, onToast }) => {
  const { kind, title, subtitle } = cfg.uniqueFeature;
  const p0 = products[0];
  const p1 = products[1] || products[0];
  const p2 = products[2] || products[0];

  const boxStyle: React.CSSProperties = {
    background: cfg.theme.surface,
    border: `1px solid ${cfg.theme.border}`,
    borderRadius: cfg.theme.radius,
    padding: 20,
    display: 'grid',
    gap: 14,
  };

  // Shared interactive states across unique tools
  const [heightCm, setHeightCm] = useState(172);
  const [weightKg, setWeightKg] = useState(68);
  const [fitPref, setFitPref] = useState<'Tailored' | 'Regular' | 'Relaxed'>('Regular');

  const [topIdx, setTopIdx] = useState(0);
  const [btmIdx, setBtmIdx] = useState(1);

  const [quickProd, setQuickProd] = useState<EcomProduct | null>(null);
  const [quickColor, setQuickColor] = useState<string>('');
  const [quickSize, setQuickSize] = useState<string>('');

  const [dropSecs, setDropSecs] = useState(43200);
  const [notifyEmail, setNotifyEmail] = useState('');

  const [quizStep, setQuizStep] = useState<'Minimal' | 'Street' | 'Classic'>('Minimal');

  const [cmpIds, setCmpIds] = useState<string[]>([p0.id, p1.id]);
  const [maxPriceFilter, setMaxPriceFilter] = useState(120000);
  const [compatHost, setCompatHost] = useState('AeroBook 14 USB-C PD 3.1');
  const [compatAcc, setCompatAcc] = useState('140W GaN Desk Hub');
  const [emiMonths, setEmiMonths] = useState(12);
  const [serialNum, setSerialNum] = useState('');
  const [warrantyDone, setWarrantyDone] = useState<string | null>(null);

  const [subFreq, setSubFreq] = useState<'Weekly' | 'Bi-Weekly' | 'Monthly'>('Weekly');
  const [subPaused, setSubPaused] = useState(false);
  const [slotPicked, setSlotPicked] = useState('Tomorrow · 07:00 – 09:00 AM');
  const [selectedFarm, setSelectedFarm] = useState(0);

  const [roomW, setRoomW] = useState(320);
  const [doorW, setDoorW] = useState(85);
  const [woodFinish, setWoodFinish] = useState<'Natural Oak' | 'Smoked Walnut' | 'Ebony Ash'>('Natural Oak');
  const [fabricTone, setFabricTone] = useState<'Oatmeal Linen' | 'Moss Boucle' | 'Charcoal Wool'>('Oatmeal Linen');
  const [assemblyDate, setAssemblyDate] = useState('2027-01-10');
  const [assemblyBooked, setAssemblyBooked] = useState<string | null>(null);

  const [skinType, setSkinType] = useState<'Oily' | 'Dry' | 'Sensitive' | 'Combination'>('Combination');
  const [undertone, setUndertone] = useState<'Warm' | 'Cool' | 'Neutral'>('Neutral');
  const [shadeDepth, setShadeDepth] = useState<'Light' | 'Medium' | 'Deep'>('Medium');
  const [activeIng, setActiveIng] = useState(0);
  const [refillDays, setRefillDays] = useState(45);
  const [refills, setRefills] = useState<string[]>(['10% Niacinamide Serum · Every 45 days']);

  useEffect(() => {
    if (kind !== 'fashion-drop-countdown') return;
    const t = setInterval(() => setDropSecs((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [kind]);

  const header = (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
      <div>
        <span style={{ fontSize: 12, fontWeight: 800, color: cfg.theme.primary, textTransform: 'uppercase' }}>
          Signature Feature · {cfg.uniqueFeature.navLabel}
        </span>
        <h1 style={{ margin: '4px 0', fontFamily: cfg.theme.headingFont, fontSize: 'clamp(1.35rem, 2.5vw, 1.9rem)' }}>{title}</h1>
        <p style={{ margin: 0, color: cfg.theme.muted, fontSize: 14 }}>{subtitle}</p>
      </div>
      <img src={cfg.images.feature} alt={title} loading="lazy" style={{ width: 120, height: 78, objectFit: 'cover', borderRadius: 10 }} />
    </div>
  );

  // 1. FASHION
  if (kind === 'fashion-size-finder') {
    const score = weightKg + (heightCm - 150) * 0.4 + (fitPref === 'Relaxed' ? 6 : fitPref === 'Tailored' ? -4 : 0);
    const rec = score < 70 ? 'S' : score < 84 ? 'M' : score < 98 ? 'L' : 'XL';
    return (
      <div style={boxStyle}>
        {header}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
          <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>
            Height (cm)
            <input type="number" className="ec-input" value={heightCm} onChange={(e) => setHeightCm(Math.max(120, Number(e.target.value) || 120))} style={{ border: `1px solid ${cfg.theme.border}` }} />
          </label>
          <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>
            Weight (kg)
            <input type="number" className="ec-input" value={weightKg} onChange={(e) => setWeightKg(Math.max(35, Number(e.target.value) || 35))} style={{ border: `1px solid ${cfg.theme.border}` }} />
          </label>
          <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>
            Fit Preference
            <select className="ec-select" value={fitPref} onChange={(e) => setFitPref(e.target.value as any)} style={{ border: `1px solid ${cfg.theme.border}` }}>
              <option value="Tailored">Tailored</option>
              <option value="Regular">Regular</option>
              <option value="Relaxed">Relaxed</option>
            </select>
          </label>
        </div>
        <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>Recommended Atelier Size: <strong style={{ fontSize: 20, color: cfg.theme.primary }}>{rec}</strong> ({fitPref} drape)</div>
          <button type="button" className="ec-btn" onClick={() => onAddToCart(p0, rec)} style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>
            Add {p0.title} ({rec}) to Cart
          </button>
        </div>
      </div>
    );
  }

  if (kind === 'fashion-outfit-builder') {
    const a = products[topIdx % products.length];
    const b = products[btmIdx % products.length];
    return (
      <div style={boxStyle}>
        {header}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
          <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>
            Top / Layer
            <select className="ec-select" value={topIdx} onChange={(e) => setTopIdx(Number(e.target.value))} style={{ border: `1px solid ${cfg.theme.border}` }}>
              {products.map((p, i) => <option key={p.id} value={i}>{p.title} (₹{p.price})</option>)}
            </select>
          </label>
          <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>
            Bottom / Footwear
            <select className="ec-select" value={btmIdx} onChange={(e) => setBtmIdx(Number(e.target.value))} style={{ border: `1px solid ${cfg.theme.border}` }}>
              {products.map((p, i) => <option key={p.id} value={i}>{p.title} (₹{p.price})</option>)}
            </select>
          </label>
        </div>
        <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <strong>Outfit Total: ₹{(a.price + b.price).toLocaleString('en-IN')}</strong>
          <button
            type="button"
            className="ec-btn"
            onClick={() => { onAddToCart(a); onAddToCart(b); onToast('Added 2-piece outfit to Cart.'); }}
            style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}
          >
            Add Complete Outfit to Cart
          </button>
        </div>
      </div>
    );
  }

  if (kind === 'fashion-quick-view') {
    return (
      <div style={boxStyle}>
        {header}
        <div className="ec-grid-products">
          {products.map((p) => (
            <div key={p.id} style={{ padding: 12, borderRadius: 10, border: `1px solid ${cfg.theme.border}`, display: 'grid', gap: 8 }}>
              <img src={p.imageUrl || cfg.images[p.imageKey]} alt={p.title} loading="lazy" style={{ width: '100%', height: 130, objectFit: 'cover', borderRadius: 8 }} />
              <strong>{p.title}</strong>
              {p.colors && p.colors.length > 0 && (
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  {p.colors.map((c) => (
                    <span key={c.name} title={c.name} style={{ width: 14, height: 14, borderRadius: '50%', background: c.hex, border: '1px solid rgba(0,0,0,0.2)' }} />
                  ))}
                </div>
              )}
              <span style={{ color: cfg.theme.primary, fontWeight: 700 }}>₹{p.price.toLocaleString('en-IN')}</span>
              <button
                type="button"
                className="ec-btn"
                onClick={() => {
                  setQuickProd(p);
                  setQuickColor(p.colors?.[0]?.name || '');
                  setQuickSize(p.variants[0] || '');
                }}
                style={{ background: cfg.theme.surfaceAlt, color: cfg.theme.text, borderRadius: 8 }}
              >
                Quick View
              </button>
            </div>
          ))}
        </div>
        {quickProd && (
          <div className="ec-sheet-backdrop" onClick={() => setQuickProd(null)}>
            <div className="ec-sheet-card" style={{ background: cfg.theme.surface, color: cfg.theme.text, display: 'grid', gap: 12 }} onClick={(e) => e.stopPropagation()}>
              <img src={quickProd.imageUrl || cfg.images[quickProd.imageKey]} alt={quickProd.title} style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: 10 }} />
              <h3 style={{ margin: 0 }}>{quickProd.title}</h3>
              <p style={{ margin: 0 }}>{quickProd.description}</p>
              <p style={{ margin: 0 }}><strong>₹{quickProd.price.toLocaleString('en-IN')}</strong> · Stock: {quickProd.stock}</p>
              {quickProd.colors && quickProd.colors.length > 0 && (
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>Colour: {quickColor}</div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {quickProd.colors.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        aria-label={`Select colour ${c.name}`}
                        onClick={() => setQuickColor(c.name)}
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: '50%',
                          background: c.hex,
                          border: quickColor === c.name ? `3px solid ${cfg.theme.primary}` : '1px solid rgba(0,0,0,0.25)',
                          cursor: 'pointer',
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {quickProd.variants.map((v) => (
                  <button
                    key={v}
                    type="button"
                    className="ec-btn"
                    onClick={() => setQuickSize(v)}
                    style={{ background: quickSize === v ? cfg.theme.primary : cfg.theme.surfaceAlt, color: quickSize === v ? '#FFFFFF' : cfg.theme.text, borderRadius: 8 }}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="ec-btn"
                  onClick={() => {
                    const variantLabel = quickColor ? `${quickSize || quickProd.variants[0]} · ${quickColor}` : (quickSize || quickProd.variants[0]);
                    onAddToCart(quickProd, variantLabel);
                    setQuickProd(null);
                  }}
                  style={{ background: cfg.theme.primary, color: '#FFFFFF' }}
                >
                  Add to Cart
                </button>
                <button type="button" className="ec-btn" onClick={() => setQuickProd(null)} style={{ border: `1px solid ${cfg.theme.border}` }}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (kind === 'fashion-drop-countdown') {
    const hrs = Math.floor(dropSecs / 3600);
    const mins = Math.floor((dropSecs % 3600) / 60);
    const secs = dropSecs % 60;
    return (
      <div style={boxStyle}>
        {header}
        <div style={{ padding: 18, borderRadius: 12, background: cfg.theme.heroBg, color: cfg.theme.heroText, textAlign: 'center' }}>
          <div style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase' }}>Capsule 09 Limited Drop</div>
          <div style={{ fontSize: 32, fontWeight: 900, letterSpacing: '0.06em', margin: '8px 0' }}>
            {String(hrs).padStart(2, '0')}h : {String(mins).padStart(2, '0')}m : {String(secs).padStart(2, '0')}s
          </div>
          <div style={{ display: 'flex', gap: 8, maxWidth: 420, margin: '12px auto 0' }}>
            <input type="email" className="ec-input" placeholder="Email for early drop link..." value={notifyEmail} onChange={(e) => setNotifyEmail(e.target.value)} />
            <button type="button" className="ec-btn" onClick={() => { if (!notifyEmail.includes('@')) return onToast('Enter valid email.'); onToast(`Added ${notifyEmail} to Drop Waitlist.`); setNotifyEmail(''); }} style={{ background: cfg.theme.accent, color: '#111827' }}>
              Notify Me
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'fashion-style-quiz') {
    const pick = quizStep === 'Minimal' ? p0 : quizStep === 'Street' ? p1 : p2;
    return (
      <div style={boxStyle}>
        {header}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(['Minimal', 'Street', 'Classic'] as const).map((s) => (
            <button key={s} type="button" className="ec-btn" onClick={() => setQuizStep(s)} style={{ background: quizStep === s ? cfg.theme.primary : cfg.theme.surfaceAlt, color: quizStep === s ? '#FFFFFF' : cfg.theme.text }}>
              {s} Aesthetic
            </button>
          ))}
        </div>
        <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>Matched Piece for <strong>{quizStep}</strong>: <strong>{pick.title}</strong> (₹{pick.price.toLocaleString('en-IN')})</div>
          <button type="button" className="ec-btn" onClick={() => onSelectProduct(pick)} style={{ background: cfg.theme.primary, color: '#FFFFFF' }}>View Piece</button>
        </div>
      </div>
    );
  }

  // 2. ELECTRONICS
  if (kind === 'elec-compare') {
    const selected = products.filter((p) => cmpIds.includes(p.id));
    return (
      <div style={boxStyle}>
        {header}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {products.map((p) => {
            const on = cmpIds.includes(p.id);
            return (
              <button key={p.id} type="button" className="ec-btn" onClick={() => setCmpIds(on ? cmpIds.filter((x) => x !== p.id) : [...cmpIds, p.id].slice(-3))} style={{ background: on ? cfg.theme.primary : cfg.theme.surfaceAlt, color: on ? '#FFFFFF' : cfg.theme.text }}>
                {on ? '✓ ' : '+ '}{p.title}
              </button>
            );
          })}
        </div>
        <table className="ec-resp-table">
          <thead><tr><th style={{ padding: 8 }}>Device</th><th style={{ padding: 8 }}>Price</th><th style={{ padding: 8 }}>Specs</th><th style={{ padding: 8 }}>Stock</th></tr></thead>
          <tbody>
            {selected.map((p) => (
              <tr key={p.id}>
                <td data-label="Device" style={{ padding: 8, fontWeight: 700 }}>{p.title}</td>
                <td data-label="Price" style={{ padding: 8 }}>₹{p.price.toLocaleString('en-IN')}</td>
                <td data-label="Specs" style={{ padding: 8 }}>{p.specs.join(' · ')}</td>
                <td data-label="Stock" style={{ padding: 8 }}>{p.stock} units</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (kind === 'elec-spec-filters') {
    const filtered = products.filter((p) => p.price <= maxPriceFilter);
    return (
      <div style={boxStyle}>
        {header}
        <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>
          Max Budget: ₹{maxPriceFilter.toLocaleString('en-IN')}
          <input type="range" min={2000} max={150000} step={1000} value={maxPriceFilter} onChange={(e) => setMaxPriceFilter(Number(e.target.value))} />
        </label>
        <div style={{ display: 'grid', gap: 8 }}>
          {filtered.map((p) => (
            <div key={p.id} style={{ padding: 10, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
              <span><strong>{p.title}</strong> · {p.specs[0]}</span>
              <button type="button" className="ec-btn" onClick={() => onAddToCart(p)} style={{ background: cfg.theme.primary, color: '#FFFFFF' }}>₹{p.price.toLocaleString('en-IN')} · Add</button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'elec-compatibility') {
    return (
      <div style={boxStyle}>
        {header}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
          <select className="ec-select" value={compatHost} onChange={(e) => setCompatHost(e.target.value)} style={{ border: `1px solid ${cfg.theme.border}` }}>
            <option>AeroBook 14 USB-C PD 3.1</option>
            <option>SonicForm Desktop DAC (USB-A / C)</option>
            <option>PulseGear Watch Magnetic Dock</option>
          </select>
          <select className="ec-select" value={compatAcc} onChange={(e) => setCompatAcc(e.target.value)} style={{ border: `1px solid ${cfg.theme.border}` }}>
            <option>140W GaN Desk Hub</option>
            <option>Thunderbolt 4 NVMe Dock</option>
            <option>Braided OFC Balanced Cable</option>
          </select>
        </div>
        <div style={{ padding: 14, borderRadius: 10, background: '#DCFCE7', color: '#166534', fontWeight: 700 }}>
          ✓ Verified Compatible: {compatHost} pairs with {compatAcc} via universal USB-C PD 3.1 / DisplayPort Alt-Mode.
        </div>
      </div>
    );
  }

  if (kind === 'elec-emi-calc') {
    const r = 12 / 1200;
    const emi = (p0.price * r * Math.pow(1 + r, emiMonths)) / (Math.pow(1 + r, emiMonths) - 1);
    return (
      <div style={boxStyle}>
        {header}
        <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>
          Tenure (Months) for {p0.title} (₹{p0.price.toLocaleString('en-IN')})
          <select className="ec-select" value={emiMonths} onChange={(e) => setEmiMonths(Number(e.target.value))} style={{ border: `1px solid ${cfg.theme.border}` }}>
            <option value={6}>6 Months</option>
            <option value={12}>12 Months</option>
            <option value={18}>18 Months</option>
          </select>
        </label>
        <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
          Estimated Sample Monthly EMI (12% p.a.): <strong>₹{emi.toFixed(2)}/mo</strong> (Demo estimate only)
        </div>
      </div>
    );
  }

  if (kind === 'elec-warranty-reg') {
    return (
      <div style={boxStyle}>
        {header}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input type="text" className="ec-input" placeholder="Enter device serial (e.g. SN-VE-90412)" value={serialNum} onChange={(e) => setSerialNum(e.target.value)} style={{ flex: 1, minWidth: 200, border: `1px solid ${cfg.theme.border}` }} />
          <button type="button" className="ec-btn" onClick={() => { if (serialNum.trim().length < 5) return onToast('Enter valid serial number.'); setWarrantyDone(`Warranty Active until Dec 2028 for ${serialNum.trim()} (Demo)`); }} style={{ background: cfg.theme.primary, color: '#FFFFFF' }}>
            Register Hardware
          </button>
        </div>
        {warrantyDone && <div role="status" style={{ padding: 12, borderRadius: 8, background: '#DCFCE7', color: '#166534', fontWeight: 700 }}>{warrantyDone}</div>}
      </div>
    );
  }

  // 3. GROCERY
  if (kind === 'groc-subscription') {
    return (
      <div style={boxStyle}>
        {header}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(['Weekly', 'Bi-Weekly', 'Monthly'] as const).map((f) => (
            <button key={f} type="button" className="ec-btn" onClick={() => setSubFreq(f)} style={{ background: subFreq === f ? cfg.theme.primary : cfg.theme.surfaceAlt, color: subFreq === f ? '#FFFFFF' : cfg.theme.text }}>
              {f} Harvest Box
            </button>
          ))}
          <button type="button" className="ec-btn" onClick={() => setSubPaused((v) => !v)} style={{ border: `1px solid ${cfg.theme.border}` }}>
            {subPaused ? 'Resume Subscription' : 'Pause Next Delivery'}
          </button>
        </div>
        <div style={{ padding: 12, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
          Active Plan: <strong>{subFreq}</strong> · Status: <strong>{subPaused ? 'Paused (Demo)' : 'Active · 10% Subscriber Savings'}</strong>
        </div>
      </div>
    );
  }

  if (kind === 'groc-delivery-slots') {
    const slots = ['Today · 05:00 – 07:00 PM', 'Tomorrow · 07:00 – 09:00 AM', 'Tomorrow · 11:00 AM – 01:00 PM'];
    return (
      <div style={boxStyle}>
        {header}
        <div style={{ display: 'grid', gap: 8 }}>
          {slots.map((s) => (
            <button key={s} type="button" className="ec-btn" onClick={() => { setSlotPicked(s); onToast(`Reserved slot: ${s}`); }} style={{ justifyContent: 'space-between', background: slotPicked === s ? cfg.theme.primary : cfg.theme.surfaceAlt, color: slotPicked === s ? '#FFFFFF' : cfg.theme.text }}>
              <span>{s}</span><span>{slotPicked === s ? 'Selected' : 'Pick Slot'}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'groc-recipe-cart') {
    return (
      <div style={boxStyle}>
        {header}
        <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div><strong>Slow-Simmered Heirloom Marinara</strong> — Requires: {p0.title}, {p1.title}, {p2.title}</div>
          <button type="button" className="ec-btn" onClick={() => { onAddToCart(p0); onAddToCart(p1); onAddToCart(p2); onToast('All 3 recipe ingredients added to Cart!'); }} style={{ background: cfg.theme.primary, color: '#FFFFFF' }}>
            Add Recipe Ingredients to Cart
          </button>
        </div>
      </div>
    );
  }

  if (kind === 'groc-farm-source') {
    const farms = [
      { farm: 'Cauvery Valley Organic Collective', lot: 'LOT-CV-208', harvest: '24 hrs ago', cert: 'NPOP Organic Certified (Sample)' },
      { farm: 'Nilgiri High-Grown Estate', lot: 'LOT-NH-114', harvest: '48 hrs ago', cert: 'Rainforest Regenerative (Sample)' },
    ];
    const f = farms[selectedFarm];
    return (
      <div style={boxStyle}>
        {header}
        <div style={{ display: 'flex', gap: 8 }}>
          {farms.map((fm, i) => <button key={fm.lot} type="button" className="ec-btn" onClick={() => setSelectedFarm(i)} style={{ background: selectedFarm === i ? cfg.theme.primary : cfg.theme.surfaceAlt, color: selectedFarm === i ? '#FFFFFF' : cfg.theme.text }}>{fm.farm}</button>)}
        </div>
        <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
          <strong>{f.farm}</strong> · Batch {f.lot} · Harvested {f.harvest} · {f.cert}
        </div>
      </div>
    );
  }

  if (kind === 'groc-quick-reorder') {
    return (
      <div style={boxStyle}>
        {header}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt, flexWrap: 'wrap', gap: 10 }}>
          <span><strong>Weekly Staples Basket:</strong> {p0.title} + {p1.title}</span>
          <button type="button" className="ec-btn" onClick={() => { onAddToCart(p0); onAddToCart(p1); onToast('1-Tap Reorder added to Cart.'); }} style={{ background: cfg.theme.primary, color: '#FFFFFF' }}>
            1-Tap Reorder Basket
          </button>
        </div>
      </div>
    );
  }

  // 4. FURNITURE
  if (kind === 'furn-room-fit') {
    const fits = roomW >= 240 && doorW >= 75;
    return (
      <div style={boxStyle}>
        {header}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
          <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>Room Wall Width (cm)<input type="number" className="ec-input" value={roomW} onChange={(e) => setRoomW(Number(e.target.value) || 0)} style={{ border: `1px solid ${cfg.theme.border}` }} /></label>
          <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>Doorway Width (cm)<input type="number" className="ec-input" value={doorW} onChange={(e) => setDoorW(Number(e.target.value) || 0)} style={{ border: `1px solid ${cfg.theme.border}` }} /></label>
        </div>
        <div style={{ padding: 12, borderRadius: 10, background: fits ? '#DCFCE7' : '#FEE2E2', color: fits ? '#166534' : '#991B1B', fontWeight: 700 }}>
          {fits ? `✓ Fits Comfortably: 220cm sofa clears your ${doorW}cm doorway and ${roomW}cm wall.` : '⚠ Tight Fit: Check elevator/stairwell clearance before ordering.'}
        </div>
      </div>
    );
  }

  if (kind === 'furn-configurator') {
    return (
      <div style={boxStyle}>
        {header}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(['Natural Oak', 'Smoked Walnut', 'Ebony Ash'] as const).map((w) => (
            <button key={w} type="button" className="ec-btn" onClick={() => setWoodFinish(w)} style={{ background: woodFinish === w ? cfg.theme.primary : cfg.theme.surfaceAlt, color: woodFinish === w ? '#FFFFFF' : cfg.theme.text }}>{w}</button>
          ))}
          {(['Oatmeal Linen', 'Moss Boucle', 'Charcoal Wool'] as const).map((f) => (
            <button key={f} type="button" className="ec-btn" onClick={() => setFabricTone(f)} style={{ background: fabricTone === f ? cfg.theme.accent : cfg.theme.surfaceAlt, color: fabricTone === f ? '#FFFFFF' : cfg.theme.text }}>{f}</button>
          ))}
        </div>
        <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <span>Custom Build: <strong>{woodFinish}</strong> + <strong>{fabricTone}</strong></span>
          <button type="button" className="ec-btn" onClick={() => onAddToCart(p0, `${woodFinish} / ${fabricTone}`)} style={{ background: cfg.theme.primary, color: '#FFFFFF' }}>Add Custom Build</button>
        </div>
      </div>
    );
  }

  if (kind === 'furn-room-sets') {
    const bundlePrice = Math.round((p0.price + p1.price) * 0.9);
    return (
      <div style={boxStyle}>
        {header}
        <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div><strong>Complete Living Set (10% Bundle Savings):</strong> {p0.title} + {p1.title} = <strong>₹{bundlePrice.toLocaleString('en-IN')}</strong></div>
          <button type="button" className="ec-btn" onClick={() => { onAddToCart(p0); onAddToCart(p1); onToast('Added Living Room Set to Cart.'); }} style={{ background: cfg.theme.primary, color: '#FFFFFF' }}>Add Room Set</button>
        </div>
      </div>
    );
  }

  if (kind === 'furn-assembly-booking') {
    return (
      <div style={boxStyle}>
        {header}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input type="date" className="ec-input" value={assemblyDate} onChange={(e) => setAssemblyDate(e.target.value)} style={{ flex: 1, minWidth: 180, border: `1px solid ${cfg.theme.border}` }} />
          <button type="button" className="ec-btn" onClick={() => setAssemblyBooked(`White-Glove Carpenter Team booked for ${assemblyDate} (Demo)`)} style={{ background: cfg.theme.primary, color: '#FFFFFF' }}>Book Assembly</button>
        </div>
        {assemblyBooked && <div role="status" style={{ padding: 12, borderRadius: 8, background: '#DCFCE7', color: '#166534', fontWeight: 700 }}>{assemblyBooked}</div>}
      </div>
    );
  }

  if (kind === 'furn-dimensions') {
    const dimIdx = Math.min(topIdx, products.length - 1);
    const cur = products[dimIdx];
    const dims = [
      { w: 218, d: 92, h: 78, clear: 75 },
      { w: 180, d: 95, h: 75, clear: 90 },
      { w: 72, d: 78, h: 74, clear: 60 },
      { w: 160, d: 45, h: 62, clear: 65 },
    ][dimIdx % 4];
    return (
      <div style={boxStyle}>
        {header}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {products.map((p, idx) => (
            <button key={p.id} type="button" className="ec-btn" onClick={() => setTopIdx(idx)} style={{ background: dimIdx === idx ? cfg.theme.primary : cfg.theme.surfaceAlt, color: dimIdx === idx ? '#FFFFFF' : cfg.theme.text }}>
              {p.title}
            </button>
          ))}
        </div>
        <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
          <strong>{cur.title} Blueprint:</strong> Width {dims.w} cm · Depth {dims.d} cm · Height {dims.h} cm · Front Clearance {dims.clear} cm.
        </div>
      </div>
    );
  }

  // 5. BEAUTY
  if (kind === 'bty-skin-quiz') {
    return (
      <div style={boxStyle}>
        {header}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(['Oily', 'Dry', 'Sensitive', 'Combination'] as const).map((s) => (
            <button key={s} type="button" className="ec-btn" onClick={() => setSkinType(s)} style={{ background: skinType === s ? cfg.theme.primary : cfg.theme.surfaceAlt, color: skinType === s ? '#FFFFFF' : cfg.theme.text }}>{s}</button>
          ))}
        </div>
        <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <span>Recommended for <strong>{skinType}</strong> skin: <strong>{p0.title}</strong></span>
          <button type="button" className="ec-btn" onClick={() => onAddToCart(p0)} style={{ background: cfg.theme.primary, color: '#FFFFFF' }}>Add Matched Formula</button>
        </div>
      </div>
    );
  }

  if (kind === 'bty-shade-finder') {
    return (
      <div style={boxStyle}>
        {header}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
          <select className="ec-select" value={undertone} onChange={(e) => setUndertone(e.target.value as any)} style={{ border: `1px solid ${cfg.theme.border}` }}>
            <option value="Warm">Warm Undertone</option>
            <option value="Cool">Cool Undertone</option>
            <option value="Neutral">Neutral Undertone</option>
          </select>
          <select className="ec-select" value={shadeDepth} onChange={(e) => setShadeDepth(e.target.value as any)} style={{ border: `1px solid ${cfg.theme.border}` }}>
            <option value="Light">Light</option>
            <option value="Medium">Medium</option>
            <option value="Deep">Deep</option>
          </select>
        </div>
        <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <span>Your Shade Match: <strong>{shadeDepth} {undertone} 03</strong></span>
          <button type="button" className="ec-btn" onClick={() => onAddToCart(p0, `${shadeDepth} ${undertone}`)} style={{ background: cfg.theme.primary, color: '#FFFFFF' }}>Add Shade to Cart</button>
        </div>
      </div>
    );
  }

  if (kind === 'bty-ingredients') {
    const ings = [
      { name: 'Niacinamide 10%', role: 'Visibly refines pores and strengthens skin barrier.' },
      { name: 'Bakuchiol 1%', role: 'Gentle plant-derived retinol alternative for smoother texture.' },
      { name: 'Multi-Weight Hyaluronic', role: 'Multi-depth hydration without stickiness.' },
    ];
    return (
      <div style={boxStyle}>
        {header}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {ings.map((ing, i) => <button key={ing.name} type="button" className="ec-btn" onClick={() => setActiveIng(i)} style={{ background: activeIng === i ? cfg.theme.primary : cfg.theme.surfaceAlt, color: activeIng === i ? '#FFFFFF' : cfg.theme.text }}>{ing.name}</button>)}
        </div>
        <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt }}>{ings[activeIng].role}</div>
      </div>
    );
  }

  if (kind === 'bty-routine-builder') {
    return (
      <div style={boxStyle}>
        {header}
        <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <span><strong>3-Step AM/PM Glow Kit:</strong> {p0.title} + {p1.title} + {p2.title}</span>
          <button type="button" className="ec-btn" onClick={() => { onAddToCart(p0); onAddToCart(p1); onAddToCart(p2); onToast('Added 3-step skincare routine to Cart.'); }} style={{ background: cfg.theme.primary, color: '#FFFFFF' }}>Add 3-Step Routine</button>
        </div>
      </div>
    );
  }

  // bty-refill-reminders
  return (
    <div style={boxStyle}>
      {header}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <select className="ec-select" value={refillDays} onChange={(e) => setRefillDays(Number(e.target.value))} style={{ flex: 1, border: `1px solid ${cfg.theme.border}` }}>
          <option value={30}>Every 30 days</option>
          <option value={45}>Every 45 days</option>
          <option value={60}>Every 60 days</option>
        </select>
        <button type="button" className="ec-btn" onClick={() => setRefills([...refills, `${p0.title} · Every ${refillDays} days`])} style={{ background: cfg.theme.primary, color: '#FFFFFF' }}>Add Refill Reminder</button>
      </div>
      {refills.map((r, i) => <div key={i} style={{ padding: 10, borderRadius: 8, background: cfg.theme.surfaceAlt }}>{r}</div>)}
    </div>
  );
};
