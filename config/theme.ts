export const THEME_CONFIG = {
  containerMaxWidth: "max-w-[1320px]",
  motion: {
    ease: [0.22, 1, 0.36, 1] as const,
    duration: 0.65,
    staggerDelay: 0.08,
  },
  breakpoints: {
    mobile: 390,
    tablet: 768,
    laptop: 1024,
    desktop: 1440,
    wide: 1920,
  },
} as const;
