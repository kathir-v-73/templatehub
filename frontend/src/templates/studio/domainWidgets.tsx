import React, { useState } from 'react';

interface DomainWidgetProps {
  categoryId: string;
  domainName: string;
  brandName: string;
  onAction: (msg: string) => void;
}

/**
 * Industry-specific interactive widgets inspired by 2026 UX benchmarks:
 * - Technology/SaaS: Live Seat & Annual Pricing Calculator + Sandbox Query
 * - Finance: Interactive Scenario & Yield/EMI Simulator
 * - Health Care: Symptom-Driven Triage Wizard
 * - Real Estate: Affordability & Monthly Payment Estimator
 * - Travel: Multi-Criteria Trip Vibe & Budget Builder
 * - Food & Restaurant: Dietary Filter & Instant Table Slot Picker
 * - Fitness: Daily Calorie & Goal Calculator
 * - Education: Tuition & Scholarship Estimator
 * - E-commerce: Instant Bundle Discount Calculator
 */
export const DomainInteractiveWidget: React.FC<DomainWidgetProps> = ({
  categoryId,
  domainName,
  brandName,
  onAction,
}) => {
  const [sliderA, setSliderA] = useState(25);
  const [sliderB, setSliderB] = useState(12);
  const [annual, setAnnual] = useState(true);
  const [choice, setChoice] = useState('Balanced');
  const [sandboxQuery, setSandboxQuery] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('07:15 PM');

  if (categoryId === 'technology') {
    const perSeat = annual ? 19 : 24;
    const total = sliderA * perSeat;
    return (
      <div className="th-u-card" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <div>
            <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--u-accent)', textTransform: 'uppercase' }}>
              Live Interactive Sandbox &amp; Pricing
            </span>
            <h3 style={{ margin: '4px 0 0', fontSize: '1.25rem' }}>Test {brandName} &amp; Estimate Seats</h3>
          </div>
          <button
            type="button"
            onClick={() => setAnnual(!annual)}
            className="th-u-btn-outline"
            style={{ padding: '6px 12px', fontSize: '0.78rem' }}
          >
            Billing: {annual ? 'Annual (20% Off)' : 'Monthly'}
          </button>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <input
            className="th-u-input"
            placeholder={`Try a live ${domainName} query (e.g. "Q4 conversion funnel")...`}
            value={sandboxQuery}
            onChange={(e) => setSandboxQuery(e.target.value)}
          />
          <button
            type="button"
            onClick={() => onAction(`Sandbox executed: "${sandboxQuery || 'Default telemetry query'}" (14ms)`)}
            className="th-u-btn-primary"
          >
            Run Live
          </button>
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 700, marginBottom: 6 }}>
            <span>Team Seats: {sliderA}</span>
            <span style={{ color: 'var(--u-accent)' }}>${total}/mo (${perSeat}/seat)</span>
          </div>
          <input type="range" min={1} max={100} value={sliderA} onChange={(e) => setSliderA(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--u-accent)' }} />
        </div>
      </div>
    );
  }

  if (categoryId === 'finance') {
    const amount = sliderA * 1000;
    const estMonthly = Math.round((amount * (1 + 0.058 * (sliderB / 12))) / sliderB);
    return (
      <div className="th-u-card" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--u-accent)', textTransform: 'uppercase' }}>
          Transparent Scenario Simulator
        </span>
        <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{domainName} Live Forecast</h3>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 600 }}>
            <span>Principal / Balance</span>
            <span>${amount.toLocaleString()}</span>
          </div>
          <input type="range" min={5} max={250} value={sliderA} onChange={(e) => setSliderA(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--u-accent)' }} />
        </div>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 600 }}>
            <span>Horizon (Months)</span>
            <span>{sliderB} Months</span>
          </div>
          <input type="range" min={6} max={60} step={6} value={sliderB} onChange={(e) => setSliderB(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--u-accent)' }} />
        </div>
        <div style={{ padding: 14, borderRadius: 'var(--u-radius)', background: 'color-mix(in srgb, var(--u-accent) 12%, transparent)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Projected Monthly Plan (5.8% APR/APY)</span>
          <strong style={{ fontSize: '1.35rem', color: 'var(--u-accent)' }}>${estMonthly.toLocaleString()}/mo</strong>
        </div>
      </div>
    );
  }

  if (categoryId === 'healthcare') {
    const guides: Record<string, string> = {
      Urgent: 'Recommended: Same-day Video Visit or Express Care (< 15 min wait).',
      Preventive: 'Recommended: Annual Biomarker Panel + Specialist Checkup.',
      Specialist: 'Recommended: Direct Specialist Consultation (48h availability).',
    };
    return (
      <div className="th-u-card" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--u-accent)', textTransform: 'uppercase' }}>
          Patient-First Care Triage
        </span>
        <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Quick Care &amp; Slot Finder</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {(['Urgent', 'Preventive', 'Specialist'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setChoice(k)}
              className={`th-u-nav-btn ${choice === k ? 'is-active' : ''}`}
              style={{ border: '1px solid var(--u-border)' }}
            >
              {k} Care
            </button>
          ))}
        </div>
        <div style={{ padding: 12, borderRadius: 'var(--u-radius)', background: 'color-mix(in srgb, var(--u-accent) 10%, transparent)', fontSize: '0.88rem' }}>
          {guides[choice] || guides.Urgent}
        </div>
        <button type="button" onClick={() => onAction(`Matched ${choice} Care slot for ${brandName}`)} className="th-u-btn-primary">
          Lock Next Available Slot
        </button>
      </div>
    );
  }

  if (categoryId === 'real-estate') {
    const price = sliderA * 25000;
    const est = Math.round((price * 0.8 * 0.065) / 12 + price * 0.001);
    return (
      <div className="th-u-card" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--u-accent)', textTransform: 'uppercase' }}>
          Instant Affordability &amp; HOA Estimator
        </span>
        <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Property Budget Calculator</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', fontWeight: 700 }}>
          <span>Property Value</span>
          <span style={{ color: 'var(--u-accent)' }}>${price.toLocaleString()}</span>
        </div>
        <input type="range" min={8} max={120} value={sliderA} onChange={(e) => setSliderA(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--u-accent)' }} />
        <div style={{ fontSize: '0.88rem', color: 'var(--u-muted)' }}>
          Est. Monthly (20% Down + Tax/HOA): <strong style={{ color: 'var(--u-text)' }}>${est.toLocaleString()}/mo</strong>
        </div>
      </div>
    );
  }

  if (categoryId === 'food-restaurant') {
    return (
      <div className="th-u-card" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--u-accent)', textTransform: 'uppercase' }}>
          Live Table &amp; Dietary Filter
        </span>
        <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Reserve Tonight’s Slot</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {['06:00 PM', '07:15 PM', '08:30 PM', '09:15 PM'].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSelectedSlot(s)}
              className={`th-u-nav-btn ${selectedSlot === s ? 'is-active' : ''}`}
              style={{ border: '1px solid var(--u-border)' }}
            >
              {s}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => onAction(`Table / Order held for ${selectedSlot} at ${brandName}`)} className="th-u-btn-primary">
          Confirm {selectedSlot} Slot
        </button>
      </div>
    );
  }

  if (categoryId === 'fitness') {
    const calories = Math.round(sliderA * 32 + 950);
    return (
      <div className="th-u-card" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--u-accent)', textTransform: 'uppercase' }}>
          Daily Calorie &amp; Training Target
        </span>
        <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Goal &amp; Macro Estimator</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 700 }}>
          <span>Body Weight: {sliderA + 40} kg</span>
          <span style={{ color: 'var(--u-accent)' }}>{calories} kcal/day</span>
        </div>
        <input type="range" min={10} max={80} value={sliderA} onChange={(e) => setSliderA(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--u-accent)' }} />
        <button type="button" onClick={() => onAction(`Generated ${calories} kcal plan for ${brandName}`)} className="th-u-btn-primary">
          Start 7-Day Trial With Plan
        </button>
      </div>
    );
  }

  // Travel, Education, E-commerce fallback: Interactive Vibe / Aid / Bundle Estimator
  const budget = sliderA * 100;
  return (
    <div className="th-u-card" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--u-accent)', textTransform: 'uppercase' }}>
        Interactive {domainName} Planner
      </span>
      <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Customize Your {domainName} Package</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {['Starter', 'Balanced', 'Signature VIP'].map((tier) => (
          <button
            key={tier}
            type="button"
            onClick={() => setChoice(tier)}
            className={`th-u-nav-btn ${choice === tier ? 'is-active' : ''}`}
            style={{ border: '1px solid var(--u-border)' }}
          >
            {tier}
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 700 }}>
        <span>Target Budget / Scope</span>
        <span style={{ color: 'var(--u-accent)' }}>${budget.toLocaleString()}</span>
      </div>
      <input type="range" min={2} max={100} value={sliderA} onChange={(e) => setSliderA(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--u-accent)' }} />
      <button type="button" onClick={() => onAction(`Built ${choice} (${domainName}) plan — $${budget.toLocaleString()}`)} className="th-u-btn-primary">
        Apply Custom Plan
      </button>
    </div>
  );
};
