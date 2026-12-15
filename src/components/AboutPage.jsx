import { Check, Phone } from 'lucide-react';
import { BRAND, SERVICES } from '../data/siteData';
import { BlurHeading } from './BlurHeading';
import { SpringButton } from './SpringButton';

export function AboutPage({ highlightedService, onBookService }) {
  return (
    <div className="page-view-enter">
      <section className="subpage-hero">
        <div className="container">
          <BlurHeading as="h1" className="s-96" immediate>
            built for every frame
          </BlurHeading>
          <p className="hero-subtitle" style={{ maxWidth: '68rem' }}>
            {BRAND.name} ({BRAND.domain}) is a full-service visual production house crafting
            commercial advertisements, reels, editorial photoshoots, wedding films, and pre-wedding
            stories.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.4rem', marginTop: '3.2rem' }}>
            <SpringButton variant="orange" onClick={() => onBookService('Production Shoot', 'contact')}>
              Book a Shoot
            </SpringButton>
            <SpringButton variant="empty" href={BRAND.telHref}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.8rem' }}>
                <Phone size={16} />
                {BRAND.phoneDisplay}
              </span>
            </SpringButton>
          </div>
        </div>
      </section>

      <section className="section-space" style={{ paddingTop: '2rem' }} aria-label="All Services">
        <div className="container">
          <BlurHeading className="s-46" style={{ marginBottom: '3.2rem' }}>
            Production Services
          </BlurHeading>

          <div className="about-services-list" style={{ marginTop: '3.2rem' }}>
            {SERVICES.map((srv) => {
              const anchorId = `service-${srv.slug.toLowerCase().replace(/\s+/g, '-')}`;
              const isHighlighted = highlightedService === srv.slug;
              return (
                <article
                  key={srv.id}
                  id={anchorId}
                  className="about-service-row"
                  style={
                    isHighlighted
                      ? { background: 'rgba(156, 127, 249, 0.06)', paddingLeft: '1.6rem', paddingRight: '1.6rem', borderRadius: '14px' }
                      : undefined
                  }
                >
                  <div className="about-service-row__img">
                    <img src={srv.image} alt={`${srv.title} — ${BRAND.domain}`} loading="lazy" />
                  </div>

                  <div>
                    <span
                      style={{
                        color: 'var(--amber)',
                        fontSize: '1.35rem',
                        fontWeight: 700,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                      }}
                    >
                      Turnaround • {srv.turnaround}
                    </span>
                    <h2 className="s-46" style={{ marginTop: '0.6rem', marginBottom: '1rem' }}>
                      {srv.title}
                    </h2>
                    <p style={{ color: 'var(--text-light)', fontSize: '1.6rem' }}>
                      {srv.description}
                    </p>
                    <div className="about-service-row__deliverables">
                      {srv.deliverables.map((d) => (
                        <span key={d} className="chip-tag">
                          <Check size={12} style={{ display: 'inline', marginRight: '0.5rem', color: 'var(--purple-light)' }} />
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <SpringButton
                      variant={srv.accent === 'amber' ? 'orange' : 'purple'}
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
