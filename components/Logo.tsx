export function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg
      className="logo"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="18" fill="currentColor" />
      <path d="M14 30 21 12l8 14h6l8-14 7 18v18H14V30Z" fill="#fffaf4" />
      <circle cx="27" cy="38" r="2.2" fill="#231814" />
      <circle cx="39" cy="38" r="2.2" fill="#231814" />
      <path d="M32 42.5 29.5 46h5L32 42.5Z" fill="#e15a32" />
      <path d="M46 50c6 2 10-2 12-6" fill="none" stroke="#f0c15a" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
