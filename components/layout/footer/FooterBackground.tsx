export function FooterTopWave() {
  const waveFillPath =
    "M 0.5 100 L 0.5 54 C 0.5 22, 38 8, 96 8 C 280 8, 440 24, 640 48 C 840 72, 1040 58, 1230 28 C 1340 12, 1439.5 22, 1439.5 64 L 1439.5 100 Z";
  const waveStrokePath =
    "M 0.5 100 L 0.5 54 C 0.5 22, 38 8, 96 8 C 280 8, 440 24, 640 48 C 840 72, 1040 58, 1230 28 C 1340 12, 1439.5 22, 1439.5 64 L 1439.5 100";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative w-full select-none overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="block h-10 w-full sm:h-14 md:h-16 lg:h-24"
      >
        <defs>
          <linearGradient id="footerWaveFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#092A48" />
            <stop offset="100%" stopColor="#082642" />
          </linearGradient>
          <linearGradient id="footerWaveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(220, 239, 242, 0.16)" />
            <stop offset="25%" stopColor="rgba(15, 143, 141, 0.45)" />
            <stop offset="55%" stopColor="rgba(220, 239, 242, 0.32)" />
            <stop offset="82%" stopColor="rgba(15, 143, 141, 0.48)" />
            <stop offset="100%" stopColor="rgba(220, 239, 242, 0.16)" />
          </linearGradient>
        </defs>
        <path d={waveFillPath} fill="url(#footerWaveFill)" />
        <path
          d={waveStrokePath}
          fill="none"
          stroke="url(#footerWaveStroke)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

export function FooterBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Soft teal ambient glow near the upper curved edge */}
      <div className="absolute inset-x-0 -top-12 h-64 bg-[radial-gradient(ellipse_65%_55%_at_50%_0%,rgba(15,143,141,0.22),transparent_72%)] opacity-75 md:opacity-100" />

      {/* Subtle clinical blue ambient glow near the bottom */}
      <div className="absolute inset-x-0 bottom-0 h-56 bg-[radial-gradient(ellipse_55%_50%_at_72%_100%,rgba(220,239,242,0.11),transparent_72%)] opacity-60 md:opacity-100" />

      {/* Subtle left-side navy depth gradient */}
      <div className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(15,143,141,0.08),transparent_70%)] opacity-60 md:opacity-100" />

      {/* Minimal botanical leaf silhouettes in the upper-right corner */}
      <svg
        viewBox="0 0 260 220"
        fill="none"
        className="absolute right-0 top-0 hidden h-48 w-56 text-[var(--color-clinical-blue)] opacity-[0.07] sm:block lg:h-56 lg:w-64"
      >
        <path
          d="M250 12C198 22 156 58 142 108C194 98 234 62 250 12Z"
          fill="currentColor"
        />
        <path
          d="M245 78C192 84 150 116 138 164C190 158 230 126 245 78Z"
          fill="#0F8F8D"
          fillOpacity="0.6"
        />
        <path
          d="M196 4C162 24 142 58 140 94"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M254 114C220 122 186 146 170 182"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>

      {/* Minimal flowing decorative wave near the bottom */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        fill="none"
        className="absolute bottom-0 left-0 hidden h-24 w-full opacity-35 md:block"
      >
        <path
          d="M0 92 C 320 42, 620 112, 980 68 C 1180 44, 1340 62, 1440 84 L 1440 120 L 0 120 Z"
          fill="url(#footerBottomRibbon)"
        />
        <defs>
          <linearGradient id="footerBottomRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(15, 143, 141, 0.04)" />
            <stop offset="50%" stopColor="rgba(220, 239, 242, 0.08)" />
            <stop offset="100%" stopColor="rgba(15, 143, 141, 0.04)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
