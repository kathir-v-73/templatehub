import React, { useMemo, useState } from 'react';
import { Bell, Cake, CheckCircle2, Clock, FileText, Gift, Leaf, AlertTriangle } from 'lucide-react';
import { BakeryCartItem, BakerySharedState, BakeryTemplateConfig } from './bakeryTypes';

interface Props {
  cfg: BakeryTemplateConfig;
  shared: BakerySharedState;
  onUpdateShared: (next: BakerySharedState) => void;
  onAddToCart: (item: BakeryCartItem) => void;
}

const GIFT_SWEETS = [
  'Pistachio Rose Macaron',
  'Salted Caramel Bonbon',
  'Earl Grey Lavender Eclair',
  'Hazelnut Gianduja Truffle',
  'Lemon Curd Madeleine',
  'Raspberry Financier',
];

const BREAD_SCHEDULE = [
  { time: '07:00 AM', name: 'Country Sourdough Boule', status: 'Fresh Out' },
  { time: '09:30 AM', name: 'Multigrain Seeded Batard', status: 'Cooling' },
  { time: '12:00 PM', name: 'Cultured Butter Brioche', status: 'Baking Next' },
  { time: '04:00 PM', name: 'Rosemary Sea-Salt Focaccia', status: 'Scheduled' },
];

