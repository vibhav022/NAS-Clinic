import type { SVGProps } from "react";

/**
 * Accurate Gmail logo — classic red-outlined envelope with the coloured M stripe.
 * Based on Google's official brand asset geometry.
 */
export function GmailIcon({
  className,
  "aria-hidden": ariaHidden,
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={ariaHidden}
      className={className}
      fill="none"
    >
      {/* White envelope body */}
      <path
        d="M6 10h36a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3z"
        fill="white"
      />

      {/* Blue left sidebar strip */}
      <path d="M3 13a3 3 0 0 1 3-3h2v28H6a3 3 0 0 1-3-3V13z" fill="#4285F4" />

      {/* Green right sidebar strip */}
      <path d="M45 13a3 3 0 0 0-3-3h-2v28h2a3 3 0 0 0 3-3V13z" fill="#34A853" />

      {/* Yellow bottom-left triangle */}
      <path d="M8 38V25.5L24 36l-16 2z" fill="#FBBC04" />

      {/* Green bottom-right triangle */}
      <path d="M40 38V25.5L24 36l16 2z" fill="#34A853" />

      {/* Red top-left envelope flap */}
      <path d="M3 13l21 15L3 13z" fill="#EA4335" />

      {/* Red right flap going to centre */}
      <path d="M45 13L24 28 45 13z" fill="#C5221F" />

      {/* Red M stripe — the actual visible coloured Gmail diagonal */}
      <path
        d="M3 13l21 15L45 13H42L24 25 6 13H3z"
        fill="#EA4335"
      />
    </svg>
  );
}
