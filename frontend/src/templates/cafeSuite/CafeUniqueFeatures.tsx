import React, { useMemo, useState } from 'react';
import { Award, BookOpen, Cake, CheckCircle2, Clock, Coffee, Plug, Wifi, AlertTriangle } from 'lucide-react';
import { CafeCartItem, CafeSharedState, CafeTemplateConfig } from './cafeTypes';

interface Props {
  cfg: CafeTemplateConfig;
  shared: CafeSharedState;
  onUpdateShared: (next: CafeSharedState) => void;
  onAddToCart: (item: CafeCartItem) => void;
}

const WORK_DESKS = [
  { label: 'Quiet Window Desk W1', plug: '2x 16A AC + USB-C', wifi: '300 Mbps Fiber' },
  { label: 'Booth Pod B2 (4-Seat)', plug: '4x USB-C + AC', wifi: '300 Mbps Fiber' },
  { label: 'Team Table T4 (6-Seat)', plug: '6x Universal Plugs', wifi: '500 Mbps Dedicated' },
  { label: 'Acoustic Phone Pod P1', plug: '2x Plugs + MagSafe', wifi: '250 Mbps Fiber' },
];

const CAFE_BOOKS = [
  { id: 'BK-1', title: 'The Design of Everyday Things', author: 'Don Norman', shelf: 'Design', status: 'Available' },
  { id: 'BK-2', title: 'Norwegian Wood', author: 'Haruki Murakami', shelf: 'Fiction', status: 'Available' },
  { id: 'BK-3', title: 'Letters from a Stoic', author: 'Seneca', shelf: 'Philosophy', status: 'Available' },
  { id: 'BK-4', title: 'Milk and Honey', author: 'Rupi Kaur', shelf: 'Poetry', status: 'Reserved' },
];

