export function BrandMark({ size = 44, className = '' }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.62)}
      viewBox="0 0 80 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 25C4 12.5 19.5 4 40 4C60.5 4 76 12.5 76 25C76 37.5 60.5 46 40 46C19.5 46 4 37.5 4 25Z"
        stroke="currentColor"
        strokeWidth="3.2"
      />
      <rect x="27" y="10" width="26" height="3.6" rx="1.8" fill="currentColor" />
      <rect x="21" y="16.6" width="38" height="3.6" rx="1.8" fill="currentColor" />
      <rect x="18" y="23.2" width="44" height="3.6" rx="1.8" fill="currentColor" />
      <rect x="21" y="29.8" width="38" height="3.6" rx="1.8" fill="currentColor" />
      <rect x="27" y="36.4" width="26" height="3.6" rx="1.8" fill="currentColor" />
    </svg>
  );
}
