import React, { useState } from 'react';
import { NavItem, NavMode } from '../types/template';
import { renderIconSvg } from '../data/presets';

interface NavigationShellProps {
  navMode: NavMode;
  brandName: string;
  logoIcon: string;
  navItems: NavItem[];
  ctaLabel: string;
  activeNavId?: string;
  onNavigate?: (navId: string) => void;
  extraActions?: React.ReactNode;
  children: React.ReactNode;
}

export const NavigationShell: React.FC<NavigationShellProps> = ({
  navMode,
  brandName,
  logoIcon,
  navItems,
  ctaLabel,
  activeNavId,
  onNavigate,
  extraActions,
  children,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [megaOpenId, setMegaOpenId] = useState<string | null>(null);
  const [internalActiveId, setInternalActiveId] = useState(navItems[0]?.id || 'home');

  const currentActiveId = activeNavId || internalActiveId;

  const navigateTo = (id: string, href?: string) => {
    setInternalActiveId(id);
    setDrawerOpen(false);
    setMegaOpenId(null);
    if (onNavigate) {
      onNavigate(id);
    } else if (href) {
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const Brand = (
    <a
      href="#top"
      onClick={(e) => {
        e.preventDefault();
        navigateTo(navItems[0]?.id || 'home', '#top');
      }}
      className="th-brand"
    >
      <span
        className="th-brand-mark"
        dangerouslySetInnerHTML={{ __html: renderIconSvg(logoIcon, 18) }}
      />
      <span className="th-brand-text">{brandName}</span>
    </a>
  );

  const renderLink = (item: NavItem, showLabel = true) => (
    <a
      key={item.id}
      href={item.href}
      onClick={(e) => {
        e.preventDefault();
        navigateTo(item.id, item.href);
      }}
      className={`th-nav-link ${currentActiveId === item.id ? 'is-active' : ''}`}
      title={item.label}
    >
      <span dangerouslySetInnerHTML={{ __html: renderIconSvg(item.icon, 16) }} />
      {showLabel && <span className="th-nav-label">{item.label}</span>}
    </a>
  );

  const isSidebarMode =
    navMode === 'left-sidebar' ||
    navMode === 'right-sidebar' ||
    navMode === 'icon-rail' ||
    navMode === 'expandable-sidebar';

  return (
    <div className="th-shell" data-nav={navMode}>
      {/* Top Bar / Hamburger / Mega Menu Header */}
      {(navMode === 'top' || navMode === 'hamburger-drawer' || navMode === 'mega-menu') && (
        <header className="th-nav-top">
          <div className="th-nav-top-inner">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, flex: '1 1 200px' }}>
              {navMode === 'hamburger-drawer' && (
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  aria-label="Open menu"
                  className="th-btn th-btn-secondary"
                  style={{ padding: '8px 10px', flexShrink: 0 }}
                >
                  ☰
                </button>
              )}
              {Brand}
            </div>

            {navMode === 'top' && (
              <nav className="th-nav-links-row">
                {navItems.map((item) => renderLink(item))}
              </nav>
            )}

            {navMode === 'mega-menu' && (
              <nav className="th-nav-links-row">
                {navItems.map((item) => (
                  <div
                    key={item.id}
                    className="th-mega-wrapper"
                    onMouseEnter={() => setMegaOpenId(item.id)}
                    onMouseLeave={() => setMegaOpenId(null)}
                  >
                    {renderLink(item)}
                    {megaOpenId === item.id && (
                      <div className="th-mega-dropdown">
                        {(item.children && item.children.length > 0
                          ? item.children
                          : [
                              {
                                label: `${item.label} Overview`,
                                description: `Explore ${item.label.toLowerCase()} capabilities and live tools.`,
                                href: item.href,
                              },
                              {
                                label: `Quick Start: ${item.label}`,
                                description: 'Jump directly to interactive details and scheduling.',
                                href: item.href,
                              },
                            ]
                        ).map((sub, idx) => (
                          <a
                            key={idx}
                            href={sub.href}
                            onClick={(e) => {
                              e.preventDefault();
                              setMegaOpenId(null);
                            }}
                            className="th-mega-item"
                          >
                            <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: 2 }}>
                              {sub.label}
                            </div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--th-muted)' }}>
                              {sub.description}
                            </div>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', maxWidth: '100%' }}>
              {extraActions}
              <a
                href="#sec-cta"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('interactive', '#sec-cta');
                }}
                className="th-btn th-btn-primary"
                style={{ padding: '8px 14px', fontSize: '0.82rem', whiteSpace: 'nowrap' }}
              >
                {ctaLabel}
              </a>
            </div>
          </div>
        </header>
      )}

      {/* Drawer Overlay for Hamburger Mode */}
      {navMode === 'hamburger-drawer' && drawerOpen && (
        <div className="th-drawer-backdrop" onClick={() => setDrawerOpen(false)}>
          <aside className="th-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              {Brand}
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="th-btn th-btn-secondary"
                style={{ padding: '6px 10px' }}
              >
                ✕
              </button>
            </div>
            <div className="th-sidebar-links">{navItems.map((item) => renderLink(item))}</div>
            <a
              href="#sec-cta"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('interactive', '#sec-cta');
              }}
              className="th-btn th-btn-primary"
            >
              {ctaLabel}
            </a>
          </aside>
        </div>
      )}

      {/* Sidebar Modes */}
      {isSidebarMode && (
        <aside
          className={`th-sidebar ${
            navMode === 'icon-rail' ? 'is-rail' : ''
          } ${navMode === 'expandable-sidebar' ? `is-expandable ${expanded ? 'is-expanded' : ''}` : ''}`}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            {Brand}
            {navMode === 'expandable-sidebar' && (
              <button
                type="button"
                onClick={() => setExpanded(!expanded)}
                className="th-btn th-btn-secondary"
                style={{ padding: '6px 9px', fontSize: '0.78rem' }}
                title={expanded ? 'Collapse sidebar' : 'Expand sidebar'}
              >
                {expanded ? '«' : '»'}
              </button>
            )}
          </div>
          <nav className="th-sidebar-links">
            {navItems.map((item) => renderLink(item))}
          </nav>
          <a
            href="#sec-cta"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('interactive', '#sec-cta');
            }}
            className="th-btn th-btn-primary th-sidebar-cta"
            style={{ width: '100%' }}
          >
            {ctaLabel}
          </a>
        </aside>
      )}

      {/* Main Content */}
      <main className="th-shell-main" id="top">
        {children}
      </main>

      {/* Bottom Bar */}
      {navMode === 'bottom' && (
        <nav className="th-nav-bottom">
          {navItems.slice(0, 5).map((item) => renderLink(item))}
        </nav>
      )}

      {/* Floating Dock */}
      {navMode === 'floating-dock' && (
        <div className="th-floating-dock-wrap">
          <nav className="th-floating-dock">
            {navItems.map((item) => renderLink(item))}
            <a href="#sec-cta" className="th-btn th-btn-primary" style={{ padding: '7px 14px', fontSize: '0.82rem', borderRadius: '999px' }}>
              {ctaLabel}
            </a>
          </nav>
        </div>
      )}
    </div>
  );
};
