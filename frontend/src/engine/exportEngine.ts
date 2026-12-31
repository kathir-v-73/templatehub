import JSZip from 'jszip';
import { TemplateDocument } from '../types/template';
import { ExportBundle } from '../types/export';
import { buildGoogleFontLinkTag } from './fontLoader';
import { renderIconSvg } from '../data/presets';

import baseCss from '../templates/styles/base.css?raw';
import animationsCssRaw from '../templates/styles/animations.css?raw';
import morphismsCss from '../templates/styles/morphisms.css?raw';
import navigationCss from '../templates/styles/navigation.css?raw';
import { STUDIO_ANIMATIONS } from '../data/studioPresets';
import corporateCss from '../templates/styles/layouts/corporate.css?raw';
import dashboardCss from '../templates/styles/layouts/dashboard.css?raw';
import editorialCss from '../templates/styles/layouts/editorial.css?raw';
import visualCss from '../templates/styles/layouts/visual.css?raw';
import appStyleCss from '../templates/styles/layouts/appStyle.css?raw';

const LAYOUT_CSS_MAP = {
  corporate: corporateCss,
  dashboard: dashboardCss,
  editorial: editorialCss,
  visual: visualCss,
  'app-style': appStyleCss,
};

function escapeHtml(str: string): string {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function shadowCss(shadow: TemplateDocument['theme']['shadow']): string {
  switch (shadow) {
    case 'none':
      return 'none';
    case 'sm':
      return '0 2px 8px rgba(15, 23, 42, 0.06)';
    case 'md':
      return '0 10px 30px -10px rgba(15, 23, 42, 0.12)';
    case 'lg':
      return '0 24px 48px -12px rgba(15, 23, 42, 0.2)';
    case 'glow':
      return '0 14px 34px -8px rgba(2, 132, 199, 0.35)';
  }
}

function renderSectionHtml(doc: TemplateDocument, sec: TemplateDocument['sections'][number]): string {
  if (!sec.visible) return '';
  const c = sec.content;
  const anim = sec.animation || doc.theme.animationType;
  const animCls = anim && anim !== 'none' ? `th-anim-${anim}` : '';

  switch (sec.type) {
    case 'hero':
      return `
  <section id="${sec.id}" class="th-section th-hero-section ${animCls}">
    <div class="th-container">
      <div class="th-hero-grid">
        <div>
          <span class="th-eyebrow">${escapeHtml(c.badge || doc.brandName)}</span>
          <h1 class="th-hero-title">${escapeHtml(c.headline)}</h1>
          <p class="th-hero-desc">${escapeHtml(c.subheadline)}</p>
          <div class="th-hero-actions">
            <a href="#sec-cta" class="th-btn th-btn-primary">${escapeHtml(c.primaryCta || 'Get Started')}</a>
            <a href="#sec-features" class="th-btn th-btn-secondary">${escapeHtml(c.secondaryCta || 'Learn More')}</a>
          </div>
        </div>
        <div class="th-hero-media">
          <img src="${escapeHtml(c.image)}" alt="${escapeHtml(c.headline)}" />
        </div>
      </div>
    </div>
  </section>`;

    case 'stats':
      return `
  <section id="${sec.id}" class="th-section ${animCls}">
    <div class="th-container">
      <div class="th-stats-bar">
        ${(c.items || [])
          .map(
            (st: any) => `
          <div class="th-stat-card th-card">
            <div class="th-stat-value">${escapeHtml(st.value)}</div>
            <div class="th-stat-label">${escapeHtml(st.label)}</div>
          </div>`
          )
          .join('')}
      </div>
    </div>
  </section>`;

    case 'features':
      return `
  <section id="${sec.id}" class="th-section ${animCls}">
    <div class="th-container">
      <div class="th-section-header th-center">
        <span class="th-eyebrow">${escapeHtml(c.eyebrow || 'Features')}</span>
        <h2 class="th-section-title">${escapeHtml(c.title)}</h2>
        <p class="th-section-subtitle">${escapeHtml(c.subtitle)}</p>
      </div>
      <div class="th-grid-3">
        ${(c.items || [])
          .map(
            (it: any) => `
          <div class="th-card" style="display:flex;flex-direction:column;gap:14px;">
            <span class="th-icon-box">${renderIconSvg(it.icon, 22)}</span>
            <h3 style="font-size:1.12rem;font-weight:700;">${escapeHtml(it.title)}</h3>
            <p style="color:var(--th-muted);font-size:0.94rem;">${escapeHtml(it.description)}</p>
          </div>`
          )
          .join('')}
      </div>
    </div>
  </section>`;

    case 'directory-finder':
      return `
  <section id="${sec.id}" class="th-section ${animCls}">
    <div class="th-container">
      <div class="th-section-header">
        <span class="th-eyebrow">${escapeHtml(c.eyebrow || 'Directory')}</span>
        <h2 class="th-section-title">${escapeHtml(c.title)}</h2>
        <p class="th-section-subtitle">${escapeHtml(c.subtitle)}</p>
      </div>
      <div class="th-grid-3">
        ${(c.items || [])
          .map(
            (it: any) => `
          <div class="th-card" style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="th-tag">${escapeHtml(it.category)}</span>
              <span style="font-size:0.8rem;color:var(--th-muted);">${escapeHtml(it.meta)}</span>
            </div>
            <h3 style="font-size:1.15rem;font-weight:700;">${escapeHtml(it.name)}</h3>
            <p style="color:var(--th-primary);font-size:0.9rem;font-weight:600;">${escapeHtml(it.role)}</p>
            <p style="color:var(--th-muted);font-size:0.88rem;">${escapeHtml(it.bio)}</p>
            <a href="#sec-cta" class="th-btn th-btn-secondary" style="margin-top:auto;">${escapeHtml(it.actionLabel || 'Book Now')}</a>
          </div>`
          )
          .join('')}
      </div>
    </div>
  </section>`;

    case 'booking-scheduler':
      return `
  <section id="${sec.id}" class="th-section ${animCls}">
    <div class="th-container">
      <div class="th-card" style="padding:36px;">
        <div class="th-grid-2" style="align-items:center;">
          <div>
            <span class="th-eyebrow">${escapeHtml(c.eyebrow || 'Booking')}</span>
            <h2 class="th-section-title">${escapeHtml(c.title)}</h2>
            <p class="th-section-subtitle">${escapeHtml(c.subtitle)}</p>
          </div>
          <form class="th-booking-form" style="display:flex;flex-direction:column;gap:12px;">
            <input class="th-input" placeholder="${escapeHtml(c.namePlaceholder || 'Full Name')}" required />
            <input class="th-input" type="email" placeholder="Email Address" required />
            <select class="th-select">
              ${(c.options || ['Standard Session']).map((o: string) => `<option>${escapeHtml(o)}</option>`).join('')}
            </select>
            <input class="th-input" type="date" />
            <button type="submit" class="th-btn th-btn-primary">${escapeHtml(c.submitLabel || 'Confirm Booking')}</button>
            <div class="th-booking-msg" style="display:none;font-size:0.86rem;color:var(--th-primary);font-weight:600;"></div>
          </form>
        </div>
      </div>
    </div>
  </section>`;

    case 'catalog-grid':
      return `
  <section id="${sec.id}" class="th-section ${animCls}">
    <div class="th-container">
      <div class="th-section-header">
        <span class="th-eyebrow">${escapeHtml(c.eyebrow || 'Catalog')}</span>
        <h2 class="th-section-title">${escapeHtml(c.title)}</h2>
        <p class="th-section-subtitle">${escapeHtml(c.subtitle)}</p>
      </div>
      <div class="th-grid-3">
        ${(c.items || [])
          .map(
            (it: any) => `
          <div class="th-card" style="display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="th-tag">${escapeHtml(it.category)}</span>
              <strong style="color:var(--th-primary);">${escapeHtml(it.price)}</strong>
            </div>
            <h3 style="font-size:1.1rem;font-weight:700;">${escapeHtml(it.title)}</h3>
            <p style="color:var(--th-muted);font-size:0.88rem;">${escapeHtml(it.description)}</p>
            <a href="#sec-cta" class="th-btn th-btn-secondary" style="margin-top:auto;">${escapeHtml(it.actionLabel || 'View Details')}</a>
          </div>`
          )
          .join('')}
      </div>
    </div>
  </section>`;

    case 'menu-pricing':
      return `
  <section id="${sec.id}" class="th-section ${animCls}">
    <div class="th-container">
      <div class="th-section-header th-center">
        <span class="th-eyebrow">${escapeHtml(c.eyebrow || 'Pricing')}</span>
        <h2 class="th-section-title">${escapeHtml(c.title)}</h2>
      </div>
      <div class="th-grid-3">
        ${(c.items || [])
          .map(
            (tier: any) => `
          <div class="th-card" style="display:flex;flex-direction:column;gap:12px;">
            <h3 style="font-size:1.15rem;font-weight:700;">${escapeHtml(tier.name)}</h3>
            <div style="font-size:1.85rem;font-weight:800;color:var(--th-primary);">${escapeHtml(tier.price)}</div>
            <p style="color:var(--th-muted);font-size:0.9rem;">${escapeHtml(tier.description)}</p>
            <a href="#sec-cta" class="th-btn th-btn-primary" style="margin-top:auto;">${escapeHtml(tier.cta || 'Choose')}</a>
          </div>`
          )
          .join('')}
      </div>
    </div>
  </section>`;

    case 'testimonials':
      return `
  <section id="${sec.id}" class="th-section ${animCls}">
    <div class="th-container">
      <div class="th-section-header th-center">
        <span class="th-eyebrow">${escapeHtml(c.eyebrow || 'Testimonials')}</span>
        <h2 class="th-section-title">${escapeHtml(c.title)}</h2>
      </div>
      <div class="th-grid-3">
        ${(c.items || [])
          .map(
            (t: any) => `
          <div class="th-card" style="display:flex;flex-direction:column;gap:12px;">
            <div style="color:#f59e0b;">★★★★★</div>
            <p style="font-size:0.95rem;">“${escapeHtml(t.quote)}”</p>
            <div><strong>${escapeHtml(t.name)}</strong><div style="font-size:0.8rem;color:var(--th-muted);">${escapeHtml(t.role)}</div></div>
          </div>`
          )
          .join('')}
      </div>
    </div>
  </section>`;

    case 'faq':
      return `
  <section id="${sec.id}" class="th-section ${animCls}">
    <div class="th-container">
      <div class="th-section-header th-center">
        <span class="th-eyebrow">${escapeHtml(c.eyebrow || 'FAQ')}</span>
        <h2 class="th-section-title">${escapeHtml(c.title)}</h2>
      </div>
      <div class="th-faq-list">
        ${(c.items || [])
          .map(
            (q: any) => `
          <div class="th-faq-item">
            <button type="button" class="th-faq-trigger">${escapeHtml(q.question)} <span>+</span></button>
            <div class="th-faq-body" style="display:none;">${escapeHtml(q.answer)}</div>
          </div>`
          )
          .join('')}
      </div>
    </div>
  </section>`;

    case 'cta':
      return `
  <section id="${sec.id}" class="th-section ${animCls}">
    <div class="th-container">
      <div class="th-card" style="background:linear-gradient(135deg,var(--th-primary),var(--th-secondary));color:#fff;padding:48px 36px;text-align:center;border:none;">
        <h2 class="th-section-title" style="color:#fff;">${escapeHtml(c.title)}</h2>
        <p style="color:rgba(255,255,255,0.85);max-width:560px;margin:0 auto 24px;">${escapeHtml(c.subtitle)}</p>
        <a href="#top" class="th-btn" style="background:#fff;color:var(--th-secondary);">${escapeHtml(c.primaryCta || 'Get Started')}</a>
      </div>
    </div>
  </section>`;

    case 'footer':
      return `
  <footer id="${sec.id}" class="th-footer">
    <div class="th-container">
      <div class="th-footer-grid">
        <div>
          <h4>${escapeHtml(c.brandName || doc.brandName)}</h4>
          <p style="color:#94a3b8;font-size:0.88rem;margin-bottom:12px;">${escapeHtml(c.description)}</p>
          <div style="font-size:0.84rem;color:#cbd5e1;">${escapeHtml(c.address)} · ${escapeHtml(c.phone)}</div>
        </div>
        ${(c.columns || [])
          .map(
            (col: any) => `
          <div>
            <h4>${escapeHtml(col.title)}</h4>
            <ul class="th-footer-links">
              ${(col.links || []).map((l: string) => `<li><a href="#top">${escapeHtml(l)}</a></li>`).join('')}
            </ul>
          </div>`
          )
          .join('')}
      </div>
      <div class="th-footer-bottom">
        <span>© ${new Date().getFullYear()} ${escapeHtml(c.brandName || doc.brandName)}.</span>
        <span>Exported from TemplateHub</span>
      </div>
    </div>
  </footer>`;

    default:
      return `
  <section id="${sec.id}" class="th-section ${animCls}">
    <div class="th-container">
      <div class="th-card">
        <span class="th-eyebrow">${escapeHtml(c.eyebrow || sec.label)}</span>
        <h2 class="th-section-title">${escapeHtml(c.title || sec.label)}</h2>
        <p class="th-section-subtitle">${escapeHtml(c.subtitle || '')}</p>
      </div>
    </div>
  </section>`;
  }
}

function renderNavHtml(doc: TemplateDocument): string {
  const links = doc.navItems
    .map(
      (n) =>
        `<a href="${escapeHtml(n.href)}" class="th-nav-link">${renderIconSvg(n.icon, 16)}<span class="th-nav-label">${escapeHtml(n.label)}</span></a>`
    )
    .join('\n          ');

  const brand = `<a href="#top" class="th-brand"><span class="th-brand-mark">${renderIconSvg(doc.logoIcon, 18)}</span><span class="th-brand-text">${escapeHtml(doc.brandName)}</span></a>`;

  if (doc.navMode === 'bottom') {
    return `<nav class="th-nav-bottom">${links}</nav>`;
  }
  if (doc.navMode === 'floating-dock') {
    return `<div class="th-floating-dock-wrap"><nav class="th-floating-dock">${links}<a href="#sec-cta" class="th-btn th-btn-primary">${escapeHtml(doc.ctaLabel)}</a></nav></div>`;
  }
  if (
    doc.navMode === 'left-sidebar' ||
    doc.navMode === 'right-sidebar' ||
    doc.navMode === 'icon-rail' ||
    doc.navMode === 'expandable-sidebar'
  ) {
    const cls =
      doc.navMode === 'icon-rail'
        ? 'th-sidebar is-rail'
        : doc.navMode === 'expandable-sidebar'
        ? 'th-sidebar is-expandable is-expanded'
        : 'th-sidebar';
    return `<aside class="${cls}">${brand}<nav class="th-sidebar-links">${links}</nav><a href="#sec-cta" class="th-btn th-btn-primary th-sidebar-cta">${escapeHtml(doc.ctaLabel)}</a></aside>`;
  }

  return `
  <header class="th-nav-top">
    <div class="th-nav-top-inner">
      ${brand}
      <nav class="th-nav-links-row">
        ${links}
      </nav>
      <a href="#sec-cta" class="th-btn th-btn-primary">${escapeHtml(doc.ctaLabel)}</a>
    </div>
  </header>`;
}

export function generateExportBundle(doc: TemplateDocument): ExportBundle {
  const layoutCss = LAYOUT_CSS_MAP[doc.layoutId] || corporateCss;
  const themeOverrideBlock = `
.th-tpl {
  --th-primary: ${doc.theme.primary};
  --th-secondary: ${doc.theme.secondary};
  --th-accent: ${doc.theme.accent};
  --th-bg: ${doc.theme.background};
  --th-surface: ${doc.theme.surface};
  --th-text: ${doc.theme.text};
  --th-muted: ${doc.theme.muted};
  --th-border: ${doc.theme.border};
  --th-font-heading: ${doc.theme.fontHeading};
  --th-font-body: ${doc.theme.fontBody};
  --th-font-size: ${doc.theme.baseFontSize}px;
  --th-radius: ${doc.theme.radius}px;
  --th-blur: ${doc.theme.glassBlur ?? 0}px;
  --th-shadow: ${shadowCss(doc.theme.shadow)};
  --th-section-py: ${doc.theme.sectionPaddingY}px;
  --th-container-w: ${doc.theme.containerWidth}px;
}
${doc.customCss ? `\n/* Custom CSS */\n${doc.customCss}` : ''}
`;

  const stylesCss = `${baseCss}\n\n${navigationCss}\n\n${morphismsCss}\n\n${layoutCss}\n\n${themeOverrideBlock}`;
  let studioAnimBlock = '';
  if (doc.theme.studioAnimId) {
    const anim = STUDIO_ANIMATIONS.find((a) => a.id === doc.theme.studioAnimId);
    if (anim) {
      const dur = doc.theme.studioAnimDuration ?? 0.9;
      const sel =
        doc.theme.studioAnimTarget === 'buttons'
          ? '.th-btn'
          : doc.theme.studioAnimTarget === 'hero'
          ? '.th-hero-section'
          : '.th-card, .th-stat-card';
      studioAnimBlock =
        anim.mode === 'hover'
          ? `\n/* Studio Animation: ${anim.name} */\n${sel} { transition: all ${dur}s cubic-bezier(0.22,1,0.36,1); }\n${sel}:hover { ${anim.kf} }\n`
          : `\n/* Studio Animation: ${anim.name} */\n@keyframes th_${anim.id.replace(/[^a-z0-9]/gi, '_')} { ${anim.kf} }\n${sel} { animation: th_${anim.id.replace(/[^a-z0-9]/gi, '_')} ${dur}s cubic-bezier(0.22,1,0.36,1) ${anim.iter || '1'} both; }\n`;
    }
  }
  const animationsCss = `${animationsCssRaw}${studioAnimBlock}`;

  const isSidebar =
    doc.navMode === 'left-sidebar' ||
    doc.navMode === 'right-sidebar' ||
    doc.navMode === 'icon-rail' ||
    doc.navMode === 'expandable-sidebar';
  const navHtml = renderNavHtml(doc);
  const sectionsHtml = doc.sections.map((s) => renderSectionHtml(doc, s)).join('\n');

  const bodyInner =
    doc.navMode === 'bottom' || doc.navMode === 'floating-dock'
      ? `<main class="th-shell-main" id="top">${sectionsHtml}</main>\n${navHtml}`
      : isSidebar
      ? `${navHtml}\n<main class="th-shell-main" id="top">${sectionsHtml}</main>`
      : `${navHtml}\n<main class="th-shell-main" id="top">${sectionsHtml}</main>`;

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(doc.brandName)} — ${escapeHtml(doc.name)}</title>
  ${buildGoogleFontLinkTag([doc.theme.fontHeading, doc.theme.fontBody])}
  <link rel="stylesheet" href="styles.css" />
  <link rel="stylesheet" href="animations.css" />
</head>
<body style="margin:0;">
  <div class="th-tpl" data-layout="${doc.layoutId}" data-archetype="${doc.theme.archetype || 'standard'}" data-pattern="${doc.theme.surfacePattern || 'pat-none'}" data-anim-speed="${doc.theme.animationSpeed}" data-hover="${doc.theme.hoverEffect}">
    <div class="th-shell" data-nav="${doc.navMode}">
      ${bodyInner}
    </div>
  </div>
  <script src="script.js"></script>
</body>
</html>`;

  const scriptJs = `// TemplateHub Standalone Interactivity
document.querySelectorAll('.th-faq-trigger').forEach((btn) => {
  btn.addEventListener('click', () => {
    const body = btn.nextElementSibling;
    const isOpen = body.style.display === 'block';
    body.style.display = isOpen ? 'none' : 'block';
  });
});

document.querySelectorAll('.th-booking-form').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = form.querySelector('.th-booking-msg');
    if (msg) {
      msg.textContent = '✓ Request confirmed! We will contact you shortly.';
      msg.style.display = 'block';
    }
  });
});
`;

  const readmeMd = `# ${doc.brandName} (${doc.name})

Exported from **TemplateHub** — standalone HTML, scoped CSS, animations, and vanilla JS.

## Files
- \`index.html\` — Semantic markup with Google Fonts
- \`styles.css\` — Scoped CSS (\`.th-tpl\`), 9-mode navigation layout, and your customized CSS variables
- \`animations.css\` — Keyframes, hover effects, and speed tokens
- \`script.js\` — FAQ accordions and interactive forms

Open \`index.html\` directly in any browser to run.
`;

  return { html, stylesCss, animationsCss, scriptJs, readmeMd };
}

export async function downloadTemplateZip(doc: TemplateDocument): Promise<void> {
  const bundle = generateExportBundle(doc);
  const zip = new JSZip();
  zip.file('index.html', bundle.html);
  zip.file('styles.css', bundle.stylesCss);
  zip.file('animations.css', bundle.animationsCss);
  zip.file('script.js', bundle.scriptJs);
  zip.file('README.md', bundle.readmeMd);

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${doc.id}.zip`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
