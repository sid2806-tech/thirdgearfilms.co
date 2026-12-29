import { Check, Phone } from 'lucide-react';
import { BRAND, SERVICES } from '../data/siteData';
import { BlurHeading } from './BlurHeading';
import { SpringButton } from './SpringButton';

export function AboutPage({ highlightedService, onBookService, onNavigatePage }) {
  return (
    <div className="page-view-enter">
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow-pill">
            <span className="live-dot" />
            ABOUT THIRD GEAR FILMS
          </span>
          <BlurHeading as="h1" className="wx-display-xl" immediate>
            <span>BUILT FOR </span>
            <em className="serif-italic">every frame</em>
          </BlurHeading>
          <p className="wx-hero-sub" style={{ marginLeft: 0, textAlign: 'left', maxWidth: '66rem' }}>
            {BRAND.name} ({BRAND.domain}) is a full-service visual production house crafting
            commercial advertisements, reels, editorial photoshoots, wedding films, and pre-wedding
            stories.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.2rem', marginTop: '2.8rem' }}>
            <SpringButton variant="mint" onClick={() => onBookService('Production Shoot', 'contact')}>
              Book a Shoot
            </SpringButton>
            <SpringButton variant="dark" onClick={() => onNavigatePage('films')}>
              Explore Films Archive
            </SpringButton>
            <SpringButton variant="outline" href={BRAND.telHref}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.7rem' }}>
                <Phone size={15} />
                {BRAND.phoneDisplay}
              </span>
            </SpringButton>
          </div>
        </div>
      </section>

      <section className="wx-section" style={{ paddingTop: '2rem' }} aria-label="All Services">
        <div className="container">
          <span className="eyebrow-tag">FULL SERVICE ROSTER</span>
          <BlurHeading className="wx-display-lg" style={{ marginBottom: '3.2rem' }}>
            <span>PRODUCTION </span>
            <em className="serif-italic">services</em>
          </BlurHeading>

          <div className="about-services-list" style={{ marginTop: '2.8rem' }}>
            {SERVICES.map((srv) => {
              const anchorId = `service-${srv.slug.toLowerCase().replace(/\s+/g, '-')}`;
              const isHighlighted = highlightedService === srv.slug;
              return (
                <article
                  key={srv.id}
                  id={anchorId}
                  className={`about-service-row ${isHighlighted ? 'is-highlighted' : ''}`}
                >
                  <div className="about-service-row__img">
                    <img src={srv.image} alt={`${srv.title} — ${BRAND.domain}`} loading="lazy" />
                  </div>

                  <div>
                    <span className="turnaround-chip">
                      {srv.number} · Turnaround {srv.turnaround}
                    </span>
                    <h2 className="about-service-title">{srv.title}</h2>
                    <p className="about-service-desc">{srv.description}</p>
                    <div className="about-service-row__deliverables">
                      {srv.deliverables.map((d) => (
                        <span key={d} className="chip-tag">
                          <Check size={12} />
                          <span>{d}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="about-service-row__cta">
                    <SpringButton
                      variant={srv.accent === 'orange' ? 'orange' : 'mint'}
                      size="sm"
                      onClick={() => onBookService(srv.slug, 'contact')}
                    >
                      Book {srv.slug}
                    </SpringButton>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
