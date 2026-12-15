import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  BRAND,
  CULTURE_CARDS,
  DIGITAL_FLOW_CARDS,
  PILLAR_LOGOS,
  STORIES_IN_MOTION,
} from '../data/siteData';
import { BrandMark } from './BrandMark';
import { BlurHeading } from './BlurHeading';
import { SpringButton } from './SpringButton';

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

export function HomePage({ onOpenProject, onNavigatePage, onBookService }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const heroRef = useRef(null);
  const trackRef = useRef(null);
  const coverSectionRef = useRef(null);
  const coverFrameRef = useRef(null);
  const stripesRef = useRef(null);
  const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0, moved: false });

  const filteredStories =
    activeFilter === 'All'
      ? STORIES_IN_MOTION
      : STORIES_IN_MOTION.filter((item) => item.category === activeFilter);

  // Smooth GSAP hero floating & pointer tilt + scrubbed Vision horizontal stripe wipe & frame expand
  useEffect(() => {
    const ctx = gsap.context(() => {
      const heroCards = heroRef.current?.querySelectorAll('.hero-card');
      if (heroCards?.length) {
        gsap.fromTo(
          heroCards,
          { opacity: 0, y: 40 },
          {
            opacity: (i) => (i === 0 || i === 4 ? 0.72 : i === 2 ? 1 : 0.9),
            y: 0,
            duration: 1.1,
            stagger: 0.08,
            ease: 'power3.out',
          }
        );
      }

      if (coverSectionRef.current && coverFrameRef.current && stripesRef.current) {
        const bars = stripesRef.current.querySelectorAll('.deco-line-bar');

        gsap.to(bars, {
          scaleY: 0,
          stagger: 0.06,
          ease: 'none',
          scrollTrigger: {
            trigger: coverSectionRef.current,
            start: 'top 85%',
            end: 'top 15%',
            scrub: 0.8,
          },
        });

        gsap.fromTo(
          coverFrameRef.current,
          { width: '78%', borderRadius: '20px' },
          {
            width: '94%',
            borderRadius: '14px',
            ease: 'none',
            scrollTrigger: {
              trigger: coverSectionRef.current,
              start: 'top 80%',
              end: 'center center',
              scrub: 0.8,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  // Gentle mouse parallax on Hero cards
  const handleHeroMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    const cards = heroRef.current.querySelectorAll('.hero-card');
    cards.forEach((card, idx) => {
      const depth = (idx - 2) * 8;
      gsap.to(card, {
        xPercent: nx * depth,
        yPercent: ny * 8,
        duration: 0.9,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    });
  };

  // Drag-to-scroll on Stories in Motion track
  const onTrackMouseDown = (e) => {
    if (!trackRef.current) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX - trackRef.current.offsetLeft,
      scrollLeft: trackRef.current.scrollLeft,
      moved: false,
    };
  };

  const onTrackMouseMove = (e) => {
    if (!dragState.current.isDown || !trackRef.current) return;
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.35;
    if (Math.abs(walk) > 6) dragState.current.moved = true;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const onTrackMouseUp = () => {
    dragState.current.isDown = false;
  };

  const scrollTrack = (dir) => {
    if (!trackRef.current) return;
    const step = Math.max(320, trackRef.current.clientWidth * 0.6);
    trackRef.current.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <div className="page-view-enter">
      {/* Band 1: Hero (WaveRun 100vh bottom-left anchored stage) */}
      <section
        id="home"
        ref={heroRef}
        className="hero"
        onMouseMove={handleHeroMouseMove}
        aria-label="Third Gear Films Hero"
      >
        <div className="hero-stage">
          <div className="hero-cards-fan">
            <button
              type="button"
              className="hero-card hero-card--1 hero-card--purple-monolith"
              onClick={() => onOpenProject(STORIES_IN_MOTION[5])}
              aria-label="Inspect Production Shoot reel"
            >
              <img src="/images/hero-cinema.jpg" alt="Third Gear Films cinema rig" />
            </button>

            <button
              type="button"
              className="hero-card hero-card--2"
              onClick={() => onOpenProject(STORIES_IN_MOTION[0])}
              aria-label="Inspect Commercial Advertisement shoot"
            >
              <img src="/images/work-ad.jpg" alt="Commercial advertisement shoot" />
            </button>

            <button
              type="button"
              className="hero-card hero-card--3"
              onClick={() => onOpenProject(STORIES_IN_MOTION[5])}
              aria-label="Inspect Third Gear Films Studio"
            >
              <img src="/images/hero-cinema.jpg" alt="Cinematographer operating cinema camera" />
            </button>

            <button
              type="button"
              className="hero-card hero-card--4"
              onClick={() => onOpenProject(STORIES_IN_MOTION[2])}
              aria-label="Inspect Editorial Photoshoot"
            >
              <img src="/images/work-photoshoot.jpg" alt="Editorial fashion photoshoot" />
            </button>

            <button
              type="button"
              className="hero-card hero-card--5 hero-card--stripe"
              onClick={() => onOpenProject(STORIES_IN_MOTION[3])}
              aria-label="Inspect Wedding and Pre-Wedding cinema"
            >
              <img
                src="/images/work-wedding.jpg"
                alt="Luxury wedding cinema frame"
                style={{ opacity: 0.72 }}
              />
            </button>
          </div>

          <div className="hero-center-emblem">
            <BrandMark size={150} />
          </div>
        </div>

        <div className="container">
          <div className="hero-bottom-copy">
            <BlurHeading as="h1" className="s-96" immediate>
              {BRAND.heroTitle}
            </BlurHeading>
            <p className="hero-subtitle">{BRAND.heroSubtitle}</p>
          </div>
        </div>
      </section>

      {/* Band 2: Stories in Motion Horizontal Showcase */}
      <section id="work" className="section-space" aria-labelledby="stories-heading">
        <div className="container">
          <div className="stories-header">
            <BlurHeading id="stories-heading" className="s-68">
              Stories in Motion
            </BlurHeading>

            <div className="slider-nav-row">
              <button
                type="button"
                className="circle-nav-btn"
                onClick={() => scrollTrack(-1)}
                aria-label="Scroll stories left"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                className="circle-nav-btn"
                onClick={() => scrollTrack(1)}
                aria-label="Scroll stories right"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="stories-filters" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeFilter === category}
                className={`filter-pill ${activeFilter === category ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div
            className="stories-track"
            ref={trackRef}
            onMouseDown={onTrackMouseDown}
            onMouseMove={onTrackMouseMove}
            onMouseUp={onTrackMouseUp}
            onMouseLeave={onTrackMouseUp}
          >
            {filteredStories.map((project) => (
              <button
                key={project.id}
                type="button"
                className="story-card"
                onClick={() => {
                  if (!dragState.current.moved) {
                    onOpenProject(project);
                  }
                }}
              >
                <div className="story-card__media">
                  <img
                    src={project.image}
                    alt={`${project.title} — ${project.category} by thirdgearfilms.co`}
                    loading="lazy"
                    draggable={false}
                  />
                </div>
                <div className="story-card__caption">
                  <h3 className="story-card__title">{project.title}</h3>
                  <p className="story-card__sub">{project.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Band 3: Monochrome Capabilities Strip */}
      <section className="logos-block" aria-label="Production Capabilities">
        <div className="container logos-row">
          {PILLAR_LOGOS.map((item) => (
            <button
              key={item.label}
              type="button"
              className="logo-word-btn"
              onClick={() => {
                onBookService(item.service, 'about');
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {/* Band 4: Scrubbed Horizontal Stripe Wipe + Expanding Vision Cover-CTA */}
      <section
        id="vision"
        ref={coverSectionRef}
        className="cover-cta"
        aria-labelledby="vision-heading"
      >
        <div ref={coverFrameRef} className="cover-cta__frame">
          <img
            src="/images/vision-backdrop.jpg"
            alt="Third Gear Films director on set at golden hour"
            className="cover-cta__bg"
            loading="lazy"
          />
          <div className="cover-cta__scrim" />

          <div ref={stripesRef} className="deco-lines-overlay" aria-hidden="true">
            <div className="deco-line-bar" />
            <div className="deco-line-bar" />
            <div className="deco-line-bar" />
            <div className="deco-line-bar" />
            <div className="deco-line-bar" />
          </div>

          <div className="cover-cta__content">
            <BlurHeading id="vision-heading" className="s-68">
              The vision behind the flow
            </BlurHeading>
            <p className="cover-cta__body">
              We believe in the power of real craft to shape how brands and stories are remembered.
              From commercial advertisements and high-velocity reels to photoshoots, weddings, and
              pre-weddings, thirdgearfilms.co moves every frame forward.
            </p>
            <SpringButton variant="purple" onClick={() => onNavigatePage('about')}>
              About Third Gear
            </SpringButton>
          </div>
        </div>
      </section>

      {/* Band 5: "We move with the frame" 5-Card Strip */}
      <section className="section-space" aria-labelledby="culture-heading">
        <div className="container">
          <div className="culture-header">
            <BlurHeading id="culture-heading" className="s-68">
              We move with the frame
            </BlurHeading>
            <p className="s-22" style={{ color: 'var(--text-light)', marginTop: '1.6rem' }}>
              Where creativity meets velocity – ads, reels, photoshoots, weddings &amp;
              pre-weddings. #thirdgearfilms
            </p>
          </div>

          <div className="culture-grid">
            {CULTURE_CARDS.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                className="culture-card"
                onClick={() => onOpenProject(STORIES_IN_MOTION[idx] || STORIES_IN_MOTION[0])}
                aria-label={card.alt}
              >
                <img src={card.image} alt={card.alt} loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Band 6: "Seamless Digital Flow" 4-Card Showcase */}
      <section className="section-space" aria-labelledby="digital-flow-heading">
        <div className="container">
          <BlurHeading id="digital-flow-heading" className="s-68">
            Seamless
            <br />
            Digital Flow
          </BlurHeading>

          <div className="digital-flow-grid">
            {DIGITAL_FLOW_CARDS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="flow-card"
                onClick={() =>
                  onBookService(
                    item.label === 'Instagram Reels'
                      ? 'Reels'
                      : item.label === 'Wedding & Pre-Wedding'
                        ? 'Wedding Shoots'
                        : item.label,
                    'contact'
                  )
                }
              >
                <div className="flow-card__media">
                  <img src={item.image} alt={item.alt} loading="lazy" />
                </div>
                <div className="flow-card__label">{item.label}</div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