export const BakeryUniqueFeatures: React.FC<Props> = ({ cfg, shared, onUpdateShared, onAddToCart }) => {
  // 1. Cake Designer
  const [sponge, setSponge] = useState('Belgian Cocoa');
  const [frosting, setFrosting] = useState('Pink Swiss Meringue');
  const [weight, setWeight] = useState<'500g' | '1kg' | '2kg'>('1kg');
  const [eggless, setEggless] = useState(true);
  const [cakeMsgText, setCakeMsgText] = useState('Happy Birthday');
  const [cakeDate, setCakeDate] = useState('2027-01-25');
  const [designerStatus, setDesignerStatus] = useState<{ ok: boolean; text: string } | null>(null);

  // 2. Bread Schedule Alert
  const [alertBatch, setAlertBatch] = useState('Country Sourdough Boule');
  const [alertContact, setAlertContact] = useState('');
  const [alertMsg, setAlertMsg] = useState('');

  // 3. Gift Box Builder
  const [boxSize, setBoxSize] = useState<4 | 8 | 12>(4);
  const [pickedSweets, setPickedSweets] = useState<string[]>(['Pistachio Rose Macaron', 'Salted Caramel Bonbon']);
  const [boxNote, setBoxNote] = useState('With warm wishes');
  const [boxStatus, setBoxStatus] = useState<{ ok: boolean; text: string } | null>(null);

  // 4. Healthy Dietary Filters
  const [dietFilter, setDietFilter] = useState('All');

  // 5. Bulk Quantity Calculator & Quotation
  const [bulkPkg, setBulkPkg] = useState('Corporate Hamper Box (₹650/box)');
  const [bulkQty, setBulkQty] = useState('30');
  const [bulkName, setBulkName] = useState('');
  const [bulkEmail, setBulkEmail] = useState('customer@demo.bakery');
  const [bulkStatus, setBulkStatus] = useState<{ ok: boolean; text: string } | null>(null);

  const minNoticeDate = new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10);

  const cakePrice = useMemo(() => {
    const base = weight === '500g' ? 900 : weight === '1kg' ? 1650 : 3100;
    return base + (eggless ? 100 : 0);
  }, [weight, eggless]);

  const addDesignedCake = () => {
    if (!cakeDate || cakeDate < minNoticeDate) {
      setDesignerStatus({ ok: false, text: `Minimum 2-day notice required. Earliest date is ${minNoticeDate}.` });
      return;
    }
    onAddToCart({
      lineId: `cake-${Date.now()}`,
      productId: cfg.products[0].id,
      name: `Custom ${sponge} Cake (${frosting})`,
      weight,
      flavour: sponge,
      eggless,
      messageOnCake: cakeMsgText.trim() || 'None',
      unitPrice: cakePrice,
      qty: 1,
      image: cfg.heroImage,
    });
    setDesignerStatus({ ok: true, text: `Added Custom ${weight} Cake (₹${cakePrice}) for ${cakeDate} to cart!` });
  };

  const subscribeBatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (alertContact.trim().length < 4) return;
    onUpdateShared({
      ...shared,
      batchAlerts: [...shared.batchAlerts, { id: `BA-${Date.now().toString().slice(-4)}`, batchName: alertBatch, contact: alertContact.trim() }],
    });
    setAlertMsg(`Sample Batch Alert enabled for ${alertBatch} (${alertContact.trim()}).`);
    setAlertContact('');
  };

  const addGiftBox = () => {
    if (pickedSweets.length !== boxSize) {
      setBoxStatus({ ok: false, text: `Select exactly ${boxSize} pieces (${pickedSweets.length}/${boxSize} chosen).` });
      return;
    }
    const price = boxSize === 4 ? 480 : boxSize === 8 ? 880 : 1250;
    onAddToCart({
      lineId: `gift-${Date.now()}`,
      productId: cfg.products[0].id,
      name: `Lavande ${boxSize}-Piece Gift Box`,
      weight: 'Box',
      flavour: pickedSweets.slice(0, 2).join(', '),
      eggless: true,
      messageOnCake: boxNote,
      unitPrice: price,
      qty: 1,
      image: cfg.showcaseImage,
    });
    setBoxStatus({ ok: true, text: `Added ${boxSize}-Piece Gift Box (₹${price}) to cart!` });
  };

  const createBulkQuotation = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = Math.max(10, Number(bulkQty) || 10);
    const unitRate = bulkPkg.includes('650') ? 650 : bulkPkg.includes('900') ? 900 : 480;
    const discountPct = qty >= 50 ? 0.12 : qty >= 25 ? 0.06 : 0;
    const quotedTotal = Math.round(qty * unitRate * (1 - discountPct));
    if (bulkName.trim().length < 2) {
      setBulkStatus({ ok: false, text: 'Enter company or host name (min 2 chars).' });
      return;
    }
    const qid = `BQ-${Date.now().toString().slice(-4)}`;
    onUpdateShared({
      ...shared,
      bulkQuotes: [
        {
          id: qid,
          customerEmail: bulkEmail.trim().toLowerCase(),
          customerName: bulkName.trim(),
          packageName: bulkPkg.split(' (')[0],
          quantity: qty,
          quotedTotal,
          receivedAmount: 0,
          status: 'Quotation (₹0 Received)',
          createdAt: new Date().toISOString().slice(0, 10),
        },
        ...shared.bulkQuotes,
      ],
    });
    setBulkStatus({ ok: true, text: `Quotation ${qid} created for ₹${quotedTotal} (₹0 received until converted to an order in Admin/Staff).` });
  };

  const kind = cfg.uniqueFeature.kind;

  if (kind === 'bk-cake-designer') {
    const frostColor = frosting.includes('Pink') ? '#F9A8D4' : frosting.includes('Dark') ? '#4E2A1E' : '#FEF3C7';
    const spongeColor = sponge.includes('Cocoa') ? '#5C3317' : sponge.includes('Red') ? '#991B1B' : '#FDE68A';
    return (
      <div className="bk-card" style={{ padding: 20, display: 'grid', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Cake size={20} color={cfg.theme.primary} /><h3 style={{ margin: 0 }}>{cfg.uniqueFeature.title}</h3></div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 18, alignItems: 'center' }}>
          <div style={{ background: cfg.theme.surfaceAlt, padding: 16, borderRadius: 12, textAlign: 'center' }}>
            <svg viewBox="0 0 260 170" width="240" height="150" aria-label="Illustrative Cake Preview">
              <rect x="40" y="95" width="180" height="48" rx="10" fill={spongeColor} stroke={frostColor} strokeWidth="6" />
              <rect x="65" y="52" width="130" height="44" rx="10" fill={frostColor} />
              <text x="130" y="79" textAnchor="middle" fontSize="11" fontWeight="700" fill="#2C1810">{(cakeMsgText || 'Celebration').slice(0, 18)}</text>
            </svg>
            <div style={{ fontSize: '0.78rem', color: cfg.theme.muted }}>Illustrative Preview Only · Actual finish handcrafted</div>
          </div>
          <div style={{ display: 'grid', gap: 10 }}>
            <div><label className="bk-label" htmlFor="bk-cd-sponge">Sponge</label><select id="bk-cd-sponge" className="bk-select" value={sponge} onChange={(e) => setSponge(e.target.value)}><option>Belgian Cocoa</option><option>Madagascar Vanilla</option><option>Red Velvet</option></select></div>
            <div><label className="bk-label" htmlFor="bk-cd-frost">Frosting</label><select id="bk-cd-frost" className="bk-select" value={frosting} onChange={(e) => setFrosting(e.target.value)}><option>Pink Swiss Meringue</option><option>Dark Ganache</option><option>Cream Cheese</option></select></div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <div><label className="bk-label" htmlFor="bk-cd-wt">Weight</label><select id="bk-cd-wt" className="bk-select" value={weight} onChange={(e) => setWeight(e.target.value as '500g' | '1kg' | '2kg')}><option value="500g">500g</option><option value="1kg">1kg</option><option value="2kg">2kg</option></select></div>
              <div><label className="bk-label" htmlFor="bk-cd-date">Date (min {minNoticeDate})</label><input id="bk-cd-date" type="date" className="bk-input" value={cakeDate} onChange={(e) => setCakeDate(e.target.value)} /></div>
            </div>
            <div><label className="bk-label" htmlFor="bk-cd-msg">Message on Cake</label><input id="bk-cd-msg" className="bk-input" value={cakeMsgText} onChange={(e) => setCakeMsgText(e.target.value)} /></div>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}><input type="checkbox" checked={eggless} onChange={(e) => setEggless(e.target.checked)} /> Eggless (+₹100)</label>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <strong style={{ fontSize: '1.2rem', color: cfg.theme.primary }}>Live Price: ₹{cakePrice}</strong>
              <button type="button" className="bk-btn bk-btn-primary" onClick={addDesignedCake}>Add Designed Cake</button>
            </div>
            {designerStatus && <div className={`bk-alert ${designerStatus.ok ? 'bk-alert-ok' : 'bk-alert-err'}`}>{designerStatus.text}</div>}
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'bk-bread-schedule') {
    return (
      <div className="bk-card" style={{ padding: 20, display: 'grid', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Clock size={20} color={cfg.theme.primary} /><h3 style={{ margin: 0 }}>{cfg.uniqueFeature.title}</h3></div>
        <table className="bk-table">
          <thead><tr><th>Oven Pull</th><th>Artisan Loaf</th><th>Sample Batch Status</th></tr></thead>
          <tbody>
            {BREAD_SCHEDULE.map((b) => (
              <tr key={b.name}><td data-label="Oven Pull">{b.time}</td><td data-label="Artisan Loaf">{b.name}</td><td data-label="Status"><span className="bk-badge">{b.status}</span></td></tr>
            ))}
          </tbody>
        </table>
        <form onSubmit={subscribeBatch} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <select className="bk-select" style={{ maxWidth: 240 }} value={alertBatch} onChange={(e) => setAlertBatch(e.target.value)}>
            {BREAD_SCHEDULE.map((b) => <option key={b.name}>{b.name}</option>)}
          </select>
          <input className="bk-input" style={{ maxWidth: 240 }} value={alertContact} onChange={(e) => setAlertContact(e.target.value)} placeholder="Email or SMS (Demo)" required />
          <button type="submit" className="bk-btn bk-btn-primary"><Bell size={16} /> Notify Me</button>
        </form>
        {alertMsg && <div className="bk-alert bk-alert-ok">{alertMsg}</div>}
      </div>
    );
  }

  if (kind === 'bk-gift-box') {
    return (
      <div className="bk-card" style={{ padding: 20, display: 'grid', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Gift size={20} color={cfg.theme.primary} /><h3 style={{ margin: 0 }}>{cfg.uniqueFeature.title}</h3></div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {([4, 8, 12] as const).map((sz) => (
            <button key={sz} type="button" className={`bk-btn ${boxSize === sz ? 'bk-btn-primary' : 'bk-btn-outline'}`} onClick={() => setBoxSize(sz)}>
              {sz}-Piece Box (₹{sz === 4 ? 480 : sz === 8 ? 880 : 1250})
            </button>
          ))}
        </div>
        <div style={{ fontSize: '0.88rem' }}>Selected ({pickedSweets.length}/{boxSize}): {pickedSweets.join(', ') || 'None'}</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {GIFT_SWEETS.map((sw) => (
            <button key={sw} type="button" className="bk-btn bk-btn-outline" onClick={() => setPickedSweets((p) => (p.length < boxSize ? [...p, sw] : p))}>
              + {sw}
            </button>
          ))}
          <button type="button" className="bk-btn bk-btn-outline" onClick={() => setPickedSweets([])}>Clear Box</button>
        </div>
        <input className="bk-input" value={boxNote} onChange={(e) => setBoxNote(e.target.value)} placeholder="Gift ribbon message" />
        <button type="button" className="bk-btn bk-btn-primary" style={{ width: 'fit-content' }} onClick={addGiftBox}>Add Gift Box to Cart</button>
        {boxStatus && <div className={`bk-alert ${boxStatus.ok ? 'bk-alert-ok' : 'bk-alert-err'}`}>{boxStatus.text}</div>}
      </div>
    );
  }

  if (kind === 'bk-healthy-dietary') {
    const tags = ['All', 'Vegan', 'Gluten-Free', 'Refined Sugar-Free', 'Eggless'];
    const items = dietFilter === 'All' ? shared.products : shared.products.filter((p) => p.dietaryTags.includes(dietFilter));
    return (
      <div className="bk-card" style={{ padding: 20, display: 'grid', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Leaf size={20} color={cfg.theme.primary} /><h3 style={{ margin: 0 }}>{cfg.uniqueFeature.title}</h3></div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {tags.map((t) => (
            <button key={t} type="button" className={`bk-btn ${dietFilter === t ? 'bk-btn-primary' : 'bk-btn-outline'}`} onClick={() => setDietFilter(t)}>{t}</button>
          ))}
        </div>
        <div className="bk-alert bk-alert-err"><AlertTriangle size={16} /> Customers with food allergies should confirm ingredients directly with our bakery team before ordering.</div>
        <div style={{ display: 'grid', gap: 10 }}>
          {items.map((p) => (
            <div key={p.id} className="bk-card" style={{ padding: 14 }}>
              <strong>{p.name} — ₹{p.basePrice}</strong>
              <div style={{ fontSize: '0.84rem', color: cfg.theme.muted, marginTop: 4 }}><strong>Ingredients:</strong> {p.ingredients}</div>
              <div style={{ fontSize: '0.82rem', marginTop: 4 }}>Allergens: {p.allergens.join(', ')} · Storage: {p.storageAdvice}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Bulk Quantity Calculator & Quotation
  const qtyNum = Math.max(10, Number(bulkQty) || 10);
  const unitRate = bulkPkg.includes('650') ? 650 : bulkPkg.includes('900') ? 900 : 480;
  const estTotal = Math.round(qtyNum * unitRate * (qtyNum >= 50 ? 0.88 : qtyNum >= 25 ? 0.94 : 1));

  return (
    <div className="bk-card" style={{ padding: 20, display: 'grid', gap: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><FileText size={20} color={cfg.theme.primary} /><h3 style={{ margin: 0 }}>{cfg.uniqueFeature.title}</h3></div>
      <form onSubmit={createBulkQuotation} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, alignItems: 'end' }}>
        <div>
          <label className="bk-label" htmlFor="bk-bq-pkg">Bulk Package</label>
          <select id="bk-bq-pkg" className="bk-select" value={bulkPkg} onChange={(e) => setBulkPkg(e.target.value)}>
            <option>Corporate Hamper Box (₹650/box)</option>
            <option>Wedding Mithai &amp; Cake Box (₹900/box)</option>
            <option>Festive Tin Assortment (₹480/box)</option>
          </select>
        </div>
        <div><label className="bk-label" htmlFor="bk-bq-qty">Quantity (min 10)</label><input id="bk-bq-qty" type="number" min={10} className="bk-input" value={bulkQty} onChange={(e) => setBulkQty(e.target.value)} required /></div>
        <div><label className="bk-label" htmlFor="bk-bq-name">Organization / Name</label><input id="bk-bq-name" className="bk-input" value={bulkName} onChange={(e) => setBulkName(e.target.value)} required /></div>
        <div><label className="bk-label" htmlFor="bk-bq-email">Email</label><input id="bk-bq-email" type="email" className="bk-input" value={bulkEmail} onChange={(e) => setBulkEmail(e.target.value)} required /></div>
        <button type="submit" className="bk-btn bk-btn-primary">Generate Quote (₹{estTotal.toLocaleString('en-IN')})</button>
      </form>
      {bulkStatus && <div className={`bk-alert ${bulkStatus.ok ? 'bk-alert-ok' : 'bk-alert-err'}`}><CheckCircle2 size={16} /> {bulkStatus.text}</div>}
    </div>
  );
};
