import { BaseLayoutId } from '../../types/template';

export type TechDomainId = 'saas' | 'it-services' | 'ai-startup' | 'cybersecurity' | 'mobile-app';

export interface TechPlanItem {
  id: string;
  name: string;
  tierBadge: string;
  monthlyPrice: number;
  summary: string;
  specs: string[];
  image: string;
}

export interface TechTemplateConfig {
  id: string;
  domainId: TechDomainId;
  layoutId: BaseLayoutId;
  brandName: string;
  badge: string;
  tagline: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  palette: { bg: string; surface: string; text: string; muted: string; primary: string; accent: string; border: string };
  fontHeading: string;
  fontBody: string;
  heroImage: string;
  showcaseImage: string;
  stats: { label: string; value: string }[];
  sandboxTitle: string;
  sandboxPromptDefault: string;
  sandboxOutputs: string[];
  sliderLabel: string;
  unitPricePerSlider: number;
  plans: TechPlanItem[];
  matrixRows: string[][];
  liveEvents: string[];
}

const LAYOUT_PALETTES: Record<BaseLayoutId, { bg: string; surface: string; text: string; muted: string; border: string; fontH: string; fontB: string }> = {
  corporate: { bg: '#F8FAFC', surface: '#FFFFFF', text: '#0F172A', muted: '#475569', border: '#E2E8F0', fontH: "'Plus Jakarta Sans', system-ui, sans-serif", fontB: "'Inter', system-ui, sans-serif" },
  dashboard: { bg: '#090D16', surface: '#111827', text: '#F9FAFB', muted: '#9CA3AF', border: '#1F2937', fontH: "'Space Grotesk', system-ui, sans-serif", fontB: "'IBM Plex Sans', system-ui, sans-serif" },
  editorial: { bg: '#FAF8F5', surface: '#FFFFFF', text: '#18181B', muted: '#52525B', border: '#E4E4E7', fontH: "'Sora', system-ui, sans-serif", fontB: "'Inter', system-ui, sans-serif" },
  visual: { bg: '#0D0B14', surface: '#161326', text: '#F5F3FF', muted: '#A7A0C8', border: '#2E284D', fontH: "'Space Grotesk', system-ui, sans-serif", fontB: "'DM Sans', system-ui, sans-serif" },
  'app-style': { bg: '#EEF2FF', surface: '#FFFFFF', text: '#1E1B4B', muted: '#4338CA', border: '#C7D2FE', fontH: "'Outfit', system-ui, sans-serif", fontB: "'Manrope', system-ui, sans-serif" },
};

