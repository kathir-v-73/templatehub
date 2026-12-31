export function round2(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

/**
 * Standard reducing-balance EMI calculation.
 * Exact check: calculateEmi(100000, 12, 12) === 8884.88
 */
export function calculateEmi(principal: number, annualRatePct: number, months: number): {
  emi: number;
  totalPayment: number;
  totalInterest: number;
} {
  const p = Math.max(0, Math.min(principal || 0, 1_000_000_000));
  const m = Math.max(1, Math.min(Math.round(months || 1), 600));
  const rPct = Math.max(0, Math.min(annualRatePct || 0, 100));

  if (p <= 0) return { emi: 0, totalPayment: 0, totalInterest: 0 };
  if (rPct === 0) {
    const emi = round2(p / m);
    return { emi, totalPayment: round2(p), totalInterest: 0 };
  }
  const r = rPct / 100 / 12;
  const pow = Math.pow(1 + r, m);
  const rawEmi = (p * r * pow) / (pow - 1);
  const emi = round2(rawEmi);
  const totalPayment = round2(rawEmi * m);
  const totalInterest = round2(Math.max(0, totalPayment - p));
  return { emi, totalPayment, totalInterest };
}

/**
 * SIP Future Value (start-of-month / annuity due by default).
 * Exact check: calculateSip(5000, 12, 12, true).futureValue === 64046.64
 */
export function calculateSip(
  monthlyDeposit: number,
  annualRatePct: number,
  months: number,
  startOfMonth = true
): {
  invested: number;
  futureValue: number;
  estimatedGain: number;
} {
  const pmt = Math.max(0, Math.min(monthlyDeposit || 0, 100_000_000));
  const m = Math.max(1, Math.min(Math.round(months || 1), 600));
  const rPct = Math.max(0, Math.min(annualRatePct || 0, 100));
  const invested = round2(pmt * m);

  if (pmt <= 0) return { invested: 0, futureValue: 0, estimatedGain: 0 };
  if (rPct === 0) return { invested, futureValue: invested, estimatedGain: 0 };

  const r = rPct / 100 / 12;
  const fvRaw = pmt * ((Math.pow(1 + r, m) - 1) / r) * (startOfMonth ? 1 + r : 1);
  const futureValue = round2(fvRaw);
  const estimatedGain = round2(Math.max(0, futureValue - invested));
  return { invested, futureValue, estimatedGain };
}

/**
 * GST breakdown (CGST + SGST for intra-state, IGST for inter-state).
 * Exact check: calculateGst(1000, 18, false) => { cgst: 90, sgst: 90, igst: 0, total: 1180 }
 */
export function calculateGst(baseAmount: number, gstPct: number, interState = false): {
  base: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalTax: number;
  total: number;
} {
  const base = round2(Math.max(0, Math.min(baseAmount || 0, 1_000_000_000)));
  const pct = Math.max(0, Math.min(gstPct || 0, 100));
  const totalTax = round2(base * (pct / 100));
  if (interState) {
    return { base, cgst: 0, sgst: 0, igst: totalTax, totalTax, total: round2(base + totalTax) };
  }
  const half = round2(totalTax / 2);
  return { base, cgst: half, sgst: half, igst: 0, totalTax: round2(half * 2), total: round2(base + half * 2) };
}

export function buildEmiSchedule(principal: number, annualRatePct: number, months: number, maxRows = 12) {
  const p0 = Math.max(0, Math.min(principal || 0, 1_000_000_000));
  const m = Math.max(1, Math.min(Math.round(months || 1), 600));
  const { emi } = calculateEmi(p0, annualRatePct, m);
  const r = Math.max(0, annualRatePct) / 100 / 12;
  let bal = p0;
  const rows: { month: number; emi: number; principalPaid: number; interestPaid: number; balance: number }[] = [];
  for (let i = 1; i <= Math.min(m, maxRows); i++) {
    const interestPaid = round2(bal * r);
    const principalPaid = round2(Math.min(bal, Math.max(0, emi - interestPaid)));
    bal = round2(Math.max(0, bal - principalPaid));
    rows.push({ month: i, emi, principalPaid, interestPaid, balance: bal });
  }
  return rows;
}
