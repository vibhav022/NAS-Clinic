import type { SVGProps } from "react";

/**
 * Official Instagram glyph — gradient camera logo.
 * Uses a defs/linearGradient when filled with the brand gradient,
 * or falls back to `currentColor` when className sets a solid colour.
 */
export function InstagramIcon({
  className,
  "aria-hidden": ariaHidden,
  gradient = false,
}: SVGProps<SVGSVGElement> & { gradient?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={ariaHidden}
      className={className}
    >
      {gradient && (
        <defs>
          <radialGradient
            id="ig-gradient"
            cx="30%"
            cy="107%"
            r="150%"
            fx="30%"
            fy="107%"
          >
            <stop offset="0%" stopColor="#ffd600" />
            <stop offset="25%" stopColor="#ff7a00" />
            <stop offset="50%" stopColor="#ff0069" />
            <stop offset="75%" stopColor="#d300c5" />
            <stop offset="100%" stopColor="#7638fa" />
          </radialGradient>
        </defs>
      )}

      {/* Outer rounded square */}
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="5.5"
        ry="5.5"
        fill={gradient ? "url(#ig-gradient)" : "currentColor"}
      />

      {/* Inner camera lens ring */}
      <circle
        cx="12"
        cy="12"
        r="4.2"
        stroke="white"
        strokeWidth="1.75"
        fill="none"
      />

      {/* Top-right dot */}
      <circle cx="17.3" cy="6.7" r="1.1" fill="white" />

      {/* Square frame border overlay (white inset) */}
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="4"
        ry="4"
        stroke="white"
        strokeWidth="1.4"
        fill="none"
        strokeOpacity="0.55"
      />
    </svg>
  );
}
