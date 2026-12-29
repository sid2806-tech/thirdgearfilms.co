import { ArrowUpRight } from 'lucide-react';

export function SpringButton({
  children,
  variant = 'mint',
  size = 'md',
  href,
  target,
  rel,
  type = 'button',
  onClick,
  className = '',
  ariaLabel,
}) {
  const variantMap = {
    mint: 'btn--mint',
    purple: 'btn--mint',
    orange: 'btn--orange',
    amber: 'btn--orange',
    dark: 'btn--dark',
    empty: 'btn--outline',
    outline: 'btn--outline',
  };
  const variantClass = variantMap[variant] || 'btn--mint';
  const sizeClass = size === 'sm' ? 'btn--sm' : '';
  const combined = `btn ${variantClass} ${sizeClass} ${className}`.trim();

  const content = (
    <>
      <span className="btn__dot-arrow" aria-hidden="true">
        <ArrowUpRight size={15} strokeWidth={2.4} />
      </span>
      <span className="btn__label">{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={combined}
        aria-label={ariaLabel}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combined} aria-label={ariaLabel}>
      {content}
    </button>
  );
}
