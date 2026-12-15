import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND, STORIES_IN_MOTION } from '../data/siteData';
import { BlurHeading } from './BlurHeading';
import { BrandMark } from './BrandMark';
import { SpringButton } from './SpringButton';

gsap.registerPlugin(ScrollTrigger);

const ARC_POSITIONS = [
  { x: -450, y: 58, rot: -26, z: 1 },
  { x: -275, y: 20, rot: -16, z: 2 },
  { x: -95, y: 2, rot: -6, z: 3 },
  { x: 95, y: 2, rot: 6, z: 4 },
  { x: 275, y: 20, rot: 16, z: 2 },
  { x: 450, y: 58, rot: 26, z: 1 },
];

export function FooterSection({ showBottomCta = true, onNavigatePage, onOpenProject, onOpenLegal }) {
  const arcRef = useRef(null);

  useEffect(() => {
    if (!showBottomCta || !arcRef.current) return;

    const ctx = gsap.context(() => {
      const cards = arcRef.current.querySelectorAll('.fanned-card');
      cards.forEach((card, idx) => {
        const pos = ARC_POSITIONS[idx] || ARC_POSITIONS[0];
        gsap.fromTo(
          card,
          { x: pos.x * 0.65, y: pos.y + 70, rotation: pos.rot * 0.5 },
          {
            x: pos.x,
            y: pos.y,
            rotation: pos.rot,
            ease: 'none',
            scrollTrigger: {
              trigger: arcRef.current,
              start: 'top 95%',
              end: 'bottom 85%',
              scrub: 0.7,
            },
          }
        );
      });
    }, arcRef);

    return () => ctx.revert();
  }, [showBottomCta]);

  return (
    <>
      {showBottomCta && (
        <section className="bottom-cta-section" aria-labelledby="bottom-cta-heading">
          <div className="container bottom-cta__inner">
            <BrandMark size={54} />
            <BlurHeading id="bottom-cta-heading" className="s-68">
              Ready to Move Forward?
            </BlurHeading>
            <SpringButton variant="orange" onClick={() => onNavigatePage('contact')}>
              Let&apos;s talk
            </SpringButton>
          </div>

          <div ref={arcRef} className="fanned-arc" aria-label="Featured Visual Frames">
            {STORIES_IN_MOTION.map((project, idx) => {
              const pos = ARC_POSITIONS[idx] || ARC_POSITIONS[0];
              return (
                <button
                  key={project.id}
                  type="button"
                  className="fanned-card"
                  style={{ zIndex: pos.z }}
                  onClick={() => onOpenProject(project)}
                  aria-label={`View ${project.title}`}
                >
                  <img src={project.image} alt={project.title} loading="lazy" />
                </button>
              );
            })}
          </div>
        </section>
      )}

      <footer className="site-footer">
        <div className="container">
          <div className="footer-top-links">
            <button type="button" onClick={() => onNavigatePage('contact')}>
              Get in touch
            </button>
            <button type="button" onClick={() => onOpenLegal('privacy')}>
              Privacy Policy
            </button>
            <button type="button" onClick={() => onOpenLegal('terms')}>
              Terms of Use
            </button>
          </div>

          <div className="footer-meta-row">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage('home');
              }}
              aria-label="Third Gear Films Home"
            >
              <BrandMark size={46} />
            </a>

            <div>
              © 2026 {BRAND.name} ({BRAND.domain}). All rights reserved.
            </div>

            <a href={BRAND.telHref} style={{ color: 'var(--amber)', fontWeight: 700 }}>
              Call {BRAND.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="footer-wordmark" aria-hidden="true">
          thirdgearfilms
        </div>

        <div className="footer-stripes" aria-hidden="true">
          <span style={{ height: '6px' }} />
          <span style={{ height: '9px' }} />
          <span style={{ height: '13px' }} />
          <span style={{ height: '18px' }} />
          <span style={{ height: '24px' }} />
        </div>
      </footer>
    </>
  );
}