const TECH_DOMAINS: Record<TechDomainId, {
  prefix: string;
  primary: string;
  accent: string;
  stats: { label: string; value: string }[];
  sandboxTitle: string;
  sandboxPromptDefault: string;
  sandboxOutputs: string[];
  sliderLabel: string;
  unitPricePerSlider: number;
  matrixRows: string[][];
  basePlans: Omit<TechPlanItem, 'image'>[];
  variants: Record<BaseLayoutId, { brandName: string; badge: string; headline: string; subheadline: string; ctaLabel: string }>;
}> = {
  saas: {
    prefix: 'sa',
    primary: '#4F46E5',
    accent: '#06B6D4',
    stats: [{ label: 'Events / Sec', value: '2.4M+' }, { label: 'SDK Size', value: '14 KB' }, { label: 'Uptime SLA', value: '99.99%' }, { label: 'Teams', value: '11K+' }],
    sandboxTitle: 'Live SDK Funnel & Feature Flag Sandbox',
    sandboxPromptDefault: 'signup_completed -> activated_workspace (7d cohort)',
    sandboxOutputs: [
      'Conversion Rate: 68.4% (+11.2% vs baseline) · p95 latency: 14ms',
      'Feature Flag "ai-copilot-v2" rolled out to 25% canary segment · 0 errors',
      'Warehouse Sync complete: 148,920 rows streamed to Snowflake in 1.8s',
    ],
    sliderLabel: 'Team Seats / Monthly Active Users (×10k)',
    unitPricePerSlider: 18,
    matrixRows: [
      ['Event Ingestion', 'Sub-20ms Edge Collector', '10M+ events/mo', 'SOC 2 Type II'],
      ['Feature Flags', 'Instant Kill-Switch', 'Unlimited Rules', 'Zero Cold Start'],
      ['Session Replay', 'DOM Diff + PII Masking', '90-Day Retention', 'HIPAA Ready'],
    ],
    basePlans: [
      { id: 'sa-1', name: 'Starter Cloud', tierBadge: 'Free Forever', monthlyPrice: 0, summary: 'Up to 100K events/mo, 3 seats, and unlimited feature flags.', specs: ['Funnel Analytics', '30-Day History', 'Community Slack'] },
      { id: 'sa-2', name: 'Growth Studio', tierBadge: 'Most Popular', monthlyPrice: 79, summary: '1M monthly events, session replay, and A/B experiments.', specs: ['Unlimited Seats', 'Session Replay', 'Jira & Slack Alerts'] },
      { id: 'sa-3', name: 'Scale Telemetry', tierBadge: 'High Volume', monthlyPrice: 249, summary: '10M events, Snowflake sync, and custom retention.', specs: ['Warehouse Sync', 'RBAC Permissions', 'Priority Support'] },
      { id: 'sa-4', name: 'Enterprise Dedicated', tierBadge: '99.99% SLA', monthlyPrice: 690, summary: 'Single-tenant EU/US cluster, SAML SSO, and BAA.', specs: ['SAML 2.0 SSO', 'HIPAA BAA', 'Dedicated Solutions Eng'] },
    ],
    variants: {
      corporate: { brandName: 'PulseGrid Cloud', badge: 'SOC 2 Type II · Product Analytics', headline: 'Ship Features Backed by Real User Proof.', subheadline: 'Unify product funnels, feature flags, and session replay in one 14 KB SDK.', ctaLabel: 'Start Free Trial' },
      dashboard: { brandName: 'MetricFlow Telemetry', badge: 'Real-Time SaaS Telemetry OS', headline: 'Every Funnel, Flag & Latency Spike Live.', subheadline: 'Monitor release health, canary rollouts, and retention cohorts from one console.', ctaLabel: 'Open Live Console' },
      editorial: { brandName: 'LinearDraft Studio', badge: 'Crafted Software Engineering', headline: 'Calm Analytics for High-Craft Teams.', subheadline: 'Zero bloated dashboards—clean product metrics, changelogs, and fast SQL exports.', ctaLabel: 'Read Docs & Start' },
      visual: { brandName: 'NeonStack Cloud', badge: 'Global Edge · 38 Regions', headline: 'Observe Every User Journey at Edge Speed.', subheadline: 'Interactive visual heatmaps, instant feature rollbacks, and automated cohort alerts.', ctaLabel: 'Launch Sandbox' },
      'app-style': { brandName: 'PocketOps SaaS', badge: 'Mobile Alerts & Approvals', headline: 'Approve Releases & Watch Metrics Anywhere.', subheadline: 'Instant mobile push alerts on conversion drops, errors, and flag rollouts.', ctaLabel: 'Get Mobile SDK' },
    },
  },
  'it-services': {
    prefix: 'it',
    primary: '#0284C7',
    accent: '#38BDF8',
    stats: [{ label: 'Response SLA', value: '< 12m' }, { label: 'Cloud Uptime', value: '99.98%' }, { label: 'Endpoints', value: '85K+' }, { label: 'Client CSAT', value: '98.4%' }],
    sandboxTitle: 'Cloud FinOps & SLA Audit Simulator',
    sandboxPromptDefault: 'Audit AWS us-east-1 EKS cluster + 120 employee laptops',
    sandboxOutputs: [
      'Estimated Cloud Waste Found: 28% ($4,200/mo idle RDS & unattached EBS)',
      'Zero-Trust MDM Check: 100% FileVault/BitLocker encryption verified',
      'Disaster Recovery Simulation: Multi-region RTO verified at 18 minutes',
    ],
    sliderLabel: 'Managed Endpoints & Cloud Workloads',
    unitPricePerSlider: 24,
    matrixRows: [
      ['Workplace Helpdesk', '15-Min SLA', '24/7 Tier-1 to Tier-3', 'Zero-Touch MDM'],
      ['Cloud & Kubernetes', '5-Min Pager', 'AWS, GCP & Azure', 'FinOps Included'],
      ['Disaster Recovery', 'RTO < 30m', 'Immutable Backups', 'Quarterly Drills'],
    ],
    basePlans: [
      { id: 'it-1', name: 'Essential Endpoint Care', tierBadge: '20–100 Seats', monthlyPrice: 499, summary: 'Automated laptop provisioning, patching, and 24/7 helpdesk.', specs: ['Mac & Windows MDM', '15-Min Ticket SLA', 'Automated Patching'] },
      { id: 'it-2', name: 'CloudOps & DevSecOps', tierBadge: 'Most Popular', monthlyPrice: 1290, summary: '24/7 NOC monitoring for AWS/GCP, Terraform, and CI/CD.', specs: ['Kubernetes SRE', '28% Avg FinOps Savings', 'SOC 2 Controls'] },
      { id: 'it-3', name: 'Hybrid Network Shield', tierBadge: 'Multi-Office', monthlyPrice: 2150, summary: 'SD-WAN, Wi-Fi 7 office architecture, and zero-trust VPN.', specs: ['Zero-Trust Access', 'Redundant Fiber', 'On-Site Dispatch'] },
      { id: 'it-4', name: 'Enterprise Dedicated NOC', tierBadge: '99.98% SLA', monthlyPrice: 4200, summary: 'Dedicated engineering pod, vCIO roadmap, and compliance.', specs: ['Dedicated Pod', 'ISO 27001 Audit Prep', 'Executive Quarterly'] },
    ],
    variants: {
      corporate: { brandName: 'Stratos Managed IT', badge: '15-Minute Guaranteed SLA', headline: 'Enterprise IT Reliability Without Overhead.', subheadline: 'Proactive cloud infrastructure, zero-touch laptop onboarding, and 24/7 engineering support.', ctaLabel: 'Request IT Audit' },
      dashboard: { brandName: 'NOCGuard Control', badge: 'Live Endpoint & Patch Telemetry', headline: 'Command Every Device, Cloud Node & SLA.', subheadline: 'Real-time ticket triage, compliance drift alerts, and cloud cost anomaly tracking.', ctaLabel: 'View NOC Status' },
      editorial: { brandName: 'InfraCraft Advisory', badge: 'Zero-Trust Cloud Architecture', headline: 'Resilient Infrastructure, Thoughtfully Engineered.', subheadline: 'Long-term platform reliability, clean cloud migrations, and calm SRE partnership.', ctaLabel: 'Book Consultation' },
      visual: { brandName: 'HyperMesh Systems', badge: 'Global 24/7 Engineering', headline: 'Always-On Cloud & Workforce Operations.', subheadline: 'Visual topology monitoring, instant failover drills, and turnkey global device shipping.', ctaLabel: 'Explore Topology' },
      'app-style': { brandName: 'HelpDesk Tap', badge: '1-Tap Employee IT Support', headline: 'IT Support That Answers in Under 12 Minutes.', subheadline: 'Employees request hardware, reset SSO, and escalate incidents right from Slack or mobile.', ctaLabel: 'Try HelpDesk Tap' },
    },
  },
  'ai-startup': {
    prefix: 'ai',
    primary: '#7C3AED',
    accent: '#EC4899',
    stats: [{ label: 'Token Speed', value: '420 tok/s' }, { label: 'Models', value: '24' }, { label: 'Context', value: '1M Tokens' }, { label: 'Privacy', value: 'Zero-Log' }],
    sandboxTitle: 'Interactive Model Inference & Prompt Lab',
    sandboxPromptDefault: 'Extract structured JSON invoice fields with 99.8% schema compliance',
    sandboxOutputs: [
      'Model: Synth-4-Turbo · Latency: 180ms · Schema Match: 100% Valid JSON',
      'RAG Grounding: 4 citations verified from internal knowledge index (0 hallucinations)',
      'Batch Eval Score: 96.4% accuracy across 500 enterprise test cases',
    ],
    sliderLabel: 'Monthly Inference Credits (Million Tokens)',
    unitPricePerSlider: 14,
    matrixRows: [
      ['Reasoning API', '180ms TTFT', 'Structured JSON + Tools', 'Zero Data Retention'],
      ['Enterprise RAG', 'Hybrid Vector+BM25', 'Citation Highlighting', 'RBAC Document ACL'],
      ['Fine-Tuning', 'LoRA & Full Weights', 'Dedicated H100 Cluster', 'Private VPC'],
    ],
    basePlans: [
      { id: 'ai-1', name: 'Developer Sandbox', tierBadge: 'Pay-As-You-Go', monthlyPrice: 0, summary: 'Free starter tokens, prompt playground, and REST/TS SDK.', specs: ['100K Free Tokens', 'Streaming SSE', 'Eval Playground'] },
      { id: 'ai-2', name: 'Pro Neural API', tierBadge: 'Most Popular', monthlyPrice: 99, summary: 'High-throughput endpoints, RAG pipelines, and eval suite.', specs: ['420 tok/s Priority', 'Vector Index Included', 'Team Prompt Hub'] },
      { id: 'ai-3', name: 'Team Fine-Tune', tierBadge: 'Custom Weights', monthlyPrice: 390, summary: 'Private LoRA tuning, guardrail policies, and audit logs.', specs: ['Custom Adapters', 'Zero-Retention SLA', 'SOC 2 Compliance'] },
      { id: 'ai-4', name: 'Dedicated GPU Cluster', tierBadge: 'Private VPC', monthlyPrice: 1850, summary: 'Single-tenant H100 inference inside your AWS/GCP VPC.', specs: ['Air-Gapped Option', '99.99% Uptime', 'ML Research Support'] },
    ],
    variants: {
      corporate: { brandName: 'SynthMind Research', badge: 'Zero-Retention Enterprise AI', headline: 'Production AI Agents With Verifiable Proof.', subheadline: 'Low-latency reasoning APIs, grounded enterprise RAG, and deterministic JSON outputs.', ctaLabel: 'Open Playground' },
      dashboard: { brandName: 'TensorOps Console', badge: 'Live GPU & Eval Telemetry', headline: 'Benchmark Prompts, Latency & Cost Live.', subheadline: 'Compare model checkpoints, monitor token throughput, and ship regression-free prompts.', ctaLabel: 'Launch Eval Console' },
      editorial: { brandName: 'Foundry Press AI', badge: 'Applied Alignment & Safety', headline: 'Reliable Intelligence Built on First Principles.', subheadline: 'Transparent safety benchmarks, interpretable citations, and calm human-in-the-loop tools.', ctaLabel: 'Read Research' },
      visual: { brandName: 'NovaCore Neural', badge: 'Multimodal Reasoning Engine', headline: 'Turn Documents, Code & Vision Into Action.', subheadline: 'Build autonomous workflows across text, tables, and diagrams in minutes.', ctaLabel: 'Try Multimodal' },
      'app-style': { brandName: 'PromptPal Pocket AI', badge: 'Voice & Workflow Assistant', headline: 'Run Verified AI Workflows From Your Phone.', subheadline: 'Trigger team automations, summarize meetings, and inspect citations on the go.', ctaLabel: 'Try Pocket AI' },
    },
  },
  cybersecurity: {
    prefix: 'cy',
    primary: '#059669',
    accent: '#38BDF8',
    stats: [{ label: 'Threats Blocked', value: '99.94%' }, { label: 'MTTR', value: '< 4 min' }, { label: 'Compliance', value: 'SOC2 / ISO' }, { label: 'SOC Team', value: '24/7/365' }],
    sandboxTitle: 'Real-Time Attack Surface & Zero-Trust Check',
    sandboxPromptDefault: 'Scan api.company.com + AWS IAM + S3 Bucket Posture',
    sandboxOutputs: [
      'Perimeter Scan: TLS 1.3 enforced · 0 critical CVEs · WAF active',
      'IAM Posture: 2 stale service keys flagged for automated 24h rotation',
      'SOC 2 Readiness Score: 94/100 · Automated evidence bundle ready',
    ],
    sliderLabel: 'Protected Cloud Assets & Identities (×10)',
    unitPricePerSlider: 22,
    matrixRows: [
      ['24/7 Managed SOC', '< 4m Containment', 'EDR + Cloud SIEM', 'Human Threat Hunters'],
      ['Penetration Testing', '48h Retest', 'OWASP + API + Cloud', 'Signed Attestation'],
      ['Compliance Autopilot', 'Continuous Evidence', 'SOC 2, ISO, HIPAA', 'Auditor Portal'],
    ],
    basePlans: [
      { id: 'cy-1', name: 'Startup Posture Scan', tierBadge: 'Baseline', monthlyPrice: 199, summary: 'Continuous external attack surface and cloud misconfig alerts.', specs: ['Daily CVE Scan', 'GitHub Secret Guard', 'Slack Alerts'] },
      { id: 'cy-2', name: 'ZeroTrust Growth', tierBadge: 'Most Popular', monthlyPrice: 590, summary: 'Managed EDR, SOC 2 autopilot, and quarterly pentesting.', specs: ['24/7 SIEM Triage', 'Compliance Evidence', 'SSO Enforcement'] },
      { id: 'cy-3', name: 'Red-Team & AppSec', tierBadge: 'Deep Defense', monthlyPrice: 1490, summary: 'Continuous API fuzzing, human pentests, and phishing drills.', specs: ['Human Red Team', 'CI/CD SAST Gate', 'Executive Board Report'] },
      { id: 'cy-4', name: 'Enterprise SOC Shield', tierBadge: '< 4m MTTR', monthlyPrice: 3400, summary: 'Dedicated threat hunters, IR retainer, and multi-cloud MDR.', specs: ['15-Min IR Retainer', 'Custom SIEM Rules', 'HIPAA / PCI-DSS'] },
    ],
    variants: {
      corporate: { brandName: 'AegisZero Security', badge: '24/7 Managed Detection & Response', headline: 'Contain Threats in Minutes, Not Months.', subheadline: 'Unified cloud posture, managed 24/7 SOC, and automated SOC 2 / ISO 27001 compliance.', ctaLabel: 'Run Posture Scan' },
      dashboard: { brandName: 'SOCShield Sentinel', badge: 'Live SIEM & Threat Telemetry', headline: 'Every Endpoint, Alert & Identity Hardened.', subheadline: 'Real-time CVE telemetry, automated key quarantine, and live compliance scoring.', ctaLabel: 'Open SOC Feed' },
      editorial: { brandName: 'CipherAudit Chronicle', badge: 'Independent Security Research', headline: 'Clear-Eyed Defense for Modern Engineering.', subheadline: 'Zero fear-mongering—actionable pentest reports, threat briefs, and clean remediations.', ctaLabel: 'View Reports' },
      visual: { brandName: 'NightWatch Cyber', badge: 'Attack Surface & Red Team', headline: 'See Your Cloud Like an Attacker—First.', subheadline: 'Continuous perimeter mapping, automated exploit validation, and instant remediation.', ctaLabel: 'Map Surface' },
      'app-style': { brandName: 'ZeroTrust Pocket', badge: 'Instant Breach & MFA Alerts', headline: 'Approve Access & Lock Compromised Keys Fast.', subheadline: 'Mobile SOC incident triage, biometric step-up approvals, and live posture scores.', ctaLabel: 'Check Readiness' },
    },
  },
  'mobile-app': {
    prefix: 'ma',
    primary: '#EC4899',
    accent: '#8B5CF6',
    stats: [{ label: 'App Rating', value: '4.9 ★' }, { label: 'Offline Sync', value: 'Instant' }, { label: 'Platforms', value: 'iOS + Android' }, { label: 'Downloads', value: '1.8M+' }],
    sandboxTitle: 'Interactive Mobile Workflow & Sync Simulator',
    sandboxPromptDefault: 'Sync 140 offline voice notes & daily focus streaks across iOS + Mac',
    sandboxOutputs: [
      'CRDT Delta Sync complete in 42ms · End-to-end encrypted with device key',
      'Home Screen Widget updated: 14-day focus streak + 3 priority tasks',
      'Export Ready: Markdown, PDF, and Apple Calendar two-way sync active',
    ],
    sliderLabel: 'Team / Family Workspace Seats',
    unitPricePerSlider: 9,
    matrixRows: [
      ['Offline-First Engine', 'Zero-Latency Local DB', 'iOS, Android, Mac', 'CRDT Conflict-Free'],
      ['Privacy & Encryption', 'On-Device Keys', 'Biometric Lock', 'Zero Ad Trackers'],
      ['Smart Widgets', 'Lock Screen + Watch', 'Voice Capture', 'Siri / Assistant Shortcuts'],
    ],
    basePlans: [
      { id: 'ma-1', name: 'Personal Free', tierBadge: 'iOS & Android', monthlyPrice: 0, summary: 'Unlimited local notes, habits, and core widgets on 1 device.', specs: ['Offline Mode', 'FaceID Lock', 'Export Markdown'] },
      { id: 'ma-2', name: 'Pro Sync Pass', tierBadge: 'Most Popular', monthlyPrice: 9, summary: 'Encrypted cross-device sync, voice transcription, and themes.', specs: ['Unlimited Devices', 'Voice-to-Task AI', 'Custom App Icons'] },
      { id: 'ma-3', name: 'Creator Studio', tierBadge: 'Power Users', monthlyPrice: 19, summary: 'Shared collections, calendar two-way sync, and API webhooks.', specs: ['Calendar Sync', 'Shared Spaces', 'Automation Webhooks'] },
      { id: 'ma-4', name: 'Team Workspace', tierBadge: 'Collaborative', monthlyPrice: 49, summary: 'Shared mobile workspaces, admin controls, and SSO.', specs: ['Up to 10 Members', 'Audit Trail', 'Priority Support'] },
    ],
    variants: {
      corporate: { brandName: 'FlowNote Mobile', badge: 'Apple Design Award Finalist', headline: 'Capture Ideas at the Speed of Thought.', subheadline: 'Offline-first mobile workspace with instant voice capture, widgets, and encrypted sync.', ctaLabel: 'Download App' },
      dashboard: { brandName: 'AppTelemetry Live', badge: 'Cross-Platform Sync Engine', headline: 'One Workspace Across Phone, Watch & Desktop.', subheadline: 'Real-time CRDT sync diagnostics, keyboard shortcuts, and custom webhook automations.', ctaLabel: 'Explore Sync' },
      editorial: { brandName: 'Kanso Daily Journal', badge: 'Calm Minimalist Design', headline: 'A Quiet Digital Notebook With Zero Clutter.', subheadline: 'Thoughtful typography, distraction-free writing, and private end-to-end encryption.', ctaLabel: 'Read Story' },
      visual: { brandName: 'PulseBeat Social', badge: 'Interactive Widgets & Themes', headline: 'Expressive Mobile Craft You Love Opening.', subheadline: 'Vibrant custom themes, interactive lock-screen widgets, and fluid 120Hz gestures.', ctaLabel: 'Preview Screens' },
      'app-style': { brandName: 'SnapHabit App', badge: '1-Tap Streaks & Micro-Widgets', headline: 'Build Daily Momentum in 10 Seconds a Day.', subheadline: 'Interactive streak simulator, tactile haptics, and instant App Store / Play Store links.', ctaLabel: 'Start Streak' },
    },
  },
};