export const CafeUniqueFeatures: React.FC<Props> = ({ cfg, shared, onUpdateShared, onAddToCart }) => {
  // 1. Coffee Builder
  const [bean, setBean] = useState('Single-Origin Coorg');
  const [brew, setBrew] = useState('Pour-Over V60');
  const [size, setSize] = useState<'Small' | 'Medium' | 'Large'>('Medium');
  const [milk, setMilk] = useState('Oat Milk (+₹45)');
  const [doubleShot, setDoubleShot] = useState(true);
  const [syrup, setSyrup] = useState('Vanilla (+₹30)');
  const [builderMsg, setBuilderMsg] = useState('');

  // 2. Work Cafe Seat Booking
  const [deskIdx, setDeskIdx] = useState(0);
  const [seatDate, setSeatDate] = useState('2027-01-20');
  const [seatSlot, setSeatSlot] = useState('09:00 AM – 12:00 PM');
  const [seatGuest, setSeatGuest] = useState('');
  const [seatMsg, setSeatMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // 3. Bakery Custom Cake Pre-order
  const [flavour, setFlavour] = useState('Belgian Dark Chocolate');
  const [weight, setWeight] = useState<'500g' | '1kg' | '2kg'>('1kg');
  const [eggless, setEggless] = useState(true);
  const [cakeText, setCakeText] = useState('Happy Birthday!');
  const [cakeDate, setCakeDate] = useState('2027-01-25');
  const [cakeGuest, setCakeGuest] = useState('');
  const [cakeMsg, setCakeMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // 4. Book Cafe Shelf & Event Booking
  const [shelfFilter, setShelfFilter] = useState('All');
  const [evTitle, setEvTitle] = useState('Thursday Poetry Open Mic');
  const [evDate, setEvDate] = useState('2027-01-21');
  const [evSeats, setEvSeats] = useState('2');
  const [evGuest, setEvGuest] = useState('');
  const [evMsg, setEvMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // 5. Quick Grab Pickup Time & Loyalty Stamps
  const [pickupDate, setPickupDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [pickupTime, setPickupTime] = useState('23:45');
  const [pickupMsg, setPickupMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const todayIso = new Date().toISOString().slice(0, 10);
  const minCakeDate = new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10);

  const coffeePrice = useMemo(() => {
    let p = 180;
    if (brew === 'Pour-Over V60') p += 30;
    if (size === 'Medium') p += 40;
    if (size === 'Large') p += 80;
    if (milk.includes('+₹45')) p += 45;
    if (doubleShot) p += 40;
    if (syrup.includes('+₹30')) p += 30;
    return p;
  }, [brew, size, milk, doubleShot, syrup]);

  const cakePrice = useMemo(() => {
    const base = weight === '500g' ? 950 : weight === '1kg' ? 1750 : 3300;
    return base + (eggless ? 100 : 0);
  }, [weight, eggless]);

  const addCustomCoffee = () => {
    const addOns = [milk.replace(/\s*\(.*\)/, ''), ...(doubleShot ? ['Double Shot'] : []), ...(syrup !== 'None' ? [syrup.replace(/\s*\(.*\)/, '')] : [])];
    onAddToCart({
      lineId: `custom-${Date.now()}`,
      itemId: 'custom-coffee',
      name: `Custom ${bean} ${brew}`,
      size,
      addOns,
      unitPrice: coffeePrice,
      qty: 1,
      image: cfg.heroImage,
    });
    setBuilderMsg(`Added Custom ${bean} ${brew} (₹${coffeePrice}) to cart!`);
  };

  const reserveWorkSeat = (e: React.FormEvent) => {
    e.preventDefault();
    setSeatMsg(null);
    if (!seatDate || seatDate < todayIso) {
      setSeatMsg({ ok: false, text: 'Past dates are not allowed.' });
      return;
    }
    if (seatGuest.trim().length < 2) {
      setSeatMsg({ ok: false, text: 'Enter guest name (min 2 chars).' });
      return;
    }
    const desk = WORK_DESKS[deskIdx];
    const clash = shared.seatBookings.some((b) => b.seatLabel === desk.label && b.date === seatDate && b.slot === seatSlot && b.status === 'Confirmed');
    if (clash) {
      setSeatMsg({ ok: false, text: `Double-booking blocked: ${desk.label} is already booked on ${seatDate} (${seatSlot}).` });
      return;
    }
    onUpdateShared({
      ...shared,
      seatBookings: [
        ...shared.seatBookings,
        {
          id: `SB-${Date.now().toString().slice(-4)}`,
          seatLabel: desk.label,
          plugInfo: desk.plug,
          wifiInfo: desk.wifi,
          customerEmail: 'customer@demo.cafe',
          customerName: seatGuest.trim(),
          date: seatDate,
          slot: seatSlot,
          guests: 1,
          status: 'Confirmed',
        },
      ],
    });
    setSeatMsg({ ok: true, text: `Booked ${desk.label} (${desk.plug} · ${desk.wifi}) on ${seatDate} (${seatSlot}).` });
  };

  const submitCakeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setCakeMsg(null);
    if (!cakeDate || cakeDate < minCakeDate) {
      setCakeMsg({ ok: false, text: `Minimum 48-hour notice required. Earliest pickup date is ${minCakeDate}.` });
      return;
    }
    if (cakeGuest.trim().length < 2) {
      setCakeMsg({ ok: false, text: 'Enter your name (min 2 chars).' });
      return;
    }
    onUpdateShared({
      ...shared,
      cakePreorders: [
        ...shared.cakePreorders,
        {
          id: `CK-${Date.now().toString().slice(-4)}`,
          flavour,
          weight,
          eggless,
          message: cakeText.trim() || 'None',
          pickupDate: cakeDate,
          total: cakePrice,
          customerName: cakeGuest.trim(),
          status: 'Scheduled (48h+ Notice)',
        },
      ],
    });
    setCakeMsg({ ok: true, text: `Pre-ordered ${weight} ${flavour} cake for ${cakeDate} · ₹${cakePrice} (Demo).` });
  };

  const bookLiteraryEvent = (e: React.FormEvent) => {
    e.preventDefault();
    setEvMsg(null);
    if (!evDate || evDate < todayIso) {
      setEvMsg({ ok: false, text: 'Past event dates are not allowed.' });
      return;
    }
    if (evGuest.trim().length < 2) {
      setEvMsg({ ok: false, text: 'Enter attendee name.' });
      return;
    }
    onUpdateShared({
      ...shared,
      eventBookings: [
        ...shared.eventBookings,
        {
          id: `EV-${Date.now().toString().slice(-4)}`,
          eventTitle: evTitle,
          date: evDate,
          seats: Math.max(1, Number(evSeats) || 1),
          guestName: evGuest.trim(),
          status: 'Booked',
        },
      ],
    });
    setEvMsg({ ok: true, text: `Reserved ${evSeats} seat(s) for ${evTitle} on ${evDate}.` });
  };

  const validatePickup = (e: React.FormEvent) => {
    e.preventDefault();
    setPickupMsg(null);
    const now = new Date();
    const chosen = new Date(`${pickupDate}T${pickupTime}:00`);
    if (Number.isNaN(chosen.getTime()) || chosen.getTime() < now.getTime()) {
      setPickupMsg({ ok: false, text: 'Past pickup date/time is not allowed. Pick a future time.' });
      return;
    }
    setPickupMsg({ ok: true, text: `Express pickup window locked for ${pickupDate} at ${pickupTime}.` });
  };

  const kind = cfg.uniqueFeature.kind;

  if (kind === 'cafe-coffee-builder') {
    return (
      <div className="cf-card" style={{ padding: 20, display: 'grid', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Coffee size={20} color={cfg.theme.primary} />
          <h3 style={{ margin: 0 }}>{cfg.uniqueFeature.title}</h3>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
          <div>
            <label className="cf-label" htmlFor="cf-cb-bean">Bean Origin</label>
            <select id="cf-cb-bean" className="cf-select" value={bean} onChange={(e) => setBean(e.target.value)}>
              <option>Single-Origin Coorg</option><option>Ethiopian Yirgacheffe</option><option>Swiss Water Decaf</option>
            </select>
          </div>
          <div>
            <label className="cf-label" htmlFor="cf-cb-brew">Brew Method</label>
            <select id="cf-cb-brew" className="cf-select" value={brew} onChange={(e) => setBrew(e.target.value)}>
              <option>Espresso</option><option>Pour-Over V60</option><option>Cold Brew</option>
            </select>
          </div>
          <div>
            <label className="cf-label" htmlFor="cf-cb-size">Cup Size</label>
            <select id="cf-cb-size" className="cf-select" value={size} onChange={(e) => setSize(e.target.value as 'Small' | 'Medium' | 'Large')}>
              <option value="Small">Small (+₹0)</option><option value="Medium">Medium (+₹40)</option><option value="Large">Large (+₹80)</option>
            </select>
          </div>
          <div>
            <label className="cf-label" htmlFor="cf-cb-milk">Milk Choice</label>
            <select id="cf-cb-milk" className="cf-select" value={milk} onChange={(e) => setMilk(e.target.value)}>
              <option>Whole Dairy (+₹0)</option><option>Oat Milk (+₹45)</option><option>Almond Milk (+₹45)</option>
            </select>
          </div>
          <div>
            <label className="cf-label" htmlFor="cf-cb-syrup">Syrup</label>
            <select id="cf-cb-syrup" className="cf-select" value={syrup} onChange={(e) => setSyrup(e.target.value)}>
              <option>None</option><option>Vanilla (+₹30)</option><option>Caramel (+₹30)</option>
            </select>
          </div>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, minHeight: 44, cursor: 'pointer' }}>
            <input type="checkbox" checked={doubleShot} onChange={(e) => setDoubleShot(e.target.checked)} />
            Double Espresso Shot (+₹40)
          </label>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ fontSize: '1.25rem', fontWeight: 800, color: cfg.theme.primary }}>Live Price: ₹{coffeePrice}</div>
          <button type="button" className="cf-btn cf-btn-primary" onClick={addCustomCoffee}>Add Custom Coffee to Cart</button>
        </div>
        {builderMsg && <div className="cf-alert cf-alert-ok"><CheckCircle2 size={16} /> {builderMsg}</div>}
      </div>
    );
  }

  if (kind === 'cafe-work-seats') {
    const desk = WORK_DESKS[deskIdx];
    return (
      <div className="cf-card" style={{ padding: 20, display: 'grid', gap: 16 }}>
        <h3 style={{ margin: 0 }}>{cfg.uniqueFeature.title}</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
          {WORK_DESKS.map((d, idx) => (
            <button
              key={d.label}
              type="button"
              className="cf-card"
              onClick={() => setDeskIdx(idx)}
              style={{
                padding: 12,
                textAlign: 'left',
                cursor: 'pointer',
                borderColor: deskIdx === idx ? cfg.theme.primary : cfg.theme.border,
                background: deskIdx === idx ? cfg.theme.surfaceAlt : cfg.theme.surface,
              }}
            >
              <strong>{d.label}</strong>
              <div style={{ fontSize: '0.82rem', color: cfg.theme.muted, marginTop: 4 }}><Plug size={13} /> {d.plug}</div>
              <div style={{ fontSize: '0.82rem', color: cfg.theme.muted }}><Wifi size={13} /> {d.wifi}</div>
            </button>
          ))}
        </div>
        <form onSubmit={reserveWorkSeat} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10, alignItems: 'end' }}>
          <div><label className="cf-label" htmlFor="cf-ws-date">Date</label><input id="cf-ws-date" type="date" className="cf-input" value={seatDate} onChange={(e) => setSeatDate(e.target.value)} required /></div>
          <div>
            <label className="cf-label" htmlFor="cf-ws-slot">Slot</label>
            <select id="cf-ws-slot" className="cf-select" value={seatSlot} onChange={(e) => setSeatSlot(e.target.value)}>
              <option>09:00 AM – 12:00 PM</option><option>12:00 PM – 03:00 PM</option><option>03:00 PM – 06:00 PM</option>
            </select>
          </div>
          <div><label className="cf-label" htmlFor="cf-ws-name">Your Name</label><input id="cf-ws-name" className="cf-input" value={seatGuest} onChange={(e) => setSeatGuest(e.target.value)} required /></div>
          <button type="submit" className="cf-btn cf-btn-primary">Reserve {desk.label.split(' ')[0]}</button>
        </form>
        {seatMsg && <div className={`cf-alert ${seatMsg.ok ? 'cf-alert-ok' : 'cf-alert-err'}`}>{seatMsg.ok ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />} {seatMsg.text}</div>}
      </div>
    );
  }

  if (kind === 'cafe-cake-preorder') {
    return (
      <div className="cf-card" style={{ padding: 20, display: 'grid', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Cake size={20} color={cfg.theme.primary} />
          <h3 style={{ margin: 0 }}>{cfg.uniqueFeature.title} (48h Minimum Notice)</h3>
        </div>
        <form onSubmit={submitCakeOrder} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, alignItems: 'end' }}>
          <div>
            <label className="cf-label" htmlFor="cf-ck-flav">Flavour</label>
            <select id="cf-ck-flav" className="cf-select" value={flavour} onChange={(e) => setFlavour(e.target.value)}>
              <option>Belgian Dark Chocolate</option><option>Raspberry Pistachio</option><option>Mango Passionfruit</option>
            </select>
          </div>
          <div>
            <label className="cf-label" htmlFor="cf-ck-wt">Weight</label>
            <select id="cf-ck-wt" className="cf-select" value={weight} onChange={(e) => setWeight(e.target.value as '500g' | '1kg' | '2kg')}>
              <option value="500g">500g (₹950)</option><option value="1kg">1kg (₹1,750)</option><option value="2kg">2kg (₹3,300)</option>
            </select>
          </div>
          <div><label className="cf-label" htmlFor="cf-ck-date">Pickup Date (min {minCakeDate})</label><input id="cf-ck-date" type="date" className="cf-input" value={cakeDate} onChange={(e) => setCakeDate(e.target.value)} required /></div>
          <div><label className="cf-label" htmlFor="cf-ck-msg">Message on Cake</label><input id="cf-ck-msg" className="cf-input" value={cakeText} onChange={(e) => setCakeText(e.target.value)} /></div>
          <div><label className="cf-label" htmlFor="cf-ck-guest">Your Name</label><input id="cf-ck-guest" className="cf-input" value={cakeGuest} onChange={(e) => setCakeGuest(e.target.value)} required /></div>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, minHeight: 44 }}><input type="checkbox" checked={eggless} onChange={(e) => setEggless(e.target.checked)} /> Eggless (+₹100)</label>
          <button type="submit" className="cf-btn cf-btn-primary">Pre-Order ₹{cakePrice}</button>
        </form>
        {cakeMsg && <div className={`cf-alert ${cakeMsg.ok ? 'cf-alert-ok' : 'cf-alert-err'}`}>{cakeMsg.text}</div>}
      </div>
    );
  }

  if (kind === 'cafe-book-events') {
    const books = shelfFilter === 'All' ? CAFE_BOOKS : CAFE_BOOKS.filter((b) => b.shelf === shelfFilter);
    return (
      <div style={{ display: 'grid', gap: 16 }}>
        <div className="cf-card" style={{ padding: 20, display: 'grid', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}><BookOpen size={18} /> Curated Cafe Book Shelf</h3>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {['All', 'Design', 'Fiction', 'Philosophy', 'Poetry'].map((s) => (
                <button key={s} type="button" className={`cf-btn ${shelfFilter === s ? 'cf-btn-primary' : 'cf-btn-outline'}`} style={{ minHeight: 36, padding: '4px 10px' }} onClick={() => setShelfFilter(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
            {books.map((b) => (
              <div key={b.id} className="cf-card" style={{ padding: 12 }}>
                <strong>{b.title}</strong>
                <div style={{ fontSize: '0.84rem', color: cfg.theme.muted }}>{b.author} · {b.shelf}</div>
                <span className="cf-badge" style={{ marginTop: 6 }}>{b.status}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="cf-card" style={{ padding: 20, display: 'grid', gap: 12 }}>
          <h3 style={{ margin: 0 }}>Literary Event Booking</h3>
          <form onSubmit={bookLiteraryEvent} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10, alignItems: 'end' }}>
            <div>
              <label className="cf-label" htmlFor="cf-ev-title">Event</label>
              <select id="cf-ev-title" className="cf-select" value={evTitle} onChange={(e) => setEvTitle(e.target.value)}>
                <option>Thursday Poetry Open Mic</option><option>Sunday Silent Reading Club</option><option>Indie Author Coffee Chat</option>
              </select>
            </div>
            <div><label className="cf-label" htmlFor="cf-ev-date">Date</label><input id="cf-ev-date" type="date" className="cf-input" value={evDate} onChange={(e) => setEvDate(e.target.value)} required /></div>
            <div><label className="cf-label" htmlFor="cf-ev-seats">Seats</label><input id="cf-ev-seats" type="number" min={1} max={6} className="cf-input" value={evSeats} onChange={(e) => setEvSeats(e.target.value)} /></div>
            <div><label className="cf-label" htmlFor="cf-ev-guest">Name</label><input id="cf-ev-guest" className="cf-input" value={evGuest} onChange={(e) => setEvGuest(e.target.value)} required /></div>
            <button type="submit" className="cf-btn cf-btn-primary">Reserve Event Seat</button>
          </form>
          {evMsg && <div className={`cf-alert ${evMsg.ok ? 'cf-alert-ok' : 'cf-alert-err'}`}>{evMsg.text}</div>}
        </div>
      </div>
    );
  }

  // Quick Grab Pickup & Loyalty Stamps
  const stamps = shared.accounts[0]?.stamps ?? 5;
  return (
    <div className="cf-card" style={{ padding: 20, display: 'grid', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Clock size={20} color={cfg.theme.primary} />
        <h3 style={{ margin: 0 }}>{cfg.uniqueFeature.title}</h3>
      </div>
      <form onSubmit={validatePickup} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, alignItems: 'end' }}>
        <div><label className="cf-label" htmlFor="cf-pk-date">Pickup Date</label><input id="cf-pk-date" type="date" className="cf-input" value={pickupDate} onChange={(e) => setPickupDate(e.target.value)} required /></div>
        <div><label className="cf-label" htmlFor="cf-pk-time">Pickup Time</label><input id="cf-pk-time" type="time" className="cf-input" value={pickupTime} onChange={(e) => setPickupTime(e.target.value)} required /></div>
        <button type="submit" className="cf-btn cf-btn-primary">Lock Express Pickup</button>
      </form>
      {pickupMsg && <div className={`cf-alert ${pickupMsg.ok ? 'cf-alert-ok' : 'cf-alert-err'}`}>{pickupMsg.text}</div>}
      <div className="cf-card" style={{ padding: 14, background: cfg.theme.surfaceAlt }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <Award size={18} color={cfg.theme.primary} />
          <strong>Loyalty Stamp Card ({stamps}/8 Stamps — Sample)</strong>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                background: i < stamps ? cfg.theme.primary : cfg.theme.surface,
                color: i < stamps ? '#fff' : cfg.theme.muted,
                border: `1px solid ${cfg.theme.border}`,
              }}
            >
              {i + 1}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
