import { BaseLayoutId } from '../../types/template';

export interface MfgCatalogItem {
  sku: string;
  name: string;
  category: string;
  specBadge: string;
  toleranceOrGrade: string;
  moq: string;
  leadTime: string;
  unitPrice: string;
  description: string;
  image: string;
}

export interface MfgTemplateConfig {
  id: string;
  domainId: 'automobile-parts' | 'textiles' | 'machinery' | 'chemicals' | 'packaging';
  layoutId: BaseLayoutId;
  brandName: string;
  certBadge: string;
  tagline: string;
  accentColor: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroImage: string;
  stats: { label: string; value: string }[];
  interactiveToolTitle: string;
  interactiveToolType: 'rfq' | 'sample' | 'demo' | 'bulk' | 'calculator';
  specColumns: string[];
  specRows: string[][];
  items: MfgCatalogItem[];
  rfqOptions: string[];
  qaNotes: { title: string; detail: string }[];
}

interface DomainBase {
  domainId: 'automobile-parts' | 'textiles' | 'machinery' | 'chemicals' | 'packaging';
  interactiveToolTitle: string;
  interactiveToolType: 'rfq' | 'sample' | 'demo' | 'bulk' | 'calculator';
  specColumns: string[];
  specRows: string[][];
  rfqOptions: string[];
  qaNotes: { title: string; detail: string }[];
  variants: Record<
    BaseLayoutId,
    {
      brandName: string;
      certBadge: string;
      tagline: string;
      accentColor: string;
      heroHeadline: string;
      heroSubheadline: string;
      heroImage: string;
      stats: { label: string; value: string }[];
      items: MfgCatalogItem[];
    }
  >;
}

