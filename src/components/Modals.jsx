import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ExternalLink,
  Film,
  Pause,
  Phone,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { BRAND } from '../data/siteData';
import { SpringButton } from './SpringButton';
import { getInstagramEmbedUrl, getVimeoEmbedUrl } from './VideoMediaSlot';

/**
 * Combined WebxyStudio tabbed reel-switcher modal + Ananda Industries lightbox sound toggle.
 * Supports local MP4 (`videoUrl`), Vimeo (`vimeoId`), Instagram (`instagramUrl`),
 * and clean poster preview until the user adds their videos.
 */
export function ProjectModal({ project, initialCutIndex = 0, onClose, onBookCategory }) {
  const cuts = project?.cuts?.length
    ? project.cuts
    : project
      ? [
          {
            id: `${project.id}-default`,
            label: 'Master Film',
            duration: project.duration,
            aspectRatio: project.aspectRatio || '16/9',
            poster: project.image,
            videoUrl: project.videoUrl || '',
            vimeoId: project.vimeoId || '',
            instagramUrl: '',
            note: project.summary,
          },
        ]
      : [];

  const [activeCutIdx, setActiveCutIdx] = useState(initialCutIndex);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    setActiveCutIdx(initialCutIndex);
    setIsMuted(false);
    setIsPlaying(true);
  }, [project?.id, initialCutIndex]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted, activeCutIdx]);

  if (!project) return null;

  const activeCut = cuts[activeCutIdx] || cuts[0];
  const mp4Url = activeCut?.videoUrl || '';
  const vimeoEmbed = getVimeoEmbedUrl(activeCut?.vimeoId);
  const igEmbed = getInstagramEmbedUrl(activeCut?.instagramUrl);
  const isVertical = activeCut?.aspectRatio === '9/16' || activeCut?.aspectRatio === '4/5';

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <div className="wx-modal-dialog" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="wx-modal-close" onClick={onClose} aria-label="Close modal">
          <X size={18} />
        </button>

        {/* WebxyStudio-style cut/reel switcher tabs */}
        {cuts.length > 1 && (
          <div className="modal-tabs-bar" role="tablist" aria-label="Switch video cut">
            {cuts.map((cut, idx) => (
              <button
                key={cut.id}
                type="button"
                role="tab"
                aria-selected={idx === activeCutIdx}
                className={`modal-tab-pill ${idx === activeCutIdx ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveCutIdx(idx);
                  setIsPlaying(true);
                }}
              >
                <Play size={11} fill="currentColor" />
                <span>{cut.label}</span>
                <span className="modal-tab-dur">{cut.duration}</span>
              </button>
            ))}
          </div>
        )}

        <div className="wx-modal-grid">
          {/* Lightbox Video Frame (Ananda Industries sound toggle + aspect ratio aware) */}
          <div className="wx-modal-stage">
            <div className={`lightbox-video-box ${isVertical ? 'is-vertical' : 'is-wide'}`}>
              {mp4Url ? (
                <>
                  <video
                    key={mp4Url}
                    ref={videoRef}
                    src={mp4Url}
                    poster={activeCut.poster || project.image}
                    className="lightbox-video-el"
                    controls
                    autoPlay
                    muted={isMuted}
                    playsInline
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                  />
                  <div className="lightbox-floating-controls">
                    <button
                      type="button"
                      className="lightbox-ctrl-btn"
                      onClick={togglePlay}
                      aria-label={isPlaying ? 'Pause video' : 'Play video'}
                    >
                      {isPlaying ? <Pause size={15} /> : <Play size={15} fill="currentColor" />}
                    </button>
                    <button
                      type="button"
                      className="lightbox-ctrl-btn"
                      onClick={() => setIsMuted((m) => !m)}
                      aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                    >
                      {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                      <span>{isMuted ? 'Muted' : 'Sound On'}</span>
                    </button>
                  </div>
                </>
              ) : vimeoEmbed ? (
                <iframe
                  key={vimeoEmbed}
                  src={vimeoEmbed}
                  title={`${project.title} — ${activeCut.label}`}
                  className="lightbox-video-el"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              ) : igEmbed ? (
                <iframe
                  key={igEmbed}
                  src={igEmbed}
                  title={`${project.title} — ${activeCut.label}`}
                  className="lightbox-video-el"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="lightbox-poster-placeholder">
                  <img
                    src={activeCut.poster || project.image}
                    alt={`${project.title} — ${activeCut.label}`}
                  />
                  <div className="lightbox-poster-overlay">
                    <span className="tile-play-circle">
                      <Play size={18} fill="currentColor" />
                    </span>
                    <div className="lightbox-slot-note">
                      <strong>{activeCut.label} ({activeCut.aspectRatio})</strong>
                      <span>
                        Video slot ready — drop MP4 in <code>public/videos/</code> or link Vimeo /
                        Instagram in <code>siteData.js</code>
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {activeCut?.instagramUrl && (
              <a
                href={activeCut.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="external-fallback-link"
              >
                <span>Open on Instagram</span>
                <ExternalLink size={13} />
              </a>
            )}
          </div>

          {/* Project Metadata & Deliverables */}
          <div className="wx-modal-body">
            <div className="wx-modal-badges">
              <span className="pill-badge pill-badge--mint">{project.category}</span>
              <span className="pill-badge pill-badge--stone">{project.year}</span>
              <span className="pill-badge pill-badge--stone">{activeCut.duration}</span>
            </div>

            <h3 className="wx-modal-title">{project.title}</h3>
            <p className="wx-modal-client">{project.client}</p>
            <p className="wx-modal-summary">{activeCut?.note || project.summary}</p>

            <div className="wx-gear-box">
              <Film size={16} />
              <span>{project.gear}</span>
            </div>

            <div>
              <div className="eyebrow-tag" style={{ marginBottom: '0.8rem' }}>
                DELIVERABLES
              </div>
              <ul className="wx-deliverables-list">
                {project.deliverables.map((d) => (
                  <li key={d}>
                    <Check size={14} />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="wx-modal-actions">
              <SpringButton
                variant="mint"
                size="sm"
                onClick={() => {
                  onClose();
                  onBookCategory(project.category);
                }}
              >
                Book Similar Shoot
              </SpringButton>
              <SpringButton variant="dark" size="sm" href={BRAND.telHref}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
                  <Phone size={14} />
                  {BRAND.phoneRaw}
                </span>
              </SpringButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LegalModal({ type, onClose }) {
  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={isPrivacy ? 'Privacy Policy' : 'Terms of Use'}
      onClick={onClose}
    >
      <div
        className="wx-modal-dialog"
        style={{ maxWidth: '62rem', padding: '3.6rem' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="wx-modal-close" onClick={onClose} aria-label="Close dialog">
          <X size={18} />
        </button>

        <span className="eyebrow-tag">LEGAL</span>
        <h3 className="wx-modal-title" style={{ marginTop: '0.4rem', marginBottom: '1.8rem' }}>
          {isPrivacy ? 'Privacy Policy' : 'Terms of Use'}
        </h3>

        {isPrivacy ? (
          <div className="wx-legal-copy">
            <p>
              Third Gear Films (<strong>thirdgearfilms.co</strong>) respects client privacy across
              all commercial, brand, wedding, and pre-wedding productions.
            </p>
            <p>
              Contact details submitted through this site or shared via {BRAND.phoneDisplay} are
              used strictly to coordinate shoot proposals, scheduling, and creative deliverables.
              We never sell or share client briefs with third parties.
            </p>
            <p>
              For private or NDA-protected commercial shoots and wedding galleries, password-locked
              delivery links and non-showcase agreements are honored upon booking.
            </p>
          </div>
        ) : (
          <div className="wx-legal-copy">
            <p>
              All visual media, brand concepts, and showreels presented on{' '}
              <strong>thirdgearfilms.co</strong> are the intellectual property of Third Gear Films
              and respective clients.
            </p>
            <p>
              Shoot dates are confirmed upon booking advance and signed production brief. Rescheduling
              terms for outdoor, commercial, or destination shoots are outlined in each project
              agreement.
            </p>
            <p>
              Direct booking desk: <strong>{BRAND.phoneDisplay}</strong> • {BRAND.email}.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
