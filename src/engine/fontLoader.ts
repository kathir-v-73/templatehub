const loadedFonts = new Set<string>();

const GOOGLE_FONT_MAP: Record<string, string> = {
  'Inter': 'Inter:wght@400;500;600;700',
  'Plus Jakarta Sans': 'Plus+Jakarta+Sans:wght@500;600;700;800',
  'Playfair Display': 'Playfair+Display:wght@500;600;700;800',
  'DM Sans': 'DM+Sans:wght@400;500;700',
  'Space Grotesk': 'Space+Grotesk:wght@500;600;700',
  'Cormorant Garamond': 'Cormorant+Garamond:wght@500;600;700',
  'Outfit': 'Outfit:wght@400;500;600;700;800',
  'Lora': 'Lora:wght@400;500;600;700',
  'Sora': 'Sora:wght@400;500;600;700',
  'IBM Plex Sans': 'IBM+Plex+Sans:wght@400;500;600;700',
  'Merriweather': 'Merriweather:wght@400;700',
  'Manrope': 'Manrope:wght@400;500;600;700;800',
  'Fredoka': 'Fredoka:wght@500;600;700',
  'Nunito': 'Nunito:wght@400;600;700;800',
  'Barlow Condensed': 'Barlow+Condensed:wght@600;700;800',
  'Libre Baskerville': 'Libre+Baskerville:wght@400;700',
};

export function extractFontFamilyName(fontStack: string): string {
  const first = fontStack.split(',')[0]?.trim().replace(/['"]/g, '') || 'Inter';
  return first;
}

export function ensureGoogleFontsLoaded(fontStacks: string[]): void {
  if (typeof document === 'undefined') return;
  const toLoad: string[] = [];

  for (const stack of fontStacks) {
    const name = extractFontFamilyName(stack);
    if (!loadedFonts.has(name) && GOOGLE_FONT_MAP[name]) {
      loadedFonts.add(name);
      toLoad.push(GOOGLE_FONT_MAP[name]);
    }
  }

  if (toLoad.length === 0) return;

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?${toLoad.map((f) => `family=${f}`).join('&')}&display=swap`;
  document.head.appendChild(link);
}

export function buildGoogleFontLinkTag(fontStacks: string[]): string {
  const families = new Set<string>();
  for (const stack of fontStacks) {
    const name = extractFontFamilyName(stack);
    if (GOOGLE_FONT_MAP[name]) {
      families.add(GOOGLE_FONT_MAP[name]);
    }
  }
  if (families.size === 0) {
    families.add(GOOGLE_FONT_MAP['Inter']);
  }
  const query = Array.from(families)
    .map((f) => `family=${f}`)
    .join('&');
  return `<link href="https://fonts.googleapis.com/css2?${query}&display=swap" rel="stylesheet" />`;
}