const DOMAIN_BASES: Record<string, DomainBase> = {
  'automobile-parts': {
    domainId: 'automobile-parts',
    interactiveToolTitle: 'OEM RFQ Desk',
    interactiveToolType: 'rfq',
    specColumns: ['Component Family', 'Alloy / Material', 'Tolerance', 'MOQ & Lead Time'],
    specRows: [
      ['EV Inverter & Cold Plates', '6061-T6 / A356 Aluminum', '±0.010 mm', '500 units · 3 Weeks'],
      ['Precision Rotor & Drive Shafts', '4140 / 4340 Alloy Steel', '±0.005 mm', '1,000 units · 2 Weeks'],
      ['Forged Control Arms', '6082 Forged Aluminum', '±0.020 mm', '250 units · 4 Weeks'],
    ],
    rfqOptions: ['CNC Precision Machining (5-Axis)', 'High-Pressure Aluminum Die Casting', 'EV Thermal Cold Plates'],
    qaNotes: [
      { title: 'PPAP Level 3 & IMDS Ready', detail: 'Full dimensional reports, material certs, and FMEA packages included with every first-article lot.' },
      { title: 'JIT Bonded Warehousing', detail: 'Regional safety stock hubs in Detroit, Stuttgart, and Pune.' },
    ],
    variants: {
      corporate: {
        brandName: 'TorqueForge Precision',
        certBadge: 'IATF 16949:2016 · ZERO-DEFECT PPM < 8',
        tagline: 'Tier-1 CNC powertrain and forged chassis assemblies.',
        accentColor: '#DC2626',
        heroHeadline: 'Precision Automotive Components at OEM Scale.',
        heroSubheadline: '5-axis CNC machining, high-pressure aluminum die casting, and 100% inline laser CMM inspection.',
        heroImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Annual Output', value: '14M Parts' }, { label: 'Tolerance', value: '±0.005mm' }, { label: 'Quality PPM', value: '< 8' }, { label: 'OEM Partners', value: '42' }],
        items: [
          { sku: 'TF-EV-401', name: 'Liquid-Cooled EV Inverter Housing', category: 'EV Thermal', specBadge: 'Leak Tested', toleranceOrGrade: '±0.01mm · 6061-T6', moq: '500 pcs', leadTime: '21d', unitPrice: '$42.50/pc', description: 'Vacuum-brazed micro-channel cold plate for 800V inverters.', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80' },
          { sku: 'TF-PT-208', name: 'CNC Helical E-Axle Rotor Shaft', category: 'Powertrain', specBadge: '60 HRC', toleranceOrGrade: '±0.005mm · 4340', moq: '1,000 pcs', leadTime: '14d', unitPrice: '$28.90/pc', description: '5-axis turned & ground hollow shaft balanced to ISO 1940.', image: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&w=800&q=80' },
        ],
      },
      dashboard: {
        brandName: 'AutoMetric Forge OS',
        certBadge: 'LIVE PLANT TELEMETRY · 99.4% OEE',
        tagline: 'Real-time CNC cell capacity, SPC tolerance logs, and automated OEM dispatch.',
        accentColor: '#F59E0B',
        heroHeadline: 'Live OEM Production & SPC Control.',
        heroSubheadline: 'Monitor 64 active 5-axis cells, batch CMM pass rates, and schedule JIT releases.',
        heroImage: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Active CNC Cells', value: '64 / 66' }, { label: 'First-Pass Yield', value: '99.7%' }, { label: 'Today Dispatched', value: '18,400' }, { label: 'SPC Cpk', value: '1.82' }],
        items: [
          { sku: 'AM-CELL-09', name: 'Transmission Valve Body Casting', category: 'Die Casting', specBadge: 'Cpk 1.85', toleranceOrGrade: '±0.012mm · ADC12', moq: '500 pcs', leadTime: '12d', unitPrice: '$34.00/pc', description: 'High-pressure vacuum die cast valve body with 18 CNC-reamed bores.', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80' },
          { sku: 'AM-HUB-44', name: 'Wheel Bearing Hub Flange', category: 'Chassis', specBadge: 'Induction Hardened', toleranceOrGrade: '±0.006mm · S45C', moq: '800 pcs', leadTime: '10d', unitPrice: '$19.50/pc', description: 'Precision forged hub with integrated ABS tone ring.', image: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&w=800&q=80' },
        ],
      },
      editorial: {
        brandName: 'Atelier Chassis Works',
        certBadge: 'BESPOKE MOTORSPORT & HERITAGE ALLOYS',
        tagline: 'Low-volume billet suspension, magnesium uprights, and hypercar driveline craft.',
        accentColor: '#92400E',
        heroHeadline: 'Forged in Billet. Proven on Track.',
        heroSubheadline: 'Small-batch 7075-T6 uprights, titanium fasteners, and bespoke prototype runs for performance marques.',
        heroImage: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Prototype Lead', value: '7 Days' }, { label: 'Billet Grade', value: '7075-T6' }, { label: 'NDT Inspection', value: '100%' }, { label: 'Race Teams', value: '18' }],
        items: [
          { sku: 'AC-CAL-06', name: 'Monoblock 6-Piston Billet Caliper', category: 'Braking', specBadge: 'Anodized', toleranceOrGrade: '±0.005mm · 7075', moq: '50 pcs', leadTime: '14d', unitPrice: '$185.00/pc', description: 'Machined from solid aerospace billet with titanium pistons.', image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80' },
          { sku: 'AC-UPR-12', name: 'Magnesium Rear Upright Assembly', category: 'Suspension', specBadge: 'Ultralight', toleranceOrGrade: '±0.01mm · AZ91D', moq: '25 pcs', leadTime: '21d', unitPrice: '$310.00/pc', description: 'Topology-optimized upright saving 1.9 kg unsprung mass per corner.', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80' },
        ],
      },
      visual: {
        brandName: 'ApexEV Dynamics',
        certBadge: '800V EV POWERTRAIN & THERMAL SYSTEMS',
        tagline: 'Next-generation battery enclosures, busbars, and liquid-cooled stator housings.',
        accentColor: '#38BDF8',
        heroHeadline: 'Powering Electric Mobility at 800 Volts.',
        heroSubheadline: 'Lightweight extruded battery trays and precision copper busbars engineered for next-gen EVs.',
        heroImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Thermal Drop', value: '-14°C' }, { label: 'Weight Saved', value: '34%' }, { label: 'Laser Welds', value: '100%' }, { label: 'EV Platforms', value: '16' }],
        items: [
          { sku: 'EV-TRAY-800', name: 'Friction-Stir Welded Battery Tray', category: 'EV Enclosure', specBadge: 'IP68 Sealed', toleranceOrGrade: '±0.15mm · 6063-T6', moq: '100 pcs', leadTime: '25d', unitPrice: '$240.00/pc', description: 'Crash-rated underbody battery housing with integrated cooling channels.', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80' },
          { sku: 'EV-BUS-04', name: 'Insulated Copper Cell Busbar Set', category: 'HV Connect', specBadge: '99.9% Cu', toleranceOrGrade: '±0.05mm · C11000', moq: '2,000 pcs', leadTime: '10d', unitPrice: '$6.40/pc', description: 'Ultrasonically welded multi-layer copper busbar with polyamide coating.', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80' },
        ],
      },
      'app-style': {
        brandName: 'PartDrop Express',
        certBadge: 'INSTANT CAD QUOTE · 5-DAY RAPID CNC',
        tagline: 'Upload specs, pick alloy & finish, and order rapid automotive prototypes online.',
        accentColor: '#EA580C',
        heroHeadline: 'Rapid CNC Auto Parts in 5 Days.',
        heroSubheadline: 'Instant DFM feedback and transparent unit pricing for brackets, spacers, and manifolds.',
        heroImage: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Express Ship', value: '5 Days' }, { label: 'Min Order', value: '1 Part' }, { label: 'Alloys Stocked', value: '28' }, { label: 'Instant Quote', value: '24/7' }],
        items: [
          { sku: 'PD-BRK-01', name: 'CNC Billet Sensor & Turbo Bracket', category: 'Brackets', specBadge: '5-Day Ship', toleranceOrGrade: '±0.02mm · 6061', moq: '10 pcs', leadTime: '5d', unitPrice: '$14.20/pc', description: 'Quick-turn anodized mounting bracket for engine bay sensors.', image: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&w=800&q=80' },
          { sku: 'PD-FLG-22', name: 'Stainless V-Band Exhaust Flange', category: 'Exhaust', specBadge: '304L SS', toleranceOrGrade: '±0.015mm · 304L', moq: '25 pcs', leadTime: '5d', unitPrice: '$18.80/pc', description: 'CNC-lathed interlocking V-band flange for zero-leak exhaust joints.', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80' },
        ],
      },
    },
  },

  textiles: {
    domainId: 'textiles',
    interactiveToolTitle: 'Mill Sample & Lab Dip Order',
    interactiveToolType: 'sample',
    specColumns: ['Fabric Code', 'Composition & GSM', 'Finish / Cert', 'MOQ & Price'],
    specRows: [
      ['LC-FT380', '100% GOTS Organic Cotton · 380 GSM', 'Pre-Shrunk Enzyme Wash', '300 yds · $6.80/yd'],
      ['LC-RP110', '100% Recycled Nylon · 110 GSM', 'PFC-Free DWR · GRS', '500 yds · $5.40/yd'],
      ['LC-FL175', '100% Belgian Flax Linen · 175 GSM', 'Aero-Washed · OEKO-TEX', '300 yds · $9.20/yd'],
    ],
    rfqOptions: ['Organic Cotton Swatch Book (24 Colors)', 'Performance Activewear Pack', 'Custom Pantone TPX Lab Dip'],
    qaNotes: [
      { title: 'Zero-Liquid-Discharge Dyeing', detail: '92% process water recovered and purified via closed-loop reverse osmosis.' },
      { title: 'Spectrophotometer Color Lock', detail: 'Delta-E < 0.8 color consistency guaranteed across every dye lot.' },
    ],
    variants: {
      corporate: {
        brandName: 'LoomCraft Technical Mills',
        certBadge: 'GOTS ORGANIC · OEKO-TEX STANDARD 100',
        tagline: 'Vertically integrated organic weaving & low-water dye houses.',
        accentColor: '#B45309',
        heroHeadline: 'Sustainable Fabrics Woven for Global Brands.',
        heroSubheadline: 'Custom mill runs from 300 yards, 5-day Pantone TPX lab dips, and closed-loop dyeing.',
        heroImage: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Monthly Output', value: '1.2M Yds' }, { label: 'Water Recycled', value: '92%' }, { label: 'Custom MOQ', value: '300 yds' }, { label: 'Lab Dip', value: '5 Days' }],
        items: [
          { sku: 'LC-FT380', name: '380 GSM Heavy Organic French Terry', category: 'Organic Cotton', specBadge: 'GOTS', toleranceOrGrade: '380 GSM · 62"', moq: '300 yds', leadTime: '14d', unitPrice: '$6.80/yd', description: 'Combed ring-spun organic cotton with crisp loopback interior.', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80' },
          { sku: 'LC-RP110', name: 'AeroDry Recycled Ripstop Shell', category: 'Performance', specBadge: 'PFC-Free DWR', toleranceOrGrade: '110 GSM · 58"', moq: '500 yds', leadTime: '18d', unitPrice: '$5.40/yd', description: 'High-tenacity micro-ripstop woven from ocean nylon.', image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80' },
        ],
      },
      dashboard: {
        brandName: 'WeaveOS Mill Control',
        certBadge: 'LIVE DYE-VAT TELEMETRY · DELTA-E < 0.6',
        tagline: 'Track active jacquard looms, lab-dip approvals, and greige inventory in real time.',
        accentColor: '#10B981',
        heroHeadline: 'Live Loom & Dye-House Production.',
        heroSubheadline: 'Monitor 120 air-jet looms, real-time water recovery, and Pantone batch approvals.',
        heroImage: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Active Looms', value: '118 / 120' }, { label: 'Greige Stock', value: '420K yds' }, { label: 'Lab Dip Pass', value: '98.4%' }, { label: 'Water Saved', value: '4.2M L' }],
        items: [
          { sku: 'WO-JQD-290', name: 'Double-Knit Interlock 290 GSM', category: 'Knits', specBadge: 'In-Stock Greige', toleranceOrGrade: '290 GSM · 64"', moq: '200 yds', leadTime: '7d', unitPrice: '$5.90/yd', description: 'Smooth-face double knit ready for custom reactive piece-dyeing.', image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80' },
          { sku: 'WO-TWL-340', name: 'Workwear Organic Bull Twill', category: 'Wovens', specBadge: 'Sanforized', toleranceOrGrade: '340 GSM · 59"', moq: '300 yds', leadTime: '10d', unitPrice: '$7.40/yd', description: '3x1 left-hand twill built for chore coats and utility trousers.', image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80' },
        ],
      },
      editorial: {
        brandName: 'Selvedge & Flax Atelier',
        certBadge: 'BELGIAN FLAX & SHUTTLE-LOOM DENIM',
        tagline: 'Heritage shuttle-loomed linen, raw selvedge, and botanical indigo vats.',
        accentColor: '#7C2D12',
        heroHeadline: 'Woven Slowly on Vintage Shuttle Looms.',
        heroSubheadline: 'Undyed European flax, natural madder pigments, and textured slub yarns with unmistakable character.',
        heroImage: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Shuttle Looms', value: '24' }, { label: 'Natural Dyes', value: '18 Hues' }, { label: 'Flax Origin', value: 'Flanders' }, { label: 'Plastic Trim', value: '0%' }],
        items: [
          { sku: 'SF-FLX-175', name: 'Belgian Flax Washed Shirting Linen', category: 'Linen', specBadge: 'Rain-Fed', toleranceOrGrade: '175 GSM · 56"', moq: '150 yds', leadTime: '15d', unitPrice: '$9.20/yd', description: 'Enzyme-washed European flax with breathable open weave.', image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80' },
          { sku: 'SF-SLV-14', name: '14 oz Natural Indigo Selvedge', category: 'Selvedge', specBadge: 'Red-Line', toleranceOrGrade: '14 oz · 31" Narrow', moq: '200 yds', leadTime: '21d', unitPrice: '$13.80/yd', description: 'Rope-dyed natural indigo warp with unbleached ecru weft.', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80' },
        ],
      },
      visual: {
        brandName: 'KinetiKnit Performance Lab',
        certBadge: '3D KNITWEAR & UPF 50+ TECHNICAL YARNS',
        tagline: 'Seamless 3D-knitted uppers, graphene thermal fleece, and laser-perforated mesh.',
        accentColor: '#06B6D4',
        heroHeadline: 'Smart Textiles Engineered for Motion.',
        heroSubheadline: '4-way stretch recycled polyamides, moisture-wicking merino grids, and abrasion-proof Cordura.',
        heroImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Stretch Recovery', value: '99.2%' }, { label: 'UPF Rating', value: '50+' }, { label: 'Martindale', value: '80K Cycles' }, { label: 'Dry Speed', value: '2x Fast' }],
        items: [
          { sku: 'KK-MR-220', name: 'Merino-Tencel Active Jersey', category: 'Active Knit', specBadge: 'Odor-Control', toleranceOrGrade: '220 GSM · 60"', moq: '300 yds', leadTime: '14d', unitPrice: '$11.50/yd', description: 'Thermoregulating base-layer knit for running and alpine wear.', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80' },
          { sku: 'KK-CRD-185', name: '4-Way Stretch Cordura Trail Weave', category: 'Technical', specBadge: 'Abrasion 80K', toleranceOrGrade: '185 GSM · 58"', moq: '400 yds', leadTime: '16d', unitPrice: '$8.90/yd', description: 'Tear-resistant double-weave with breathable micro-grid back.', image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80' },
        ],
      },
      'app-style': {
        brandName: 'SwatchBox Direct',
        certBadge: '48-HOUR SWATCH PACKS · NO MINIMUM SAMPLE YARDAGE',
        tagline: 'Order physical fabric hangers, Pantone cards, and 5-yard designer cuts online.',
        accentColor: '#DB2777',
        heroHeadline: 'Order Mill Swatches in 2 Taps.',
        heroSubheadline: 'Curated designer sample packs shipped via DHL Express in 48 hours—credited 100% toward bulk.',
        heroImage: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Swatch Dispatch', value: '48 hrs' }, { label: 'Sample Cut', value: '5 Yards' }, { label: 'Ready Colors', value: '140+' }, { label: 'Credit Back', value: '100%' }],
        items: [
          { sku: 'SB-PACK-01', name: 'Essential Streetwear Swatch Book', category: 'Swatch Books', specBadge: 'Free Shipping', toleranceOrGrade: '24 Fabrics · 300–500 GSM', moq: '1 Book', leadTime: '2d', unitPrice: '$29.00', description: 'Includes French Terry, Fleece, Heavy Jersey, and Ribbing.', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80' },
          { sku: 'SB-CUT-05', name: '5-Yard Designer Sample Bolt', category: 'Sample Cuts', specBadge: 'In Stock', toleranceOrGrade: 'Any Ready Color', moq: '5 yds', leadTime: '3d', unitPrice: '$49.00', description: 'Fast cut-and-sew sample yardage for showroom prototypes.', image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80' },
        ],
      },
    },
  },

  machinery: {
    domainId: 'machinery',
    interactiveToolTitle: 'Factory Cutting Demo',
    interactiveToolType: 'demo',
    specColumns: ['Machine Model', 'Power & Envelope', 'Repeatability', 'Lead Time & Price'],
    specRows: [
      ['KH-500 5-Axis CNC Mill', '35 kW · 18,000 RPM · 600mm', '±0.002 mm', '6 Weeks · $148,000'],
      ['LaserPro 12kW Fiber', '12 kW · 3000 × 1500 mm Bed', '±0.015 mm', '4 Weeks · $112,000'],
      ['RoboPallet X4 Arm', '180 kg Payload · 6-Axis', '±0.050 mm', '3 Weeks · $68,500'],
    ],
    rfqOptions: ['KH-500 5-Axis CNC Live Trial', 'LaserPro 12kW Sample Cut', 'RoboPallet Factory Audit'],
    qaNotes: [
      { title: '48-Hour Spare Parts Guarantee', detail: 'Regional parts depots stock 98% of wear components.' },
      { title: 'Predictive Vibration Telemetry', detail: 'Cloud sensor suite alerts operators weeks before bearing wear occurs.' },
    ],
    variants: {
      corporate: {
        brandName: 'Kinetics Heavy Systems',
        certBadge: 'CE & UL CERTIFIED · 5-YEAR SPINDLE WARRANTY',
        tagline: 'Turnkey 5-axis CNC centers, fiber lasers, and industrial robotics.',
        accentColor: '#CA8A04',
        heroHeadline: 'Industrial Automation Built for 24/7 Duty.',
        heroSubheadline: 'High-torque CNC machining centers, 12kW fiber lasers, and 6-axis palletizers with predictive telemetry.',
        heroImage: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Installs', value: '3,400+' }, { label: 'Warranty', value: '5 Years' }, { label: 'Uptime', value: '99.1%' }, { label: 'Engineers', value: '120+' }],
        items: [
          { sku: 'KH-500-5AX', name: 'KH-500 5-Axis Trunnion CNC Center', category: 'CNC Mills', specBadge: '±0.002 mm', toleranceOrGrade: '18,000 RPM · HSK-A63', moq: '1 Unit', leadTime: '6 Wks', unitPrice: '$148,000', description: 'Mineral-cast rigid bed with simultaneous 5-axis contouring.', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80' },
          { sku: 'LP-12KW-FBR', name: 'LaserPro 12kW Fiber Sheet Cutter', category: 'Laser Systems', specBadge: 'Auto-Focus', toleranceOrGrade: '3000×1500mm · 35mm', moq: '1 Unit', leadTime: '4 Wks', unitPrice: '$112,000', description: 'Dual-pallet shuttle table with nitrogen clean cutting.', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80' },
        ],
      },
      dashboard: {
        brandName: 'RoboCell Command',
        certBadge: 'OPC-UA TELEMETRY · LIGHTS-OUT AUTOMATION',
        tagline: 'Connected robotic palletizing cells, cobot welders, and fleet OEE monitoring.',
        accentColor: '#0EA5E9',
        heroHeadline: 'Lights-Out Robotic Cell Orchestration.',
        heroSubheadline: 'Deploy vision-guided 6-axis cells that integrate directly with your MES and PLC stack.',
        heroImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Cycle Speed', value: '18 picks/m' }, { label: 'Payload Max', value: '180 kg' }, { label: 'ROI Payback', value: '11 Mos' }, { label: 'Repeatability', value: '±0.05mm' }],
        items: [
          { sku: 'RP-X4-180', name: 'RoboPallet X4 6-Axis Cell', category: 'Robotics', specBadge: 'Vision Guided', toleranceOrGrade: '180 kg · 2.8m Reach', moq: '1 Cell', leadTime: '3 Wks', unitPrice: '$68,500', description: 'Turnkey palletizing cell with safety light curtains.', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80' },
          { sku: 'CW-200-MIG', name: 'CobotWeld 200 Collaborative Arm', category: 'Welding', specBadge: 'No-Code Teach', toleranceOrGrade: '±0.03mm · 350A', moq: '1 Unit', leadTime: '2 Wks', unitPrice: '$49,000', description: 'Hand-guided arc welding cobot for low-volume steel fabrication.', image: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&w=800&q=80' },
        ],
      },
      editorial: {
        brandName: 'FormWork Swiss Turning',
        certBadge: 'SWISS-TYPE MICRO-MACHINING · MEDICAL & WATCH',
        tagline: 'Sub-micron Swiss lathes engineered for medical implants and horology.',
        accentColor: '#78350F',
        heroHeadline: 'Sub-Micron Craft in Stainless & Titanium.',
        heroSubheadline: '9-axis Swiss sliding-headstock turning centers built for complex miniature parts.',
        heroImage: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Bar Capacity', value: '3–32 mm' }, { label: 'Runout', value: '< 1 µm' }, { label: 'Axes', value: '9 Simultaneous' }, { label: 'Oil-Mist Free', value: '100%' }],
        items: [
          { sku: 'FW-SW32', name: 'FormWork SW-32 Swiss Lathe', category: 'Swiss Turning', specBadge: '< 1 µm Runout', toleranceOrGrade: '32mm Bar · 12,000 RPM', moq: '1 Unit', leadTime: '8 Wks', unitPrice: '$165,000', description: 'Twin-spindle Swiss center for titanium bone screws and pins.', image: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&w=800&q=80' },
          { sku: 'FW-GR10', name: 'MicroGrind 5-Axis Tool Grinder', category: 'Grinding', specBadge: 'Linear Motors', toleranceOrGrade: '±0.001mm', moq: '1 Unit', leadTime: '6 Wks', unitPrice: '$132,000', description: 'Ultra-rigid granite bed carbide endmill and reamer grinder.', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80' },
        ],
      },
      visual: {
        brandName: 'LaserCore Photonics',
        certBadge: '20KW FIBER LASER & TUBE CUTTING',
        tagline: 'High-wattage bevel fiber lasers and automated sheet-tower loading.',
        accentColor: '#A855F7',
        heroHeadline: 'Cut 40mm Steel at 3x Speed.',
        heroSubheadline: 'Zero-burr nitrogen bevel cutting with automated 12-shelf material storage towers.',
        heroImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Laser Power', value: '20 kW' }, { label: 'Accel', value: '2.8 G' }, { label: 'Tube Dia', value: '12–320mm' }, { label: 'Tower Shelves', value: '12' }],
        items: [
          { sku: 'LC-20KW', name: 'LaserCore 20kW Bevel Fiber Cutter', category: 'Laser', specBadge: '45° Bevel', toleranceOrGrade: '4000×2000mm Bed', moq: '1 Unit', leadTime: '5 Wks', unitPrice: '$188,000', description: 'High-speed gantry laser with 45° weld-prep bevel head.', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80' },
          { sku: 'LC-TUBE-320', name: 'Rotary Tube & Profile Laser', category: 'Tube Laser', specBadge: 'Auto-Bundle', toleranceOrGrade: 'Ø320mm · 6.5m', moq: '1 Unit', leadTime: '6 Wks', unitPrice: '$142,000', description: 'Automated bundle loader for structural beams and round pipe.', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80' },
        ],
      },
      'app-style': {
        brandName: 'ToolShare Machine Lease',
        certBadge: 'FLEXIBLE MACHINE-AS-A-SERVICE · $0 DOWN',
        tagline: 'Lease certified CNCs, cobots, and press brakes monthly with maintenance included.',
        accentColor: '#16A34A',
        heroHeadline: 'Rent Certified CNCs by the Month.',
        heroSubheadline: 'Scale factory capacity without CapEx lock-in. Includes rigging, spindle warranty, and swap-out.',
        heroImage: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Min Term', value: '6 Mos' }, { label: 'Down Payment', value: '$0' }, { label: 'Service', value: 'Included' }, { label: 'Delivery', value: '10 Days' }],
        items: [
          { sku: 'TS-VMC-3X', name: '3-Axis Vertical Mill (Monthly Lease)', category: 'Leased CNC', specBadge: 'Includes Service', toleranceOrGrade: '12,000 RPM · 24 ATC', moq: '6 Mos', leadTime: '10d', unitPrice: '$1,850 / mo', description: 'Ready-to-cut VMC delivered and leveled on your shop floor.', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80' },
          { sku: 'TS-PB-100', name: '100-Ton Servo Hydraulic Press Brake', category: 'Sheet Metal', specBadge: '4-Axis Backgauge', toleranceOrGrade: '3000mm Bend', moq: '6 Mos', leadTime: '12d', unitPrice: '$1,490 / mo', description: 'Energy-saving servo press brake with quick-clamp tooling.', image: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&w=800&q=80' },
        ],
      },
    },
  },

  chemicals: {
    domainId: 'chemicals',
    interactiveToolTitle: 'Bulk Supply & SDS Inquiry',
    interactiveToolType: 'bulk',
    specColumns: ['Chemical / CAS', 'Assay & Metals', 'Packaging Format', 'Compliance & Rate'],
    specRows: [
      ['Electronic Grade IPA (67-63-0)', '≥ 99.95% · Trace Metals < 1 ppb', '200L Drum / 1000L IBC', 'SEMI C41 · $2.40/L'],
      ['Bio-Polyurethane Resin', 'Zero-VOC · 62% Bio-Content', '220kg Drum / Tanker', 'REACH · $4.85/kg'],
      ['Ultrapure DI Water (ASTM I)', '18.2 MΩ·cm Resistivity', '1000L Sterile Tote', 'USP / ASTM · $0.95/L'],
    ],
    rfqOptions: ['Drum / IBC Tote Quote + COA', 'Bulk Tanker Supply Contract', 'R&D 5L Qualification Sample'],
    qaNotes: [
      { title: 'ICP-MS Trace Metal Testing', detail: 'Every batch is analyzed via ICP-MS and GC-FID prior to drum sealing.' },
      { title: 'UN-Certified Hazmat Logistics', detail: 'GPS-monitored tanker and pallet fleet.' },
    ],
    variants: {
      corporate: {
        brandName: 'ChemPure Industrial',
        certBadge: 'ISO 9001:2015 · REACH & SEMI C41 COMPLIANT',
        tagline: 'Electronic-grade solvents, bio-resins, and batch-certified reagents.',
        accentColor: '#0284C7',
        heroHeadline: 'Consistent Purity. Traceable Bulk Supply.',
        heroSubheadline: '99.98% assay electronic solvents, zero-VOC bio-resins, and instant lot-specific SDS & COA.',
        heroImage: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Assay Purity', value: '99.98%' }, { label: 'REACH', value: '100%' }, { label: 'Tanker Fleet', value: '85' }, { label: 'COA / SDS', value: 'Instant' }],
        items: [
          { sku: 'CP-IPA-999', name: 'Semiconductor Grade Isopropanol', category: 'Solvents', specBadge: 'Metals < 1ppb', toleranceOrGrade: '99.95% · SEMI C41', moq: '4 Drums', leadTime: '3d', unitPrice: '$480 / Drum', description: 'Sub-micron filtered IPA for wafer cleaning and optics.', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80' },
          { sku: 'CP-BPU-620', name: 'Bio-Polyurethane Coating Resin', category: 'Polymers', specBadge: 'Zero-VOC', toleranceOrGrade: '62% Bio · 100% Solids', moq: '2 Drums', leadTime: '5d', unitPrice: '$1,067 / Drum', description: 'UV-stable industrial floor and automotive topcoat resin.', image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80' },
        ],
      },
      dashboard: {
        brandName: 'LabBatch Analytics',
        certBadge: 'LIVE LOT COA PORTAL · ICP-MS VERIFIED',
        tagline: 'Search lot numbers, download real-time GC-MS spectra, and track tanker telemetry.',
        accentColor: '#10B981',
        heroHeadline: 'Real-Time Lot COA & Tanker Telemetry.',
        heroSubheadline: 'Instant batch-level purity logs, hazard SDS sheets, and automated IBC tote replenishment.',
        heroImage: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Active Lots', value: '1,240' }, { label: 'ICP-MS Pass', value: '99.99%' }, { label: 'Totes Monitored', value: '680' }, { label: 'Avg Dispatch', value: '24 hrs' }],
        items: [
          { sku: 'LB-DIW-182', name: 'Type I Ultrapure Deionized Water', category: 'Reagents', specBadge: '18.2 MΩ·cm', toleranceOrGrade: 'TOC < 5ppb · 0.1µm', moq: '1,000L IBC', leadTime: '48h', unitPrice: '$950 / Tote', description: 'Closed-loop sterile tote for battery electrolyte & labs.', image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=800&q=80' },
          { sku: 'LB-ACE-99', name: 'HPLC Grade Acetone (Lot Certified)', category: 'Solvents', specBadge: 'UV Cut < 330nm', toleranceOrGrade: '99.9% · Residue < 1ppm', moq: '200L Drum', leadTime: '48h', unitPrice: '$510 / Drum', description: 'Spectroscopy and chromatography grade high-purity acetone.', image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80' },
        ],
      },
      editorial: {
        brandName: 'Elementa BioChem',
        certBadge: 'PLANT-DERIVED SURFACTANTS & GREEN SOLVENTS',
        tagline: 'Replacing petrochemicals with biodegradable bio-solvents and circular polymers.',
        accentColor: '#15803D',
        heroHeadline: 'Green Chemistry Without Compromise.',
        heroSubheadline: 'USDA BioPreferred surfactants, citrus terpenes, and zero-VOC architectural binders.',
        heroImage: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Bio-Content', value: '88% Avg' }, { label: 'VOC Emission', value: '0 g/L' }, { label: 'Biodegradable', value: '28 Days' }, { label: 'Patents', value: '19' }],
        items: [
          { sku: 'EB-SUR-40', name: 'Alkyl Polyglucoside Bio-Surfactant', category: 'Green Surfactants', specBadge: 'USDA 100% Bio', toleranceOrGrade: '50% Active · Mild', moq: '200kg Drum', leadTime: '5d', unitPrice: '$620 / Drum', description: 'Plant-derived non-ionic surfactant for industrial & home cleaners.', image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=800&q=80' },
          { sku: 'EB-TER-95', name: 'Cold-Pressed D-Limonene Degreaser', category: 'Bio-Solvents', specBadge: '95% Purity', toleranceOrGrade: 'Food-Grade Citrus', moq: '200L Drum', leadTime: '4d', unitPrice: '$780 / Drum', description: 'Natural terpene solvent replacing chlorinated degreasers.', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80' },
        ],
      },
      visual: {
        brandName: 'CryoPure Battery Chem',
        certBadge: 'LITHIUM ELECTROLYTES & THERMAL FLUIDS',
        tagline: 'Anhydrous battery-grade electrolytes and dielectric immersion cooling fluids.',
        accentColor: '#38BDF8',
        heroHeadline: 'Ultra-Dry Chemistry for Energy Storage.',
        heroSubheadline: 'Moisture below 10 ppm for gigafactory cell assembly and immersion-cooled AI data centers.',
        heroImage: 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'H₂O Content', value: '< 10 ppm' }, { label: 'Dielectric', value: '45 kV' }, { label: 'Dry Room', value: '-50°C Dew' }, { label: 'Gigafactories', value: '9' }],
        items: [
          { sku: 'CR-ELC-1M', name: 'LiPF6 1.0M EC/DMC Electrolyte', category: 'Battery', specBadge: 'H₂O < 10ppm', toleranceOrGrade: 'HF < 20ppm · Argon Seal', moq: '200L SS Cylinder', leadTime: '7d', unitPrice: '$3,400 / Cyl', description: 'Anhydrous carbonate electrolyte packaged in passivated stainless cylinders.', image: 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=800&q=80' },
          { sku: 'CR-DIE-70', name: 'Dielectric Immersion Coolant Fluid', category: 'Thermal', specBadge: 'Flash > 240°C', toleranceOrGrade: 'Zero Conductivity', moq: '1,000L IBC', leadTime: '5d', unitPrice: '$4,200 / IBC', description: 'Single-phase fluorinated thermal fluid for GPU racks and EV packs.', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80' },
        ],
      },
      'app-style': {
        brandName: 'ChemCart Lab Direct',
        certBadge: 'SAME-DAY LAB REAGENTS · NO HAZMAT SURCHARGE',
        tagline: 'Order 1L–25L lab reagents, buffers, and calibration standards online.',
        accentColor: '#7C3AED',
        heroHeadline: 'Lab Reagents Shipped Same Day.',
        heroSubheadline: 'ACS, HPLC, and ICP-MS standards in 500mL to 20L bottles with instant QR SDS.',
        heroImage: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Same-Day', value: 'Before 4PM' }, { label: 'Catalog SKUs', value: '4,200+' }, { label: 'Min Order', value: '500 mL' }, { label: 'QR SDS', value: 'Every Bottle' }],
        items: [
          { sku: 'CC-ACN-4L', name: 'HPLC Acetonitrile (4 × 4L Case)', category: 'Lab Solvents', specBadge: 'ACS / HPLC', toleranceOrGrade: '≥ 99.9% · 0.2µm', moq: '1 Case', leadTime: '1d', unitPrice: '$265 / Case', description: 'Amber glass 4L bottles packed in shock-proof foam.', image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80' },
          { sku: 'CC-PH-KIT', name: 'NIST Traceable pH Buffer Trio', category: 'Standards', specBadge: '±0.01 pH', toleranceOrGrade: 'pH 4.00 / 7.00 / 10.00', moq: '1 Kit', leadTime: '1d', unitPrice: '$48 / Kit', description: 'Color-coded 500mL calibration buffers with NIST certificate.', image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=800&q=80' },
        ],
      },
    },
  },

  packaging: {
    domainId: 'packaging',
    interactiveToolTitle: 'Volume Cost Estimator',
    interactiveToolType: 'calculator',
    specColumns: ['Format', 'Board / Film Spec', 'Print & Finish', 'MOQ & Unit Rate'],
    specRows: [
      ['E-Flute Mailer Box', '32 ECT Recycled Kraft / White', 'Inside + Outside CMYK Soy Ink', '250 · $1.45/unit'],
      ['Rigid Magnetic Gift Box', '1200 GSM Greyboard + Art Paper', 'Matte Soft-Touch + Foil Stamp', '250 · $4.20/unit'],
      ['Compostable Stand Pouch', 'PLA / Kraft High-Barrier Film', 'Rotogravure + Zipper Lock', '1,000 · $0.38/unit'],
    ],
    rfqOptions: ['Free 3D Structural Dieline', 'Printed Sample Kit ($0)', 'Custom Mailer Run (250+)'],
    qaNotes: [
      { title: 'ISTA 3A Drop-Test Verified', detail: 'Every structural dieline is compression and parcel-drop simulated before tooling.' },
      { title: 'Food-Contact Safe Inks', detail: 'FDA-compliant vegetable and water-based inks.' },
    ],
    variants: {
      corporate: {
        brandName: 'EcoBox & Pack Solutions',
        certBadge: '100% FSC RECYCLED · SOY & WATER-BASED INKS',
        tagline: 'Enterprise corrugated mailers, molded pulp, and compostable pouches.',
        accentColor: '#16A34A',
        heroHeadline: 'Packaging That Protects & Sells.',
        heroSubheadline: 'Free 3D structural dielines in 24 hours, double-sided soy print, and 10-day production.',
        heroImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Turnaround', value: '10 Days' }, { label: 'MOQ', value: '250 Units' }, { label: 'FSC Board', value: '100%' }, { label: 'Brands', value: '6,500+' }],
        items: [
          { sku: 'EB-ML-32E', name: 'Custom Printed E-Flute Mailer Box', category: 'Mailers', specBadge: '32 ECT', toleranceOrGrade: '1.5mm E-Flute · Soy CMYK', moq: '250 pcs', leadTime: '10d', unitPrice: '$1.45/unit', description: 'Self-locking tab-closure box with vibrant interior print.', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80' },
          { sku: 'EB-MG-1200', name: 'Luxury Magnetic Closure Gift Box', category: 'Retail', specBadge: 'Foil Ready', toleranceOrGrade: '1200 GSM Rigid Board', moq: '250 pcs', leadTime: '14d', unitPrice: '$4.20/unit', description: 'Concealed magnet flap with custom molded pulp tray.', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80' },
        ],
      },
      dashboard: {
        brandName: 'PackFlow Supply OS',
        certBadge: 'MULTI-PLANT PALLET DISPATCH · ISTA 3A',
        tagline: 'Live corrugated board inventory, pallet optimization, and automated warehouse replenishment.',
        accentColor: '#0EA5E9',
        heroHeadline: 'Automated Packaging Supply & Pallet Ops.',
        heroSubheadline: 'Track SKU burn rates, auto-trigger 10-day reorders, and cut freight dimensional weight by 18%.',
        heroImage: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Dim-Weight Saved', value: '18%' }, { label: 'On-Time Pallet', value: '99.6%' }, { label: 'Active SKUs', value: '1,420' }, { label: 'Warehouses', value: '6' }],
        items: [
          { sku: 'PF-RSC-44', name: 'Heavy-Duty 44 ECT Master Carton', category: 'Shipping', specBadge: '44 ECT Double', toleranceOrGrade: 'BC-Flute · 24×18×12"', moq: '500 pcs', leadTime: '7d', unitPrice: '$2.10/unit', description: 'Pallet-optimized master shipper engineered for high stack loads.', image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&q=80' },
          { sku: 'PF-TAPE-K', name: 'Reinforced Water-Activated Kraft Tape', category: 'Sealing', specBadge: 'Fiberglass', toleranceOrGrade: '72mm × 137m Roll', moq: '10 Cases', leadTime: '3d', unitPrice: '$4.90/roll', description: 'Tamper-evident gummed paper tape with custom 1-color logo.', image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80' },
        ],
      },
      editorial: {
        brandName: 'Kraft & Form Studio',
        certBadge: 'BLIND-EMBOSSED LUXURY & PAPER ATELIER',
        tagline: 'Tactile cotton paperboard, hot-foil stamping, and sculptural unboxing experiences.',
        accentColor: '#92400E',
        heroHeadline: 'Unboxing Designed Like Architecture.',
        heroSubheadline: 'Unbleached cotton papers, blind debossing, and Japanese-inspired folding cartons for beauty & fragrance.',
        heroImage: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Paper Stocks', value: '48' }, { label: 'Foil Colors', value: '22' }, { label: 'Design Awards', value: '14' }, { label: 'Zero Plastic', value: '100%' }],
        items: [
          { sku: 'KF-FOLD-350', name: 'Blind-Debossed Cotton Folding Carton', category: 'Beauty', specBadge: '350 GSM Cotton', toleranceOrGrade: 'Pantone Spot + Foil', moq: '500 pcs', leadTime: '14d', unitPrice: '$0.95/unit', description: 'Tactile uncoated cotton board with crisp brass-die embossing.', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80' },
          { sku: 'KF-TUBE-02', name: 'Spiral Paperboard Fragrance Tube', category: 'Tubes', specBadge: 'Rolled Edge', toleranceOrGrade: 'Ø75mm × 140mm', moq: '500 pcs', leadTime: '16d', unitPrice: '$1.85/unit', description: 'Seamless matte-wrapped rigid paper cylinder with friction lid.', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80' },
        ],
      },
      visual: {
        brandName: 'ZeroFoam Molded Tech',
        certBadge: 'BAGASSE & MYCELIUM ZERO-PLASTIC CUSHIONING',
        tagline: 'Precision molded sugarcane pulp & mycelium cradles replacing EPS foam.',
        accentColor: '#10B981',
        heroHeadline: 'Replace Every Gram of Plastic Foam.',
        heroSubheadline: 'High-impact wet-pressed bagasse inserts with ±0.3mm electronics-grade fit.',
        heroImage: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Plastic Foam', value: '0%' }, { label: 'Compost Time', value: '45 Days' }, { label: 'Drop Rating', value: '1.5m' }, { label: 'Tooling Lead', value: '12 Days' }],
        items: [
          { sku: 'ZF-PULP-01', name: 'Smooth-Press Bagasse Electronics Tray', category: 'Inserts', specBadge: 'Home Compostable', toleranceOrGrade: '±0.3mm · Smooth', moq: '500 pcs', leadTime: '15d', unitPrice: '$0.65/unit', description: 'Precision cradle replacing molded EPS for headphones and routers.', image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80' },
          { sku: 'ZF-POUCH-120', name: 'High-Barrier Compostable Stand Pouch', category: 'Pouches', specBadge: 'EN 13432', toleranceOrGrade: '120µm Plant Film', moq: '1,000 pcs', leadTime: '12d', unitPrice: '$0.38/unit', description: 'Moisture & oxygen barrier pouch with plant-based zipper.', image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&q=80' },
        ],
      },
      'app-style': {
        brandName: 'BoxBuilder Instant',
        certBadge: '3D BOX CONFIGURATOR · NO DIE FEES OVER 500 UNITS',
        tagline: 'Pick box dimensions, preview live 3D pricing, and order custom mailers in 3 minutes.',
        accentColor: '#F97316',
        heroHeadline: 'Configure & Order Custom Boxes Live.',
        heroSubheadline: 'Instant volume pricing, free dieline templates, and 7-day express print runs.',
        heroImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
        stats: [{ label: 'Express Print', value: '7 Days' }, { label: 'Die Fee', value: '$0' }, { label: 'Min Qty', value: '100' }, { label: 'Live Quote', value: 'Instant' }],
        items: [
          { sku: 'BB-EXP-100', name: 'Express 100-Pack Custom Mailer', category: 'Quick Print', specBadge: '7-Day Ship', toleranceOrGrade: '9×6×3" · Full CMYK', moq: '100 pcs', leadTime: '7d', unitPrice: '$1.95/unit', description: 'Fastest way for D2C launches to get branded corrugated boxes.', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80' },
          { sku: 'BB-BAG-250', name: 'Compostable Poly Mailer (Custom Print)', category: 'Poly Mailers', specBadge: 'Dual Tear Strip', toleranceOrGrade: '10×13" · 60µm', moq: '250 pcs', leadTime: '8d', unitPrice: '$0.42/unit', description: 'Lightweight apparel mailer with return-ready second adhesive strip.', image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&q=80' },
        ],
      },
    },
  },
};

export function getManufacturingConfig(domainId: string, layoutId: BaseLayoutId): MfgTemplateConfig {
  const base = DOMAIN_BASES[domainId] || DOMAIN_BASES['automobile-parts'];
  const v = base.variants[layoutId] || base.variants.corporate;
  return {
    id: `${base.domainId}-${layoutId}`,
    domainId: base.domainId,
    layoutId,
    brandName: v.brandName,
    certBadge: v.certBadge,
    tagline: v.tagline,
    accentColor: v.accentColor,
    heroHeadline: v.heroHeadline,
    heroSubheadline: v.heroSubheadline,
    heroImage: v.heroImage,
    stats: v.stats,
    interactiveToolTitle: base.interactiveToolTitle,
    interactiveToolType: base.interactiveToolType,
    specColumns: base.specColumns,
    specRows: base.specRows,
    items: v.items,
    rfqOptions: base.rfqOptions,
    qaNotes: base.qaNotes,
  };
}