const EDITION_TECH_FLAVOR: Record<BaseLayoutId, {
  planSuffix: string[];
  priceFactor: number;
  statTag: { label: string; value: string };
  sandboxPrefix: string;
  eventTag: string;
}> = {
  corporate: {
    planSuffix: ['Standard', 'Business', 'Enterprise', 'Dedicated'],
    priceFactor: 1,
    statTag: { label: 'SOC 2 Audit', value: 'Passed' },
    sandboxPrefix: 'Enterprise Suite',
    eventTag: 'Annual SLA signed by Northstar Corp',
  },
  dashboard: {
    planSuffix: ['Telemetry Core', 'Live Ops Pro', 'Cluster Mesh', 'Dedicated NOC'],
    priceFactor: 1.15,
    statTag: { label: 'Stream Sync', value: '8ms p99' },
    sandboxPrefix: 'Real-Time Stream',
    eventTag: 'Canary rollout verified · 0 regressions',
  },
  editorial: {
    planSuffix: ['Studio Craft', 'Editorial Pro', 'Atelier Scale', 'Private Press'],
    priceFactor: 0.9,
    statTag: { label: 'Craft Score', value: '4.95 ★' },
    sandboxPrefix: 'Clean Architecture',
    eventTag: 'New engineering dispatch published',
  },
  visual: {
    planSuffix: ['Creator Edge', 'Visual Lab', 'HyperScale', 'Global Mesh'],
    priceFactor: 1.08,
    statTag: { label: 'Edge Nodes', value: '38 PoPs' },
    sandboxPrefix: 'Interactive Stage',
    eventTag: '38 global edge nodes healthy',
  },
  'app-style': {
    planSuffix: ['Pocket Free', 'Mobile Pass', 'Team Tap', 'Fleet Sync'],
    priceFactor: 0.85,
    statTag: { label: 'Mobile SDK', value: '12 KB' },
    sandboxPrefix: 'Instant Tap',
    eventTag: 'Push alert latency: 42ms global',
  },
};

