import { BaseLayoutId } from '../../types/template';

export interface FashionProduct {
  id: string;
  name: string;
  collectionId: string;
  category: string;
  price: number;
  originalPrice?: number;
  sizes: string[];
  colors: { name: string; hex: string }[];
  rating: number;
  stock: number;
  badge?: string;
  fabric: string;
  description: string;
  image: string;
  hoverImage: string;
}

export interface FashionCollection {
  id: string;
  title: string;
  season: string;
  subtitle: string;
  itemCount: number;
  image: string;
}

export interface FashionLook {
  id: string;
  title: string;
  caption: string;
  featuredProductId: string;
  image: string;
}

export interface FashionBrandConfig {
  layoutId: BaseLayoutId;
  brandSlug: 'maison-veyra' | 'krush-09' | 'linen-loam' | 'ombre-atelier' | 'pop-parade';
  brandName: string;
  tagline: string;
  announcement: string;
  palette: {
    bg: string;
    surface: string;
    text: string;
    muted: string;
    primary: string;
    accent: string;
    border: string;
    onPrimary: string;
  };
  fontHeading: string;
  fontBody: string;
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    image: string;
  };
  collections: FashionCollection[];
  products: FashionProduct[];
  looks: FashionLook[];
  about: {
    storyTitle: string;
    storyBody: string;
    pillars: { title: string; desc: string }[];
    atelierCity: string;
    image: string;
  };
  help: {
    shippingNote: string;
    returnsNote: string;
    faqs: { q: string; a: string }[];
  };
}

