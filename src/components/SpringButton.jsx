export function SpringButton({
  children,
  variant = 'purple',
  size = 'md',
  href,
  target,
  rel,
  type = 'button',
  onClick,
  className = '',
  ariaLabel,
}) {
  const variantClass =
    variant === 'orange' || variant === 'amber'
      ? 'btn--orange'
      : variant === 'empty' || variant === 'outline'
        ? 'btn--empty'
        : 'btn--purple';
  const sizeClass = size === 'sm' ? 'btn--sm' : '';
  const combined = `btn ${variantClass} ${sizeClass} ${className}`.trim();

  const content = (
    <>
      <span>{children}</span>
      <span className="btn__arrow" aria-hidden="true">
        <svg width="24" height="14" viewBox="0 0 24 14" fill="none">
          <path
            d="M1 7H22M22 7L16.5 1.5M22 7L16.5 12.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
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
