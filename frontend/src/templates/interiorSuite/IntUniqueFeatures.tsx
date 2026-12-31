import React, { useState } from 'react';
import { IntTemplateConfig } from './intTypes';

interface Props {
  cfg: IntTemplateConfig;
  onConsult: () => void;
}

export const IntUniqueFeatures: React.FC<Props> = ({ cfg, onConsult }) => {
  const { kind, title, subtitle } = cfg.uniqueFeature;

  // 1. Room-wise Cost Estimator (Editable rates)
  const [livingSqFt, setLivingSqFt] = useState(280);
  const [livingRate, setLivingRate] = useState(1450);
  const [kitchenSqFt, setKitchenSqFt] = useState(140);
  const [kitchenRate, setKitchenRate] = useState(2200);
  const [bedSqFt, setBedSqFt] = useState(220);
  const [bedRate, setBedRate] = useState(1350);

  // 2. 360 Panorama Panning
  const [panDeg, setPanDeg] = useState(180);

  // 3. Modular Kitchen Configurator
  const [kLayout, setKLayout] = useState<'L-Shaped' | 'Parallel Galley' | 'Island'>('L-Shaped');
  const [kFinish, setKFinish] = useState<'Terracotta Matte' | 'Warm White PU' | 'Fluted Oak'>('Terracotta Matte');

  // 4. Office Space Planner
  const [teamCount, setTeamCount] = useState(32);
  const [focusPods, setFocusPods] = useState(3);

  // 5. Style Quiz & Mood Board
  const [quizStyle, setQuizStyle] = useState<'Pastel Minimal' | 'Warm Japandi' | 'Playful Scandi'>('Pastel Minimal');

  const cardStyle: React.CSSProperties = {
    background: cfg.theme.surface,
    border: `1px solid ${cfg.theme.border}`,
    borderRadius: cfg.theme.radius,
    padding: 20,
    display: 'grid',
    gap: 14,
  };

  const head = (
    <div>
      <span style={{ fontSize: 12, fontWeight: 800, color: cfg.theme.primary, textTransform: 'uppercase' }}>Signature Studio Tool · {cfg.uniqueFeature.navLabel}</span>
      <h1 style={{ margin: '4px 0', fontFamily: cfg.theme.headingFont }}>{title}</h1>
      <p style={{ margin: 0, color: cfg.theme.muted }}>{subtitle}</p>
    </div>
  );

  // 1. Modern Home (White/Oak): Room-Wise Cost Estimator with Editable Rates
  if (kind === 'int-room-estimator') {
    const livingCost = Math.max(0, livingSqFt) * Math.max(0, livingRate);
    const kitchenCost = Math.max(0, kitchenSqFt) * Math.max(0, kitchenRate);
    const bedCost = Math.max(0, bedSqFt) * Math.max(0, bedRate);
    const total = livingCost + kitchenCost + bedCost;
    return (
      <div style={cardStyle}>
        {head}
        <div style={{ display: 'grid', gap: 10 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8 }}>
            <label style={{ display: 'grid', gap: 4, fontSize: 13 }}>Living (sq ft)<input type="number" className="int-input" value={livingSqFt} onChange={(e) => setLivingSqFt(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${cfg.theme.border}` }} /></label>
            <label style={{ display: 'grid', gap: 4, fontSize: 13 }}>Living Rate (₹/sq ft)<input type="number" className="int-input" value={livingRate} onChange={(e) => setLivingRate(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${cfg.theme.border}` }} /></label>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8 }}>
            <label style={{ display: 'grid', gap: 4, fontSize: 13 }}>Kitchen (sq ft)<input type="number" className="int-input" value={kitchenSqFt} onChange={(e) => setKitchenSqFt(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${cfg.theme.border}` }} /></label>
            <label style={{ display: 'grid', gap: 4, fontSize: 13 }}>Kitchen Rate (₹/sq ft)<input type="number" className="int-input" value={kitchenRate} onChange={(e) => setKitchenRate(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${cfg.theme.border}` }} /></label>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8 }}>
            <label style={{ display: 'grid', gap: 4, fontSize: 13 }}>Bedroom (sq ft)<input type="number" className="int-input" value={bedSqFt} onChange={(e) => setBedSqFt(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${cfg.theme.border}` }} /></label>
            <label style={{ display: 'grid', gap: 4, fontSize: 13 }}>Bedroom Rate (₹/sq ft)<input type="number" className="int-input" value={bedRate} onChange={(e) => setBedRate(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${cfg.theme.border}` }} /></label>
          </div>
        </div>
        <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
          <div>Living: ₹{livingCost.toLocaleString('en-IN')} · Kitchen: ₹{kitchenCost.toLocaleString('en-IN')} · Bedroom: ₹{bedCost.toLocaleString('en-IN')}</div>
          <strong style={{ fontSize: 22, color: cfg.theme.primary }}>Estimated Total: ₹{total.toLocaleString('en-IN')} (Sample)</strong>
        </div>
      </div>
    );
  }

  // 2. Luxury (Green/Brass): 360 Walkthrough
  if (kind === 'int-360-panorama') {
    const posPct = Math.round((panDeg / 360) * 100);
    return (
      <div style={cardStyle}>
        {head}
        {!cfg.panoramaIsRealPhoto && (
          <div style={{ padding: 10, borderRadius: 8, background: '#FEF3C7', color: '#92400E', fontSize: 13, fontWeight: 700 }}>
            Concept Walkthrough Notice: External real panorama generation hit API quota (HTTP 429); displaying interactive concept room-angle panner (design concept, not completed work).
          </div>
        )}
        <div style={{ height: 260, borderRadius: cfg.theme.radius, overflow: 'hidden', border: `1px solid ${cfg.theme.border}`, backgroundImage: `url(${cfg.panoramaImage})`, backgroundSize: '180% 100%', backgroundPosition: `${posPct}% 50%` }} role="img" aria-label="360 Concept Panorama" />
        <label style={{ display: 'grid', gap: 4, fontSize: 14, fontWeight: 600 }}>
          Pan Angle: {panDeg}°
          <input type="range" min={0} max={360} value={panDeg} onChange={(e) => setPanDeg(Number(e.target.value))} />
        </label>
      </div>
    );
  }

  // 3. Modular Kitchen (White/Terracotta): Layout & Finish Configurator
  if (kind === 'int-kitchen-config') {
    const base = kLayout === 'L-Shaped' ? 240000 : kLayout === 'Parallel Galley' ? 280000 : 365000;
    const finishAdd = kFinish === 'Terracotta Matte' ? 25000 : kFinish === 'Fluted Oak' ? 40000 : 15000;
    return (
      <div style={cardStyle}>
        {head}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(['L-Shaped', 'Parallel Galley', 'Island'] as const).map((l) => (
            <button key={l} type="button" className="int-btn" onClick={() => setKLayout(l)} style={{ background: kLayout === l ? cfg.theme.primary : cfg.theme.surfaceAlt, color: kLayout === l ? '#FFFFFF' : cfg.theme.text, borderRadius: 8 }}>{l}</button>
          ))}
          {(['Terracotta Matte', 'Warm White PU', 'Fluted Oak'] as const).map((f) => (
            <button key={f} type="button" className="int-btn" onClick={() => setKFinish(f)} style={{ background: kFinish === f ? cfg.theme.accent : cfg.theme.surfaceAlt, color: kFinish === f ? '#FFFFFF' : cfg.theme.text, borderRadius: 8 }}>{f}</button>
          ))}
        </div>
        <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div><strong>{kLayout}</strong> + <strong>{kFinish}</strong> = <strong style={{ fontSize: 20 }}>₹{(base + finishAdd).toLocaleString('en-IN')}</strong> (Sample)</div>
          <button type="button" className="int-btn" onClick={onConsult} style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Book Kitchen Consult</button>
        </div>
      </div>
    );
  }

  // 4. Office (Slate/Blue): Space Planner by Team Size
  if (kind === 'int-office-planner') {
    const area = Math.max(1, teamCount) * 85 + Math.max(0, focusPods) * 60 + 380;
    return (
      <div style={cardStyle}>
        {head}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
          <label style={{ display: 'grid', gap: 4, fontSize: 14 }}>Team Headcount<input type="number" className="int-input" value={teamCount} onChange={(e) => setTeamCount(Math.max(1, Number(e.target.value) || 1))} style={{ border: `1px solid ${cfg.theme.border}` }} /></label>
          <label style={{ display: 'grid', gap: 4, fontSize: 14 }}>Acoustic Focus Pods<input type="number" className="int-input" value={focusPods} onChange={(e) => setFocusPods(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${cfg.theme.border}` }} /></label>
        </div>
        <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
          Recommended Studio Floorplate: <strong style={{ fontSize: 22, color: cfg.theme.primary }}>{area.toLocaleString('en-IN')} sq ft</strong> (desks, pods &amp; collab bay).
        </div>
      </div>
    );
  }

  // 5. Budget Makeover (Pastel): Style Quiz & Mood Board
  const palettes = {
    'Pastel Minimal': { swatches: ['#FCE7F3', '#E0F2FE', '#F3E8FF', '#D6B892'], pick: 'Blush Limewash + Natural Birch + Bouclé Accent' },
    'Warm Japandi': { swatches: ['#FAF8F5', '#D6C7B2', '#A7F3D0', '#78350F'], pick: 'Rice-Paper Lamps + Ash Wood + Sage Linen' },
    'Playful Scandi': { swatches: ['#FEF3C7', '#DBEAFE', '#FBCFE8', '#10B981'], pick: 'Terrazzo Side Table + Pastel Cotton + Pale Oak' },
  }[quizStyle];

  return (
    <div style={cardStyle}>
      {head}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {(['Pastel Minimal', 'Warm Japandi', 'Playful Scandi'] as const).map((s) => (
          <button key={s} type="button" className="int-btn" onClick={() => setQuizStyle(s)} style={{ background: quizStyle === s ? cfg.theme.primary : cfg.theme.surfaceAlt, color: quizStyle === s ? '#FFFFFF' : cfg.theme.text, borderRadius: 8 }}>{s}</button>
        ))}
      </div>
      <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt, display: 'grid', gap: 10 }}>
        <strong>Mood Board Concept: {quizStyle}</strong>
        <div style={{ display: 'flex', gap: 10 }}>
          {palettes.swatches.map((hex) => <span key={hex} style={{ width: 42, height: 42, borderRadius: 10, background: hex, border: '1px solid rgba(0,0,0,0.15)' }} />)}
        </div>
        <div>{palettes.pick} (Design concept, not completed work)</div>
      </div>
    </div>
  );
};
