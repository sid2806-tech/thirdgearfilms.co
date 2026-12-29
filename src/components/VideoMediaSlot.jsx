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
