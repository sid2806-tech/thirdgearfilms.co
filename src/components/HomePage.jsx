import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Film,
  Heart,
  Play,
  Sparkles,
  Video,
} from 'lucide-react';
import {
  BRAND,
  FAQ_ITEMS,
  HERO_CORNER_CARDS,
  INSTAGRAM_REELS,
  MARQUEE_TOKENS,
  PROCESS_STEPS,
  SERVICES,
  STORIES_IN_MOTION,
} from '../data/siteData';
import { BlurHeading } from './BlurHeading';
import { BOUNCE_EASE } from './Preloader';
import { SpringButton } from './SpringButton';
import { HeroAmbientVideoReel, VideoMasonryGrid, VideoPreviewMedia } from './VideoMediaSlot';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = [
  'All',
  'Production Shoot',
  'Advertisement',
  'Reels',
  'Photoshoot',
  'Wedding Shoots',
  'Pre-Wedding',
];

const SERVICE_ICONS = {
  'production-shoot': Clapperboard,
  advertisement: Video,
  reels: Film,
  photoshoot: Camera,
  wedding: Heart,
  prewedding: Sparkles,
};

export function HomePage({ introReady = true, onOpenProject, onNavigatePage, onBookService }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [openFaq, setOpenFaq] = useState(0);
  const heroRef = useRef(null);
  const marqueeTrackRef = useRef(null);
  const reelsTrackRef = useRef(null);
  const workGridRef = useRef(null);

  const filteredStories =
    activeFilter === 'All'
      ? STORIES_IN_MOTION
      : STORIES_IN_MOTION.filter((item) => item.category === activeFilter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Philosophy velocity-reactive marquee (WebxyStudio signature)
      if (marqueeTrackRef.current) {
        const tween = gsap.to(marqueeTrackRef.current, {
          xPercent: -50,
          repeat: -1,
          duration: 24,
          ease: 'none',
        });

        ScrollTrigger.create({
          onUpdate: (self) => {
            const vel = Math.min(3.5, 1 + Math.abs(self.getVelocity()) / 900);
            gsap.to(tween, { timeScale: vel, duration: 0.35, overwrite: 'auto' });
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  // WebxyStudio-style Hero corner card bounce reveal once Preloader curtain lifts
  useEffect(() => {
    if (!introReady) return;
    const cornerCards = heroRef.current?.querySelectorAll('.hero-corner-card');
    if (!cornerCards?.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cornerCards,
        { scale: 0.85, opacity: 0.6 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.65,
          stagger: { each: 0.03, from: 'center' },
          ease: BOUNCE_EASE,
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [introReady]);

  const handleHeroMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    const cards = heroRef.current.querySelectorAll('.hero-corner-card');
    cards.forEach((card, idx) => {
      const factor = idx % 2 === 0 ? 12 : -12;
      gsap.to(card, {
        x: nx * factor,
        y: ny * 10,
        duration: 0.7,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    });
  };

  const scrollReels = (dir) => {
    if (!reelsTrackRef.current) return;
    const step = Math.max(300, reelsTrackRef.current.clientWidth * 0.65);
    reelsTrackRef.current.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const openProjectById = (projectId, initialCutIndex = 0) => {
    const found = STORIES_IN_MOTION.find((p) => p.id === projectId) || STORIES_IN_MOTION[0];
    onOpenProject(found, initialCutIndex);
  };

  return (
    <div className="page-view-enter">
      {/* 1. WebxyStudio Editorial Hero on Warm Ivory */}
      <section
        id="home"
        ref={heroRef}
        className="wx-hero"
        onMouseMove={handleHeroMouseMove}
        aria-label="Third Gear Films Hero"
      >
        <HeroAmbientVideoReel items={STORIES_IN_MOTION} />

        <div className="wx-hero-watermark" aria-hidden="true">
          3G
        </div>

        {/* 4 Tilted Floating Corner Preview Cards */}
        <div className="hero-corners-layer">
          {HERO_CORNER_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              className={`hero-corner-card hero-corner-card--${card.slot}`}
              onClick={() => openProjectById(card.projectId)}
              aria-label={`Preview ${card.title}`}
            >
              <div className="hero-corner-card__media">
                <img src={card.image} alt={card.title} />
                <span className={`pill-badge pill-badge--${card.badgeTone}`}>{card.badge}</span>
              </div>
              <div className="hero-corner-card__meta">
                <span>{card.title}</span>
                <Play size={13} fill="currentColor" />
              </div>
            </button>
          ))}
        </div>

        <div className="container wx-hero-center">
          <span className="eyebrow-pill">
            <span className="live-dot" />
            FILM &amp; VISUAL PRODUCTION HOUSE
          </span>

          <h1 className="wx-display-xl">
            <span>{BRAND.heroTitleTop} </span>
            <em className="serif-italic">{BRAND.heroTitleItalic}</em>
            <br />
            <span>{BRAND.heroTitleBottom} </span>
            <em className="serif-italic">{BRAND.heroTitleEnd}</em>
          </h1>

          <p className="wx-hero-sub">{BRAND.heroSubtitle}</p>

          <div className="wx-hero-actions">
            <SpringButton variant="mint" onClick={() => onNavigatePage('contact')}>
              Book a Shoot
            </SpringButton>
            <button
              type="button"
              className="wx-text-link"
              onClick={() => openProjectById('city-aura-film')}
            >
              <span>Watch 2026 Showreel</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* 2. WebxyStudio Numbered Capabilities Grid (01-06) */}
      <section className="wx-section" aria-labelledby="capabilities-heading">
        <div className="container">
          <div className="section-head-split">
            <div>
              <span className="eyebrow-tag">OUR CAPABILITIES</span>
              <BlurHeading id="capabilities-heading" className="wx-display-lg">
                <span>PRODUCTION </span>
                <em className="serif-italic">disciplines</em>
              </BlurHeading>
            </div>
            <p className="section-head-note">
              Six specialized production tracks built for brands, creators, and destination
              celebrations.
            </p>
          </div>

          <div className="capabilities-grid">
            {SERVICES.map((srv) => {
              const IconComp = SERVICE_ICONS[srv.id] || Film;
              return (
                <article key={srv.id} className="capability-card">
                  <div className="capability-card__top">
                    <span className="capability-num">{srv.number}</span>
                    <span className={`capability-icon capability-icon--${srv.accent}`}>
                      <IconComp size={18} />
                    </span>
                  </div>

                  <h3 className="capability-title">{srv.title}</h3>
                  <p className="capability-tagline">{srv.tagline}</p>

                  <ul className="capability-list">
                    {srv.deliverables.slice(0, 3).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="capability-footer">
                    <span className="turnaround-chip">Turnaround · {srv.turnaround}</span>
                    <div className="capability-actions">
                      <button
                        type="button"
                        className="cap-link-btn"
                        onClick={() => {
                          setActiveFilter(srv.slug);
                          workGridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                      >
                        View Films
                      </button>
                      <button
                        type="button"
                        className="cap-pill-btn"
                        onClick={() => onBookService(srv.slug, 'contact')}
                      >
                        Inquire <ArrowUpRight size={13} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Selected Films & Video Masonry Showcase (Dark Forest Rounded Block + Ananda Video Grid) */}
      <section ref={workGridRef} className="wx-dark-band" aria-labelledby="selected-films-heading">
        <div className="container">
          <div className="section-head-split section-head-split--dark">
            <div>
              <span className="eyebrow-tag eyebrow-tag--mint">SELECTED WORK</span>
              <BlurHeading id="selected-films-heading" className="wx-display-lg">
                <span>SELECTED </span>
                <em className="serif-italic">films</em>
              </BlurHeading>
            </div>

            <SpringButton variant="orange" size="sm" onClick={() => onNavigatePage('films')}>
              VIEW ALL FILMS ({STORIES_IN_MOTION.length})
            </SpringButton>
          </div>

          <div className="dark-filter-row" role="tablist" aria-label="Filter films by category">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeFilter === category}
                className={`dark-filter-pill ${activeFilter === category ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Ananda Industries varied-aspect-ratio video masonry grid + WebxyStudio play-cut badges */}
          <VideoMasonryGrid projects={filteredStories} onOpenProject={onOpenProject} />
        </div>
      </section>

      {/* 4. Ananda Industries Homepage-style Vertical 9:16 Reels Carousel */}
      <section className="wx-section reels-showcase-section" aria-labelledby="reels-strip-heading">
        <div className="container">
          <div className="section-head-split">
            <div>
              <span className="eyebrow-tag">REELS IN MOTION</span>
              <BlurHeading id="reels-strip-heading" className="wx-display-lg">
                <span>VERTICAL </span>
                <em className="serif-italic">reels</em>
                <span> &amp; STORIES</span>
              </BlurHeading>
            </div>

            <div className="reels-nav-controls">
              <button
                type="button"
                className="circle-arrow-btn"
                onClick={() => scrollReels(-1)}
                aria-label="Scroll reels left"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="circle-arrow-btn"
                onClick={() => scrollReels(1)}
                aria-label="Scroll reels right"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div ref={reelsTrackRef} className="reels-carousel-track">
            {INSTAGRAM_REELS.map((reel) => {
              const hasNativeOrIg = Boolean(reel.videoUrl || reel.instagramUrl);
              return (
                <article
                  key={reel.id}
                  className="reel-vertical-card"
                  role="button"
                  tabIndex={0}
                  onClick={() => openProjectById(reel.projectId)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openProjectById(reel.projectId);
                    }
                  }}
                >
                  <VideoPreviewMedia
                    className="reel-vertical-card__media"
                    videoUrl={reel.videoUrl}
                    instagramUrl={reel.instagramUrl}
                    allowInstagramEmbed={Boolean(reel.instagramUrl && !reel.videoUrl)}
                    poster={reel.poster}
                    alt={reel.title}
                  />

                  {!reel.instagramUrl && (
                    <>
                      <div className="reel-vertical-card__scrim" />
                      <div className="reel-vertical-card__top">
                        <span className="pill-badge pill-badge--orange">{reel.tag}</span>
                        <span className="reel-duration-pill">{reel.duration}</span>
                      </div>
                      <div className="reel-vertical-card__bottom">
                        <span className="tile-play-circle tile-play-circle--sm">
                          <Play size={14} fill="currentColor" />
                        </span>
                        <div>
                          <h4>{reel.title}</h4>
                          <span>{hasNativeOrIg ? 'Tap to watch with sound' : '9:16 Reel Slot'}</span>
                        </div>
                      </div>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WebxyStudio 3-Step Methodology */}
      <section className="wx-section wx-section--soft" aria-labelledby="process-heading">
        <div className="container">
          <div className="section-head-split">
            <div>
              <span className="eyebrow-tag">OUR METHODOLOGY</span>
              <BlurHeading id="process-heading" className="wx-display-lg">
                <span>FROM BRIEF TO </span>
                <em className="serif-italic">final grade</em>
              </BlurHeading>
            </div>
          </div>

          <div className="process-grid">
            {PROCESS_STEPS.map((item) => (
              <article key={item.step} className="process-card">
                <span className="process-step-num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WebxyStudio Philosophy Dark Block + Scroll-Velocity Marquee */}
      <section className="wx-dark-band wx-philosophy-band" aria-labelledby="philosophy-heading">
        <div className="container philosophy-inner">
          <span className="eyebrow-tag eyebrow-tag--mint">THE THIRD GEAR STANDARD</span>
          <BlurHeading id="philosophy-heading" className="wx-display-lg">
            <span>BUILT FOR </span>
            <em className="serif-italic">velocity</em>
            <span> &amp; </span>
            <em className="serif-italic">cinema craft</em>
          </BlurHeading>
          <p className="philosophy-copy">
            Whether it is a 60-second automotive commercial, a 12-part social reel drop, or a
            three-day heritage wedding, every shoot at {BRAND.domain} runs with studio lighting
            discipline and sharp editorial pacing.
          </p>
          <SpringButton variant="mint" onClick={() => onNavigatePage('about')}>
            Explore Full Capabilities
          </SpringButton>
        </div>

        <div className="velocity-marquee-wrap" aria-hidden="true">
          <div ref={marqueeTrackRef} className="velocity-marquee-track">
            {[...MARQUEE_TOKENS, ...MARQUEE_TOKENS].map((token, idx) => (
              <span key={`${token}-${idx}`} className="velocity-marquee-item">
                {token} <span className="marquee-dot">•</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ Accordion */}
      <section className="wx-section" aria-labelledby="faq-heading">
        <div className="container">
          <div className="section-head-split">
            <div>
              <span className="eyebrow-tag">ANSWERS</span>
              <BlurHeading id="faq-heading" className="wx-display-lg">
                <span>FREQUENTLY </span>
                <em className="serif-italic">asked</em>
              </BlurHeading>
            </div>
            <SpringButton variant="dark" size="sm" onClick={() => onNavigatePage('contact')}>
              Ask Our Desk
            </SpringButton>
          </div>

          <div className="wx-faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="wx-faq-item">
                  <button
                    type="button"
                    className="wx-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.25s ease',
                        flexShrink: 0,
                      }}
                    />
                  </button>
                  {isOpen && <div className="wx-faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
