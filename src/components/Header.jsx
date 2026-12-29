import { useState } from 'react';
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { BRAND, SERVICES } from '../data/siteData';
import { BrandMark } from './BrandMark';

export function Header({ currentPage, onNavigatePage, onSelectService }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (page, targetId) => {
    setMenuOpen(false);
    onNavigatePage(page, targetId);
  };

  const pickService = (slug) => {
    setMenuOpen(false);
    onSelectService(slug);
    onNavigatePage('about', `service-${slug.toLowerCase().replace(/\s+/g, '-')}`);
  };

  return (
    <>
      {/* WebxyStudio-style centered floating pill top navbar */}
      <header className="site-header">
        <div className="floating-nav-pill">
          <a
            href="#home"
            className="floating-nav-brand"
            onClick={(e) => {
              e.preventDefault();
              go('home');
            }}
            aria-label="Third Gear Films Home"
          >
            <BrandMark size={28} />
            <span className="floating-nav-brand__text">{BRAND.shortMark}</span>
            <span className="live-dot" aria-hidden="true" />
          </a>

          <nav className="floating-nav-links" aria-label="Primary Navigation">
            <button
              type="button"
              className={`floating-nav-link ${currentPage === 'home' ? 'is-active' : ''}`}
              onClick={() => go('home')}
            >
              Home
            </button>
            <button
              type="button"
              className={`floating-nav-link ${currentPage === 'films' ? 'is-active' : ''}`}
              onClick={() => go('films')}
            >
              Films
            </button>
            <button
              type="button"
              className={`floating-nav-link ${currentPage === 'about' ? 'is-active' : ''}`}
              onClick={() => go('about')}
            >
              Services
            </button>
            <button
              type="button"
              className={`floating-nav-link ${currentPage === 'contact' ? 'is-active' : ''}`}
              onClick={() => go('contact')}
            >
              Contact
            </button>
          </nav>

          <button
            type="button"
            className="floating-menu-btn"
            onClick={() => setMenuOpen(true)}
            aria-label="Open Studio Menu"
            aria-expanded={menuOpen}
          >
            <span>MENU</span>
            <Menu size={15} />
          </button>
        </div>
      </header>

      {/* Bottom-center live availability pill & bottom-right WhatsApp FAB (WebxyStudio chrome) */}
      <div className="floating-status-pill" aria-hidden="true">
        <span className="live-dot" />
        <span>{BRAND.liveStatus}</span>
      </div>

      <a
        href={BRAND.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp-fab"
        aria-label="WhatsApp Third Gear Films"
      >
        <MessageCircle size={16} />
        <span>WHATSAPP US</span>
      </a>

      {/* Fullscreen Editorial Menu Drawer */}
      {menuOpen && (
        <div
          className="menu-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Studio Navigation Menu"
          onClick={() => setMenuOpen(false)}
        >
          <div className="menu-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="menu-drawer-top">
              <a
                href="#home"
                className="floating-nav-brand"
                onClick={(e) => {
                  e.preventDefault();
                  go('home');
                }}
              >
                <BrandMark size={34} />
                <span className="floating-nav-brand__text">{BRAND.domain}</span>
              </a>

              <button
                type="button"
                className="menu-close-circle"
                onClick={() => setMenuOpen(false)}
                aria-label="Close Menu"
              >
                <X size={18} />
              </button>
            </div>

            <div className="menu-drawer-grid">
              <div className="menu-drawer-primary">
                <span className="eyebrow-tag">NAVIGATION</span>
                <button type="button" className="drawer-big-link" onClick={() => go('home')}>
                  <span>Home</span>
                  <ArrowUpRight size={24} />
                </button>
                <button type="button" className="drawer-big-link" onClick={() => go('films')}>
                  <span>Films &amp; Reels Showcase</span>
                  <ArrowUpRight size={24} />
                </button>
                <button type="button" className="drawer-big-link" onClick={() => go('about')}>
                  <span>Capabilities &amp; About</span>
                  <ArrowUpRight size={24} />
                </button>
                <button type="button" className="drawer-big-link" onClick={() => go('contact')}>
                  <span>Book a Shoot</span>
                  <ArrowUpRight size={24} />
                </button>
              </div>

              <div className="menu-drawer-services">
                <span className="eyebrow-tag">PRODUCTION DISCIPLINES</span>
                <div className="drawer-service-chips">
                  {SERVICES.map((srv) => (
                    <button
                      key={srv.id}
                      type="button"
                      className="drawer-service-chip"
                      onClick={() => pickService(srv.slug)}
                    >
                      <span>
                        {srv.number} · {srv.slug}
                      </span>
                      <ArrowUpRight size={14} />
                    </button>
                  ))}
                </div>

                <div className="drawer-contact-box">
                  <span className="eyebrow-tag">DIRECT BOOKING DESK</span>
                  <a href={BRAND.telHref} className="drawer-phone">
                    <Phone size={16} />
                    <span>{BRAND.phoneDisplay}</span>
                  </a>
                  <p>{BRAND.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
