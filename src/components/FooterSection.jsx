import { BRAND, SERVICES } from '../data/siteData';
import { BlurHeading } from './BlurHeading';
import { BrandMark } from './BrandMark';
import { SpringButton } from './SpringButton';

export function FooterSection({ showBottomCta = true, onNavigatePage, onOpenLegal }) {
  return (
    <>
      {showBottomCta && (
        <section className="wx-bottom-cta" aria-labelledby="bottom-cta-heading">
          <div className="container">
            <div className="wx-bottom-cta__box">
              <span className="eyebrow-tag eyebrow-tag--mint">START A PRODUCTION</span>
              <BlurHeading id="bottom-cta-heading" className="wx-display-xl">
                <span>READY TO ROLL </span>
                <em className="serif-italic">in third gear?</em>
              </BlurHeading>
              <p className="wx-bottom-cta__copy">
                Commercial ads, 9:16 social reels, editorial photoshoots, weddings, and pre-wedding
                films — tailored to your schedule.
              </p>
              <div className="wx-hero-actions" style={{ marginTop: '2.8rem' }}>
                <SpringButton variant="mint" onClick={() => onNavigatePage('contact')}>
                  Book a Shoot
                </SpringButton>
                <SpringButton variant="orange" href={BRAND.telHref}>
                  Call {BRAND.phoneDisplay}
                </SpringButton>
              </div>
            </div>
          </div>
        </section>
      )}

      <footer className="wx-footer">
        <div className="container">
          <div className="wx-footer-grid">
            <div className="wx-footer-brand">
              <a
                href="#home"
                className="floating-nav-brand"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('home');
                }}
              >
                <BrandMark size={38} />
                <span className="floating-nav-brand__text">{BRAND.domain}</span>
              </a>
              <p className="wx-footer-desc">
                {BRAND.name} captures commercial advertisements, vertical reels, photoshoots,
                weddings, and pre-wedding cinema across {BRAND.location}.
              </p>
            </div>

            <div className="wx-footer-col">
              <h4>Explore</h4>
              <button type="button" onClick={() => onNavigatePage('home')}>
                Home
              </button>
              <button type="button" onClick={() => onNavigatePage('films')}>
                Films &amp; Reels
              </button>
              <button type="button" onClick={() => onNavigatePage('about')}>
                Services &amp; About
              </button>
              <button type="button" onClick={() => onNavigatePage('contact')}>
                Book a Shoot
              </button>
            </div>

            <div className="wx-footer-col">
              <h4>Capabilities</h4>
              {SERVICES.slice(0, 4).map((srv) => (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() =>
                    onNavigatePage('about', `service-${srv.slug.toLowerCase().replace(/\s+/g, '-')}`)
                  }
                >
                  {srv.slug}
                </button>
              ))}
            </div>

            <div className="wx-footer-col">
              <h4>Direct Desk</h4>
              <a href={BRAND.telHref}>{BRAND.phoneDisplay}</a>
              <a href={BRAND.whatsappHref} target="_blank" rel="noopener noreferrer">
                WhatsApp Studio
              </a>
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              <button type="button" onClick={() => onOpenLegal('privacy')}>
                Privacy Policy
              </button>
              <button type="button" onClick={() => onOpenLegal('terms')}>
                Terms of Use
              </button>
            </div>
          </div>

          <div className="wx-footer-bottom">
            <span>© 2026 {BRAND.name} ({BRAND.domain}). All rights reserved.</span>
            <span>{BRAND.location}</span>
          </div>

          <div className="wx-footer-wordmark" aria-hidden="true">
            THIRDGEARFILMS
          </div>
        </div>
      </footer>
    </>
  );
}
