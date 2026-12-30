import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Play } from 'lucide-react';

/**
 * Normalizes an Instagram Reel URL into its clean embed URL.
 * Returns empty string if no valid Instagram reel/post URL is provided.
 */
export function getInstagramEmbedUrl(instagramUrl) {
  if (!instagramUrl) return '';
  const match = instagramUrl.match(/instagram\.com\/(?:reel|p|tv)\/([A-Za-z0-9_-]+)/i);
  if (!match) return '';
  return `https://www.instagram.com/reel/${match[1]}/embed/`;
}

/**
 * Normalizes a Vimeo ID or URL into a clean Vimeo player URL.
 */
export function getVimeoEmbedUrl(vimeoId) {
  if (!vimeoId) return '';
  const cleaned = String(vimeoId).replace(/[^0-9]/g, '');
  if (!cleaned) return '';
  return `https://player.vimeo.com/video/${cleaned}?autoplay=1&title=0&byline=0&portrait=0`;
}

/**
 * Renders either a looping muted HTML5 <video> preview (Ananda Industries pattern),
 * an Instagram Reel <iframe> embed (when allowInstagramEmbed=true), or the crisp poster <img> fallback
 * so the site looks finished immediately before raw videos are uploaded.
 */
export function VideoPreviewMedia({
  videoUrl,
  instagramUrl,
  poster,
  alt,
  className = '',
  allowInstagramEmbed = false,
  onVideoError,
}) {
  const igEmbed = allowInstagramEmbed ? getInstagramEmbedUrl(instagramUrl) : '';

  if (videoUrl) {
    return (
      <video
        className={className}
        src={videoUrl}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        onError={onVideoError}
      />
    );
  }

  if (igEmbed) {
    return (
      <iframe
        className={className}
        src={igEmbed}
        title={alt || 'Instagram Reel Video'}
        loading="lazy"
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return <img className={className} src={poster} alt={alt} loading="lazy" draggable={false} />;
}

/**
 * Shared varied-aspect-ratio video masonry grid (Ananda Industries /projects layout
 * + WebxyStudio cut-count badge). Used on both HomePage and FilmsPage.
 */
export function VideoMasonryGrid({ projects, onOpenProject }) {
  return (
    <div className="video-masonry-grid">
      {projects.map((project) => {
        const primaryCut = project.cuts?.[0];
        const activeVideoUrl = primaryCut?.videoUrl || project.videoUrl;
        const cutCount = project.cuts?.length || 1;

        return (
          <article
            key={project.id}
            className={`video-tile video-tile--${project.tileShape || 'portrait'}`}
            role="button"
            tabIndex={0}
            onClick={() => onOpenProject(project, 0)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenProject(project, 0);
              }
            }}
          >
            <VideoPreviewMedia
              className="video-tile__media"
              videoUrl={activeVideoUrl}
              poster={project.image}
              alt={`${project.title} — ${project.category}`}
            />

            <div className="video-tile__scrim" />

            <div className="video-tile__top">
              <span className="tile-category-pill">{project.category}</span>
              <span className="tile-play-circle" aria-label={`Play ${project.title}`}>
                <Play size={15} fill="currentColor" />
              </span>
            </div>

            <div className="video-tile__bottom">
              <div className="tile-cuts-badge">
                <Play size={11} fill="currentColor" />
                <span>
                  {activeVideoUrl
                    ? `Play ${cutCount} ${cutCount > 1 ? 'Cuts' : 'Cut'}`
                    : `${cutCount} ${cutCount > 1 ? 'Cuts' : 'Cut'} · Video Ready`}
                </span>
              </div>
              <h3 className="tile-title">{project.title}</h3>
              <p className="tile-sub">{project.subtitle}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function pickRandomNextIndex(length, excludeIndex) {
  if (length <= 1) return 0;
  let next = Math.floor(Math.random() * length);
  if (next === excludeIndex) {
    next = (excludeIndex + 1 + Math.floor(Math.random() * (length - 1))) % length;
  }
  return next;
}

/**
 * Dual-buffer crossfading ambient video reel that plays studio clips one after
 * another in random order at low opacity behind the Hero typography.
 */
export function HeroAmbientVideoReel({ items, clipDurationMs = 8500 }) {
  const clips = useMemo(() => {
    const seen = new Set();
    const list = [];
    for (const item of items || []) {
      const src = item?.videoUrl || item?.cuts?.[0]?.videoUrl;
      if (src && !seen.has(src)) {
        seen.add(src);
        list.push({ src, poster: item.image || item?.cuts?.[0]?.poster || '' });
      }
    }
    return list;
  }, [items]);

  const [activeSlot, setActiveSlot] = useState(0);
  const [slotClips, setSlotClips] = useState(() => {
    if (!clips.length) return [0, 0];
    const first = Math.floor(Math.random() * clips.length);
    const second = pickRandomNextIndex(clips.length, first);
    return [first, second];
  });

  const videoRef0 = useRef(null);
  const videoRef1 = useRef(null);
  const activeSlotRef = useRef(0);
  const slotClipsRef = useRef(slotClips);
  slotClipsRef.current = slotClips;

  const swapTimeoutRef = useRef(null);
  const advanceTimerRef = useRef(null);

  const advance = useCallback(() => {
    if (clips.length < 2) return;

    const outgoingSlot = activeSlotRef.current;
    const incomingSlot = outgoingSlot === 0 ? 1 : 0;
    const incomingEl = incomingSlot === 0 ? videoRef0.current : videoRef1.current;

    if (incomingEl) {
      incomingEl.currentTime = 0;
      incomingEl.play().catch(() => {});
    }

    activeSlotRef.current = incomingSlot;
    setActiveSlot(incomingSlot);

    clearTimeout(swapTimeoutRef.current);
    swapTimeoutRef.current = setTimeout(() => {
      const incomingClipIndex = slotClipsRef.current[incomingSlot];
      const nextClipIndex = pickRandomNextIndex(clips.length, incomingClipIndex);
      setSlotClips((prev) => {
        const updated = [...prev];
        updated[outgoingSlot] = nextClipIndex;
        return updated;
      });
    }, 1500);
  }, [clips.length]);

  useEffect(() => {
    if (clips.length < 2) return;
    advanceTimerRef.current = setInterval(advance, clipDurationMs);
    return () => {
      clearInterval(advanceTimerRef.current);
      clearTimeout(swapTimeoutRef.current);
    };
  }, [advance, clips.length, clipDurationMs]);

  useEffect(() => {
    const activeEl = activeSlot === 0 ? videoRef0.current : videoRef1.current;
    if (activeEl) {
      activeEl.play().catch(() => {});
    }
  }, [activeSlot]);

  if (!clips.length) return null;

  const clip0 = clips[slotClips[0]] || clips[0];
  const clip1 = clips[slotClips[1]] || clips[0];

  return (
    <div className="wx-hero-ambient-bg" aria-hidden="true">
      <video
        ref={videoRef0}
        className={`wx-hero-ambient-video ${activeSlot === 0 ? 'is-active' : ''}`}
        src={clip0.src}
        poster={clip0.poster}
        autoPlay
        muted
        playsInline
        loop={clips.length === 1}
        preload="auto"
        onEnded={() => {
          if (activeSlotRef.current === 0 && clips.length > 1) {
            clearInterval(advanceTimerRef.current);
            advance();
            advanceTimerRef.current = setInterval(advance, clipDurationMs);
          }
        }}
      />
      {clips.length > 1 && (
        <video
          ref={videoRef1}
          className={`wx-hero-ambient-video ${activeSlot === 1 ? 'is-active' : ''}`}
          src={clip1.src}
          poster={clip1.poster}
          muted
          playsInline
          preload="auto"
          onEnded={() => {
            if (activeSlotRef.current === 1) {
              clearInterval(advanceTimerRef.current);
              advance();
              advanceTimerRef.current = setInterval(advance, clipDurationMs);
            }
          }}
        />
      )}
      <div className="wx-hero-ambient-veil" />
    </div>
  );
}
