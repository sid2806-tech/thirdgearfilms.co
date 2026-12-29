import { useState } from 'react';
import { BRAND, STORIES_IN_MOTION } from '../data/siteData';
import { BlurHeading } from './BlurHeading';
import { SpringButton } from './SpringButton';
import { VideoMasonryGrid } from './VideoMediaSlot';

const CATEGORIES = [
  'All',
  'Production Shoot',
  'Advertisement',
  'Reels',
  'Photoshoot',
  'Wedding Shoots',
  'Pre-Wedding',
];

export function FilmsPage({ onOpenProject, onNavigatePage }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered =
    activeFilter === 'All'
      ? STORIES_IN_MOTION
      : STORIES_IN_MOTION.filter((item) => item.category === activeFilter);

  return (
    <div className="page-view-enter">
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow-pill">
            <span className="live-dot" />
            FILMS &amp; VIDEO ARCHIVE
          </span>
          <BlurHeading as="h1" className="wx-display-xl" immediate>
            <span>SHOWREEL </span>
            <em className="serif-italic">in motion</em>
          </BlurHeading>
          <p className="wx-hero-sub" style={{ marginLeft: 0, textAlign: 'left' }}>
            Commercial advertisements, vertical 9:16 reels, editorial motion, and wedding films by{' '}
            {BRAND.domain}. Click any tile to switch cuts and play with audio.
          </p>
        </div>
      </section>

      <section className="wx-dark-band" aria-label="Full Video Gallery">
        <div className="container">
          <div className="section-head-split section-head-split--dark">
            <div className="dark-filter-row" role="tablist" aria-label="Filter archive by category" style={{ marginBottom: 0 }}>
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

            <SpringButton variant="mint" size="sm" onClick={() => onNavigatePage('contact')}>
              Book a Shoot
            </SpringButton>
          </div>

          <div style={{ marginTop: '3.2rem' }}>
            <VideoMasonryGrid projects={filtered} onOpenProject={onOpenProject} />
          </div>
        </div>
      </section>
    </div>
  );
}