export const TECH25_CONFIGS: Record<string, TechTemplateConfig> = (() => {
  const out: Record<string, TechTemplateConfig> = {};
  (Object.keys(TECH_DOMAINS) as TechDomainId[]).forEach((domainId) => {
    const d = TECH_DOMAINS[domainId];
    (['corporate', 'dashboard', 'editorial', 'visual', 'app-style'] as BaseLayoutId[]).forEach((layoutId, idx) => {
      const n = idx + 1;
      const lp = LAYOUT_PALETTES[layoutId];
      const v = d.variants[layoutId];
      const fl = EDITION_TECH_FLAVOR[layoutId];
      const id = `${domainId}-${layoutId}`;
      out[id] = {
        id,
        domainId,
        layoutId,
        brandName: v.brandName,
        badge: v.badge,
        tagline: v.subheadline,
        headline: v.headline,
        subheadline: v.subheadline,
        ctaLabel: v.ctaLabel,
        palette: { bg: lp.bg, surface: lp.surface, text: lp.text, muted: lp.muted, primary: d.primary, accent: d.accent, border: lp.border },
        fontHeading: lp.fontH,
        fontBody: lp.fontB,
        heroImage: `/images/open-source/${domainId}/${((n - 1) % 6) + 1}.jpg`,
        showcaseImage: `/images/open-source/${domainId}/${(n % 6) + 1}.jpg`,
        stats: [...d.stats.slice(0, 3), fl.statTag],
        sandboxTitle: `${v.brandName} · ${fl.sandboxPrefix}`,
        sandboxPromptDefault: `[${fl.sandboxPrefix}] ${d.sandboxPromptDefault}`,
        sandboxOutputs: d.sandboxOutputs.map((o) => `[${v.brandName}] ${o}`),
        sliderLabel: `${v.brandName} — ${d.sliderLabel}`,
        unitPricePerSlider: Math.max(5, Math.round(d.unitPricePerSlider * fl.priceFactor)),
        matrixRows: d.matrixRows.map((row) => [row[0], `${row[1]} (${fl.planSuffix[1]})`, row[2], row[3]]),
        liveEvents: [
          `${v.brandName}: ${fl.eventTag}`,
          `${d.sandboxOutputs[0]}`,
          `All 3 global clusters operational · p95 < 19ms`,
        ],
        plans: d.basePlans.map((p, i) => ({
          ...p,
          id: `${id}-${p.id}`,
          name: `${v.brandName.split(' ')[0]} ${fl.planSuffix[i] || p.name}`,
          monthlyPrice: p.monthlyPrice === 0 ? 0 : Math.round(p.monthlyPrice * fl.priceFactor + idx * 7),
          summary: `${v.brandName} ${fl.planSuffix[i]}: ${p.summary}`,
          specs: [...p.specs, `${fl.statTag.label}: ${fl.statTag.value}`],
          image: `/images/open-source/${domainId}/${((i + n) % 6) + 1}.jpg`,
        })),
      };
    });
  });
  return out;
})();