export const FASHION_BRANDS: Record<BaseLayoutId, FashionBrandConfig> = {
  corporate: {
    layoutId: 'corporate',
    brandSlug: 'maison-veyra',
    brandName: 'MAISON VEYRA',
    tagline: 'Architectural Tailoring & Heritage Wool',
    announcement: 'COMPLIMENTARY ATELIER HEMMING & EXPRESS GLOBAL COURIER ON ORDERS OVER $250',
    palette: {
      bg: '#F7F3EC',
      surface: '#FFFFFF',
      text: '#171412',
      muted: '#6E655F',
      primary: '#171412',
      accent: '#A8874A',
      border: '#E5DDD0',
      onPrimary: '#F7F3EC',
    },
    fontHeading: "'Playfair Display', Georgia, serif",
    fontBody: "'Inter', system-ui, sans-serif",
    hero: {
      eyebrow: 'Autumn / Winter 2026 Couture',
      headline: 'Tailored Restraint. Crafted for Decades.',
      subheadline: 'Double-faced Italian cashmere coats, structured silk blouses, and hand-finished suiting from our Milan atelier.',
      ctaPrimary: 'Explore Collections',
      ctaSecondary: 'Shop New Arrivals',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80',
    },
    collections: [
      { id: 'c-tailoring', title: 'Milanese Tailoring', season: 'AW 2026', subtitle: 'Sharp shoulder lines in virgin wool & cashmere.', itemCount: 14, image: 'https://images.unsplash.com/photo-1483985988655-71728a179f3e?auto=format&fit=crop&w=900&q=80' },
      { id: 'c-silk', title: 'Evening Silk & Drape', season: 'Capsule 04', subtitle: 'Bias-cut mulberry silk silhouettes.', itemCount: 9, image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=900&q=80' },
      { id: 'c-leather', title: 'Sculpted Leather Goods', season: 'Permanent', subtitle: 'Vegetable-tanned calfskin totes & belts.', itemCount: 11, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80' },
    ],
    products: [
      {
        id: 'mv-1', name: 'Palazzo Double-Breasted Cashmere Coat', collectionId: 'c-tailoring', category: 'Outerwear',
        price: 480, originalPrice: 560, sizes: ['XS', 'S', 'M', 'L'], colors: [{ name: 'Camel', hex: '#C29B61' }, { name: 'Espresso', hex: '#2B211B' }],
        rating: 4.9, stock: 7, badge: 'Atelier Icon', fabric: '85% Virgin Wool, 15% Mongolian Cashmere',
        description: 'Unlined hand-stitched coat with horn buttons and a fluid belted waist.',
        image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 'mv-2', name: 'Siena Pleated Wide-Leg Trouser', collectionId: 'c-tailoring', category: 'Tailoring',
        price: 245, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: [{ name: 'Oatmeal', hex: '#DDD4C5' }, { name: 'Charcoal', hex: '#2D2D2D' }],
        rating: 4.8, stock: 14, fabric: '100% Super 120s Italian Wool',
        description: 'High-waisted double-pleat trouser with full silk knee lining.',
        image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 'mv-3', name: 'Como Bias-Cut Silk Slip Dress', collectionId: 'c-silk', category: 'Dresses',
        price: 360, sizes: ['XS', 'S', 'M', 'L'], colors: [{ name: 'Champagne', hex: '#E8D9C0' }, { name: 'Obsidian', hex: '#171412' }],
        rating: 5.0, stock: 5, badge: 'Limited', fabric: '100% 30-Momme Mulberry Silk',
        description: 'Fluid floor-grazing silhouette with delicate French seams.',
        image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 'mv-4', name: 'Veyra Sculpted Calfskin Tote', collectionId: 'c-leather', category: 'Accessories',
        price: 395, sizes: ['One Size'], colors: [{ name: 'Cognac', hex: '#8F4F28' }, { name: 'Noir', hex: '#171412' }],
        rating: 4.9, stock: 9, fabric: 'Full-Grain Tuscan Calfskin',
        description: 'Architectural gusseted tote with suede interior and laptop pocket.',
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 'mv-5', name: 'Merino Ribbed Mock-Neck Knit', collectionId: 'c-tailoring', category: 'Knitwear',
        price: 185, sizes: ['XS', 'S', 'M', 'L'], colors: [{ name: 'Ivory', hex: '#F5EFE6' }, { name: 'Slate', hex: '#4B5563' }],
        rating: 4.7, stock: 19, fabric: '100% Extra-Fine Zegna Merino',
        description: 'Lightweight architectural rib knit designed for effortless layering.',
        image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 'mv-6', name: 'Brera Belted Trench Coat', collectionId: 'c-tailoring', category: 'Outerwear',
        price: 420, sizes: ['S', 'M', 'L'], colors: [{ name: 'Sand', hex: '#D4C3A8' }],
        rating: 4.9, stock: 6, badge: 'Water-Repellent', fabric: 'Organic Gabardine Cotton',
        description: 'Storm-flap tailored trench with storm cuffs and horn buckles.',
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80',
      },
    ],
    looks: [
      { id: 'l1', title: 'Look 01 · Via Brera Dawn', caption: 'Palazzo Cashmere Coat layered over Merino Ribbed Knit.', featuredProductId: 'mv-1', image: 'https://images.unsplash.com/photo-1483985988655-71728a179f3e?auto=format&fit=crop&w=900&q=80' },
      { id: 'l2', title: 'Look 02 · Evening Chiaroscuro', caption: 'Como Silk Slip paired with Sculpted Calfskin Tote.', featuredProductId: 'mv-3', image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=900&q=80' },
      { id: 'l3', title: 'Look 03 · Architectural Form', caption: 'Siena Pleated Trouser with tailored trench.', featuredProductId: 'mv-2', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80' },
    ],
    about: {
      storyTitle: 'Slow Luxury, Cut by Hand in Milan.',
      storyBody: 'Founded in 2019, Maison Veyra partners exclusively with family-owned Biella textile mills. Every pattern is graded for longevity, with internal seam allowances so your garment can be tailored for life.',
      pillars: [
        { title: 'Traceable Mills', desc: '100% certified Italian wool, cashmere, and organic silk.' },
        { title: 'Lifetime Alterations', desc: 'Complimentary hemming and button replacement at all boutiques.' },
        { title: 'Small-Batch Runs', desc: 'Maximum 150 numbered pieces per seasonal silhouette.' },
      ],
      atelierCity: 'Via Solferino 18, Milan & 42 Mercer St, New York',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80',
    },
    help: {
      shippingNote: 'Complimentary express DHL courier on orders over $250. Dispatched within 24 hours in cotton garment bags.',
      returnsNote: '30-day complimentary returns and size exchanges with prepaid courier pickup.',
      faqs: [
        { q: 'How does Maison Veyra sizing run?', a: 'Our tailored coats are cut for a relaxed drape over knitwear. Take your true size, or size down for a closer shoulder fit.' },
        { q: 'Can I request custom sleeve lengths?', a: 'Yes—leave your sleeve measurement in checkout notes for complimentary atelier tailoring before dispatch.' },
      ],
    },
  },

  dashboard: {
    layoutId: 'dashboard',
    brandSlug: 'krush-09',
    brandName: 'KRUSH/09',
    tagline: 'Heavyweight Streetwear & Limited Capsule Drops',
    announcement: 'DROP 09 LIVE NOW · 480 GSM HEAVY FLEECE · NUMBERED RUNS — FREE STICKER PACK ON ALL ORDERS',
    palette: {
      bg: '#0B0B0B',
      surface: '#141416',
      text: '#F2F2F2',
      muted: '#9CA3AF',
      primary: '#18181B',
      accent: '#D7FF00',
      border: '#27272A',
      onPrimary: '#F2F2F2',
    },
    fontHeading: "'Space Grotesk', system-ui, sans-serif",
    fontBody: "'Inter', system-ui, sans-serif",
    hero: {
      eyebrow: 'DROP 09 // ARCHIVE SERIES',
      headline: 'ENGINEERED FOR CONCRETE & NOISE.',
      subheadline: 'Boxy 480 GSM acid-washed hoodies, ripstop cargo trousers, and reflective technical shells. Zero restocks once sold out.',
      ctaPrimary: 'SHOP DROP 09',
      ctaSecondary: 'VIEW ARCHIVE',
      image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=80',
    },
    collections: [
      { id: 'c-drop09', title: 'DROP 09: ACID CONCRETE', season: 'LIVE NOW', subtitle: 'Heavyweight 480 GSM fleece & puff-print graphics.', itemCount: 12, image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80' },
      { id: 'c-cargo', title: 'TECH CARGO DIVISION', season: 'CORE', subtitle: 'Articulated knees, Fidlock buckles, water-resistant.', itemCount: 8, image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80' },
      { id: 'c-headwear', title: 'CAPS & HARDWARE', season: 'ACCESSORIES', subtitle: 'Washed 6-panel caps, carabiners, and crossbody rigs.', itemCount: 10, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80' },
    ],
    products: [
      {
        id: 'kr-1', name: '09-HVY Acid Wash Box Hoodie', collectionId: 'c-drop09', category: 'Hoodies',
        price: 148, sizes: ['S', 'M', 'L', 'XL'], colors: [{ name: 'Washed Onyx', hex: '#1F1F23' }, { name: 'Acid Volt', hex: '#D7FF00' }],
        rating: 4.9, stock: 4, badge: 'LOW STOCK · 4 LEFT', fabric: '480 GSM 100% Combed French Terry',
        description: 'Drop-shoulder boxy fit with double-lined hood and high-density back puff print.',
        image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 'kr-2', name: 'Parachute Ripstop Cargo Pant', collectionId: 'c-cargo', category: 'Bottoms',
        price: 165, sizes: ['S', 'M', 'L', 'XL'], colors: [{ name: 'Pitch Black', hex: '#0B0B0B' }, { name: 'Concrete', hex: '#52525B' }],
        rating: 4.8, stock: 11, badge: 'BESTSELLER', fabric: '210 GSM Cordura Nylon Ripstop',
        description: '8-pocket articulated cargo with bungee ankle toggles and matte metal D-ring.',
        image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 'kr-3', name: 'Distorted Grid Oversized Tee', collectionId: 'c-drop09', category: 'Tees',
        price: 68, sizes: ['S', 'M', 'L', 'XL'], colors: [{ name: 'Chalk', hex: '#F4F4F5' }, { name: 'Black', hex: '#111111' }],
        rating: 4.9, stock: 18, fabric: '310 GSM Heavy Jersey',
        description: 'Garment-dyed boxy tee with cracked plastisol chest graphic.',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 'kr-4', name: '3M Reflective Shell Anorak', collectionId: 'c-cargo', category: 'Outerwear',
        price: 230, sizes: ['M', 'L', 'XL'], colors: [{ name: 'Stealth', hex: '#18181B' }],
        rating: 5.0, stock: 3, badge: 'DROP EXCLUSIVE', fabric: '3-Layer Seam-Sealed Nylon',
        description: 'Storm-ready half-zip shell with 3M reflective piping and packable chest pouch.',
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80',
      },
    ],
    looks: [
      { id: 'kl1', title: 'UNIT 01 // NIGHT SHIFT', caption: 'Acid Wash Box Hoodie + Ripstop Cargo.', featuredProductId: 'kr-1', image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=80' },
      { id: 'kl2', title: 'UNIT 02 // SUBWAY SHELL', caption: '3M Reflective Anorak layered over 310 GSM Tee.', featuredProductId: 'kr-4', image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=900&q=80' },
    ],
    about: {
      storyTitle: 'Zero Restocks. Pure Heavyweight Craft.',
      storyBody: 'KRUSH/09 operates out of an industrial loft in Tokyo & London. Every drop is produced in strict numbered batches using custom-knitted 480 GSM fleece and military-grade hardware.',
      pillars: [
        { title: '480 GSM Fleece', desc: 'Custom milled heavyweight cotton that holds its boxy drape.' },
        { title: 'Numbered Drops', desc: 'Every garment carries a woven serial tag from 001 to 150.' },
        { title: 'Worldwide Express', desc: 'Same-day dispatch on all drop orders.' },
      ],
      atelierCity: 'Shibuya, Tokyo · Shoreditch, London',
      image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=80',
    },
    help: {
      shippingNote: 'Drop orders ship within 24–48 hours with live tracking.',
      returnsNote: '14-day unworn exchange or store credit on core items.',
      faqs: [
        { q: 'How boxy is the 09-HVY fit?', a: 'Relaxed dropped shoulder and slightly cropped hem. Order your normal size for an oversized look.' },
        { q: 'Will sold-out drops restock?', a: 'Archive drops never restock—sign up for Drop 10 SMS alerts.' },
      ],
    },
  },

  editorial: {
    layoutId: 'editorial',
    brandSlug: 'linen-loam',
    brandName: 'Linen & Loam',
    tagline: 'Slow Fashion Woven from European Flax & Botanical Dyes',
    announcement: '100% TRACEABLE PLANT-DYED COLLECTION · CARBON-NEUTRAL PARCELS WORLDWIDE',
    palette: {
      bg: '#EFE8DC',
      surface: '#FAF6EE',
      text: '#2F3A2E',
      muted: '#667064',
      primary: '#2F3A2E',
      accent: '#B5623E',
      border: '#DDD3C2',
      onPrimary: '#FAF6EE',
    },
    fontHeading: "'Cormorant Garamond', Georgia, serif",
    fontBody: "'Manrope', system-ui, sans-serif",
    hero: {
      eyebrow: 'Issue 08 · Earth & Fiber',
      headline: 'Garments Grown From Soil, Not Oil.',
      subheadline: 'Breathable Belgian flax linen, undyed organic cotton, and natural madder-root pigments—made to soften with every wash.',
      ctaPrimary: 'Browse Collection',
      ctaSecondary: 'Our Provenance',
      image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=80',
    },
    collections: [
      { id: 'c-flax', title: 'Undyed Belgian Flax', season: 'Spring / Summer', subtitle: 'Raw natural oat & stone weaves.', itemCount: 16, image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80' },
      { id: 'c-botanical', title: 'Madder & Indigo Dyes', season: 'Artisan Batch', subtitle: 'Hand-dyed in small vats using root & leaf extracts.', itemCount: 10, image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=80' },
    ],
    products: [
      {
        id: 'll-1', name: 'Normandy Relaxed Linen Chore Jacket', collectionId: 'c-flax', category: 'Outerwear',
        price: 215, sizes: ['XS', 'S', 'M', 'L'], colors: [{ name: 'Raw Flax', hex: '#D8CCB8' }, { name: 'Terracotta', hex: '#B5623E' }],
        rating: 4.9, stock: 12, badge: '1.8kg CO₂ Saved', fabric: '100% OEKO-TEX Belgian Flax (260 GSM)',
        description: 'Deep patch pockets, corozo nut buttons, and enzyme-washed softness.',
        image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 'll-2', name: 'Meadow Tiered Linen Midi Dress', collectionId: 'c-botanical', category: 'Dresses',
        price: 195, sizes: ['XS', 'S', 'M', 'L'], colors: [{ name: 'Sage', hex: '#7D8E7A' }, { name: 'Oat', hex: '#E5DCCB' }],
        rating: 4.8, stock: 8, badge: 'Plant Dyed', fabric: '100% Organic Linen Voile',
        description: 'Airy gathered waist with side-seam pockets and breathable drape.',
        image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 'll-3', name: 'Solstice Drawstring Linen Trouser', collectionId: 'c-flax', category: 'Bottoms',
        price: 145, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: [{ name: 'Moss', hex: '#3E4E3C' }, { name: 'Sand', hex: '#D6C7B2' }],
        rating: 4.9, stock: 15, fabric: '100% European Flax',
        description: 'Wide-leg elastic waist trouser built for warm climates and travel.',
        image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 'll-4', name: 'Hand-Loomed Organic Wrap Scarf', collectionId: 'c-botanical', category: 'Accessories',
        price: 78, sizes: ['One Size'], colors: [{ name: 'Madder Clay', hex: '#B5623E' }],
        rating: 5.0, stock: 20, fabric: 'Hand-Spun Organic Cotton & Flax',
        description: 'Generous fringed wrap dyed with natural madder root.',
        image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80',
      },
    ],
    looks: [
      { id: 'llk1', title: 'Field Study 01 · Morning Dew', caption: 'Normandy Chore Jacket over Solstice Linen Trouser.', featuredProductId: 'll-1', image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=900&q=80' },
      { id: 'llk2', title: 'Field Study 02 · Botanical Vat', caption: 'Meadow Midi Dress in natural sage extract.', featuredProductId: 'll-2', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80' },
    ],
    about: {
      storyTitle: 'From Rain-Fed Flax Fields to Your Wardrobe.',
      storyBody: 'Linen & Loam eliminates synthetic fibers and toxic azo dyes. Every piece includes a woven QR passport showing the exact farm, spinning mill, and seamstress cooperative.',
      pillars: [
        { title: 'Rain-Fed Crops', desc: 'Flax requires zero artificial irrigation and regenerates soil.' },
        { title: 'Plastic-Free Trim', desc: 'Corozo nut, coconut shell, and recycled brass buttons only.' },
        { title: 'Repair Guarantee', desc: 'Free mending kits and studio repairs for 5 years.' },
      ],
      atelierCity: 'Portland, Oregon & Ghent, Belgium',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80',
    },
    help: {
      shippingNote: 'Shipped in 100% home-compostable cellulose mailers with carbon-offset delivery.',
      returnsNote: '30-day easy returns; all returned garments are steamed and re-homed.',
      faqs: [
        { q: 'How do I wash plant-dyed linen?', a: 'Cold gentle wash with pH-neutral soap and line dry in shade to preserve natural botanical pigments.' },
        { q: 'Does your linen shrink?', a: 'All garments are pre-washed with natural enzymes so shrinkage is under 1%.' },
      ],
    },
  },

  visual: {
    layoutId: 'visual',
    brandSlug: 'ombre-atelier',
    brandName: 'OMBRE ATELIER',
    tagline: 'Avant-Garde Eveningwear & Runway Silhouettes',
    announcement: 'PARIS FASHION WEEK CAPSULE · PRIVATE RUNWAY PIECES NOW AVAILABLE ONLINE',
    palette: {
      bg: '#121016',
      surface: '#1B1824',
      text: '#EDE6F2',
      muted: '#A89FB8',
      primary: '#231D33',
      accent: '#B48CFF',
      border: '#2F2940',
      onPrimary: '#EDE6F2',
    },
    fontHeading: "'Space Grotesk', system-ui, sans-serif",
    fontBody: "'Inter', system-ui, sans-serif",
    hero: {
      eyebrow: 'RUNWAY COLLECTION // NOCTURNE',
      headline: 'SCULPTED IN SHADOW & VIOLET LIGHT.',
      subheadline: 'Architectural evening gowns, liquid satin blazers, and metallic organza pieces engineered for movement after dark.',
      ctaPrimary: 'ENTER SHOWROOM',
      ctaSecondary: 'WATCH LOOKBOOK',
      image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80',
    },
    collections: [
      { id: 'c-nocturne', title: 'Nocturne Runway', season: 'FW 2026', subtitle: 'Draped liquid satin & structured corsetry.', itemCount: 11, image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80' },
      { id: 'c-prism', title: 'Prism Organza', season: 'Capsule', subtitle: 'Iridescent sheer layers & architectural pleats.', itemCount: 7, image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80' },
    ],
    products: [
      {
        id: 'oa-1', name: 'Eclipse Liquid Satin Gown', collectionId: 'c-nocturne', category: 'Gowns',
        price: 620, sizes: ['XS', 'S', 'M', 'L'], colors: [{ name: 'Midnight Violet', hex: '#3B2854' }, { name: 'Obsidian', hex: '#121016' }],
        rating: 5.0, stock: 4, badge: 'Runway Piece', fabric: 'Heavy Japanese Cupro Satin',
        description: 'Asymmetric draped neckline with open sculptural back and train.',
        image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 'oa-2', name: 'Vespera Cropped Tuxedo Blazer', collectionId: 'c-nocturne', category: 'Tailoring',
        price: 390, sizes: ['XS', 'S', 'M', 'L'], colors: [{ name: 'Noir', hex: '#121016' }],
        rating: 4.9, stock: 8, fabric: 'Wool Barathea + Silk Satin Lapel',
        description: 'Razor-sharp padded shoulder with concealed hook closure.',
        image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1483985988655-71728a179f3e?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 'oa-3', name: 'Nebula Pleated Organza Skirt', collectionId: 'c-prism', category: 'Bottoms',
        price: 280, sizes: ['XS', 'S', 'M', 'L'], colors: [{ name: 'Iridescent Lilac', hex: '#B48CFF' }],
        rating: 4.8, stock: 6, badge: 'Limited', fabric: 'Silk-Blend Crinkle Organza',
        description: 'Sunburst micro-pleats that catch ambient light with every step.',
        image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 'oa-4', name: 'Chrome Chain Evening Clutch', collectionId: 'c-prism', category: 'Accessories',
        price: 210, sizes: ['One Size'], colors: [{ name: 'Silver', hex: '#CBD5E1' }],
        rating: 4.9, stock: 10, fabric: 'Brushed Brass & Lambskin',
        description: 'Compact sculptural clutch with detachable snake-chain strap.',
        image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
      },
    ],
    looks: [
      { id: 'oal1', title: 'SCENE 01 · ULTRAVIOLET', caption: 'Eclipse Gown under gallery spotlight.', featuredProductId: 'oa-1', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80' },
      { id: 'oal2', title: 'SCENE 02 · NOIR TAILORING', caption: 'Vespera Cropped Blazer with Organza Skirt.', featuredProductId: 'oa-2', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80' },
    ],
    about: {
      storyTitle: 'Designed for the Hours After Midnight.',
      storyBody: 'Ombre Atelier explores light refraction, fluid Japanese cupro, and architectural tailoring—creating red-carpet and gallery-opening silhouettes with zero stiffness.',
      pillars: [
        { title: 'Kinetic Draping', desc: 'Cut on the bias to move effortlessly with the body.' },
        { title: 'Paris Showroom', desc: 'Private fittings available in Le Marais.' },
        { title: 'Artisan Pleating', desc: 'Hand-pressed sunburst pleats crafted in Lyon.' },
      ],
      atelierCity: 'Le Marais, Paris',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80',
    },
    help: {
      shippingNote: 'Insured white-glove express delivery in rigid archival boxes.',
      returnsNote: '14-day returns with security ribbon intact.',
      faqs: [
        { q: 'Are runway gowns available in custom lengths?', a: 'Yes, select your height at checkout notes for complimentary hem adjustment.' },
      ],
    },
  },

  'app-style': {
    layoutId: 'app-style',
    brandSlug: 'pop-parade',
    brandName: 'POP PARADE',
    tagline: 'Playful Color Capsules & Mix-and-Match Street Sets',
    announcement: 'MIX ANY 2 PIECES FOR 15% OFF · USE CODE: PARADE15 AT CHECKOUT!',
    palette: {
      bg: '#FFF4E0',
      surface: '#FFFFFF',
      text: '#1E1B4B',
      muted: '#5B5482',
      primary: '#1E1B4B',
      accent: '#FF3D8A',
      border: '#F2DFC2',
      onPrimary: '#FFF4E0',
    },
    fontHeading: "'Outfit', system-ui, sans-serif",
    fontBody: "'Manrope', system-ui, sans-serif",
    hero: {
      eyebrow: 'SPRING COLOR CLUB 🌈',
      headline: 'Dress Loud. Mix Everything.',
      subheadline: 'Dopamine-bright fleece sets, checkerboard knits, and chunky retro totes made to brighten every feed and sidewalk.',
      ctaPrimary: 'Shop Color Drop',
      ctaSecondary: 'Browse Sets',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
    },
    collections: [
      { id: 'c-candy', title: 'Candy Pop Fleece', season: 'NEW DROP', subtitle: 'Oversized sherbet hoodies & matching joggers.', itemCount: 15, image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80' },
      { id: 'c-knits', title: 'Retro Checker Knits', season: 'VIRAL', subtitle: 'Chunky jacquard cardigans & cropped vests.', itemCount: 9, image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=80' },
      { id: 'c-totes', title: 'Puffer Totes & Caps', season: 'EXTRAS', subtitle: 'Quilted cloud bags & embroidered dad caps.', itemCount: 12, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80' },
    ],
    products: [
      {
        id: 'pp-1', name: 'Bubblegum Cropped Cardigan', collectionId: 'c-knits', category: 'Knitwear',
        price: 92, sizes: ['XS', 'S', 'M', 'L'], colors: [{ name: 'Hot Pink', hex: '#FF3D8A' }, { name: 'Cobalt', hex: '#2563EB' }],
        rating: 4.9, stock: 16, badge: '🔥 Trending', fabric: 'Soft Combed Cotton Knit',
        description: 'Chunky jacquard knit with oversized contrast buttons.',
        image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 'pp-2', name: 'Sunshine Oversized Crewneck', collectionId: 'c-candy', category: 'Hoodies',
        price: 78, sizes: ['S', 'M', 'L', 'XL'], colors: [{ name: 'Marigold', hex: '#FACC15' }, { name: 'Indigo', hex: '#1E1B4B' }],
        rating: 4.8, stock: 22, badge: 'Best Value', fabric: '360 GSM Brushed Fleece',
        description: 'Ultra-plush inside with embroidered chest smiley patch.',
        image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 'pp-3', name: 'Cloud Quilted Puffer Tote', collectionId: 'c-totes', category: 'Accessories',
        price: 64, sizes: ['One Size'], colors: [{ name: 'Magenta', hex: '#FF3D8A' }, { name: 'Cream', hex: '#FFF4E0' }],
        rating: 5.0, stock: 14, badge: 'Fits 16" Laptop', fabric: 'Recycled Ripstop Puffer',
        description: 'Featherlight padded tote with magnetic snap and inner bottle sleeve.',
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 'pp-4', name: 'Parade Relaxed Carpenter Pant', collectionId: 'c-candy', category: 'Bottoms',
        price: 98, sizes: ['XS', 'S', 'M', 'L'], colors: [{ name: 'Indigo', hex: '#1E1B4B' }, { name: 'Cream', hex: '#F5EFE6' }],
        rating: 4.8, stock: 9, fabric: '12 oz Organic Bull Denim',
        description: 'Contrast stitch utility pant with relaxed wide leg.',
        image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80',
        hoverImage: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80',
      },
    ],
    looks: [
      { id: 'ppl1', title: 'OUTFIT 01 · CANDY RUSH', caption: 'Bubblegum Cardigan + Carpenter Pant.', featuredProductId: 'pp-1', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80' },
      { id: 'ppl2', title: 'OUTFIT 02 · CAMPUS CLUB', caption: 'Sunshine Crewneck + Cloud Puffer Tote.', featuredProductId: 'pp-2', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80' },
    ],
    about: {
      storyTitle: 'Built for Joyful Everyday Dressing.',
      storyBody: 'Pop Parade started in Seoul & Los Angeles with one simple rule: basics don’t have to be beige. We drop bold, mixable color capsules every month in soft ethical cotton.',
      pillars: [
        { title: 'Mix & Match Sets', desc: 'Every hue is dyed to pair effortlessly across drops.' },
        { title: 'Inclusive Sizing', desc: 'Graded from XXS to 3XL on real body blocks.' },
        { title: '100% Ethical Cotton', desc: 'Fair-wage partner factories with zero harsh bleaches.' },
      ],
      atelierCity: 'Seongsu-dong, Seoul & Silver Lake, LA',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80',
    },
    help: {
      shippingNote: 'Free shipping over $75! Express 2–4 day delivery.',
      returnsNote: 'Instant 30-day size swaps with QR drop-off.',
      faqs: [
        { q: 'How do I use code PARADE15?', a: 'Add any 2 items to your Cart and enter PARADE15 for 15% off!' },
      ],
    },
  },
};
