import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { BRAND, SERVICES } from '../data/siteData';
import { BrandMark } from './BrandMark';

export function Header({ currentPage, onNavigatePage, onSelectService }) {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const go = (page) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    onNavigatePage(page);
  };

  const pickService = (slug) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    onSelectService(slug);
    onNavigatePage('about', `service-${slug.toLowerCase().replace(/\s+/g, '-')}`);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          <a
            href="#home"
            className="brand-logo"
            onClick={(e) => {
              e.preventDefault();
              go('home');
            }}
            aria-label="Third Gear Films Home"
          >
            <BrandMark size={48} />
            <span className="brand-logo__text">
              thirdgearfilms<span>.co</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Primary Navigation">
            <button
              type="button"
              className={`nav-link ${currentPage === 'home' ? 'is-active' : ''}`}
              onClick={() => go('home')}
            >
              Home
            </button>

            <button
              type="button"
              className={`nav-link ${currentPage === 'about' ? 'is-active' : ''}`}
              onClick={() => go('about')}
            >
              About
            </button>

            <div
              className={`nav-dropdown-wrap ${dropdownOpen ? 'is-open' : ''}`}
              ref={dropdownRef}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                className={`nav-link ${dropdownOpen ? 'is-active' : ''}`}
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen((v) => !v)}
              >
                <span>Services</span>
                <ChevronDown size={15} className="nav-chevron" />
              </button>

              {dropdownOpen && (
                <div className="nav-dropdown-panel" role="menu">
                  {SERVICES.map((srv) => (
                    <button
                      key={srv.id}
                      type="button"
                      role="menuitem"
                      className="nav-dropdown-item"
                      onClick={() => pickService(srv.slug)}
                    >
                      <span>{srv.slug}</span>
                      <ArrowUpRight size={15} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              className={`nav-link ${currentPage === 'contact' ? 'is-active' : ''}`}
              onClick={() => go('contact')}
            >
              Contact
            </button>
          </nav>

          <button
            type="button"
            className="hamburger-btn"
            onClick={() => setMobileOpen(true)}
            aria-label="Open Navigation Menu"
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div
          className="mobile-menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div>
            <div className="header-inner">
              <a
                href="#home"
                className="brand-logo"
                onClick={(e) => {
                  e.preventDefault();
                  go('home');
                }}
              >
                <BrandMark size={44} />
                <span className="brand-logo__text">
                  thirdgearfilms<span>.co</span>
                </span>
              </a>

              <button
                type="button"
                className="hamburger-btn"
                style={{ display: 'inline-flex' }}
                onClick={() => setMobileOpen(false)}
                aria-label="Close Navigation Menu"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mobile-menu-list">
              <button type="button" className="mobile-menu-link" onClick={() => go('home')}>
                <span>Home</span>
                <ArrowUpRight size={24} />
              </button>
              <button type="button" className="mobile-menu-link" onClick={() => go('about')}>
                <span>About &amp; Services</span>
                <ArrowUpRight size={24} />
              </button>
              <button type="button" className="mobile-menu-link" onClick={() => go('contact')}>
                <span>Contact</span>
                <ArrowUpRight size={24} />
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <a href={BRAND.telHref} className="btn btn--orange" style={{ width: '100%' }}>
              Call {BRAND.phoneDisplay}
            </a>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--empty"
              style={{ width: '100%' }}
            >
              WhatsApp Brief
            </a>
          </div>
        </div>
      )}
    </>
  );
}
