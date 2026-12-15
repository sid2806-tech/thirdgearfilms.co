import { Check, Film, Phone, X } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { SpringButton } from './SpringButton';

export function ProjectModal({ project, onClose, onBookCategory }) {
  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={18} />
        </button>

        <div className="modal-project-grid">
          <div className="modal-project-img">
            <img src={project.image} alt={project.title} />
          </div>

          <div className="modal-project-body">
            <span className="story-card__chip">{project.category}</span>
            <h3 className="s-46">{project.title}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.45rem' }}>
              {project.client} • {project.year} • {project.duration}
            </p>
            <p style={{ color: 'var(--text-light)', fontSize: '1.55rem' }}>{project.summary}</p>

            <div
              style={{
                padding: '1.2rem 1.4rem',
                borderRadius: '10px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                fontSize: '1.35rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
              }}
            >
              <Film size={18} style={{ color: 'var(--purple-light)', flexShrink: 0 }} />
              <span>{project.gear}</span>
            </div>

            <div>
              <div style={{ fontSize: '1.3rem', color: 'var(--text-muted)', marginBottom: '0.8rem' }}>
                Deliverables
              </div>
              <ul className="service-card__list" style={{ marginBottom: 0 }}>
                {project.deliverables.map((d) => (
                  <li key={d}>
                    <Check size={15} style={{ color: 'var(--amber)' }} />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.2rem', marginTop: 'auto' }}>
              <SpringButton
                variant="amber"
                onClick={() => {
                  onClose();
                  onBookCategory(project.category);
                }}
              >
                Book Similar Shoot
              </SpringButton>
              <SpringButton variant="outline" href={BRAND.telHref}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.7rem' }}>
                  <Phone size={15} />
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
      <div className="modal-dialog" style={{ maxWidth: '64rem', padding: '3.6rem' }} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close dialog">
          <X size={18} />
        </button>

        <h3 className="s-46" style={{ marginBottom: '1.8rem' }}>
          {isPrivacy ? 'Privacy Policy' : 'Terms of Use'}
        </h3>

        {isPrivacy ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem', color: 'var(--text-light)' }}>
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
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem', color: 'var(--text-light)' }}>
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
