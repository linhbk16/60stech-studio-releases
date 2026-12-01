import { site } from "../lib/site";

export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg className="brand-mark" viewBox="0 0 256 256" width={size} height={size} aria-hidden="true">
      <defs>
        <linearGradient id="dayo-tile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5b78f0" />
          <stop offset="1" stopColor="#3341b8" />
        </linearGradient>
      </defs>
      <rect width="256" height="256" rx="58" fill="url(#dayo-tile)" />
      <path d="M 78 64 H 120 A 64 64 0 0 1 120 192 H 78 Z" fill="none" stroke="#fff" strokeWidth="30" strokeLinejoin="round" />
      <path d="M 112 104 L 112 152 L 150 128 Z" fill="#fff" stroke="#fff" strokeWidth="10" strokeLinejoin="round" />
    </svg>
  );
}

export function Brand() {
  return (
    <a className="brand" href="/" aria-label={`${site.name}, trang chủ`}>
      <LogoMark />
      <span>{site.name}</span>
    </a>
  );
}
