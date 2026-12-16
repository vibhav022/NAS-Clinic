"use client";

import { useState } from "react";

interface ReviewerAvatarProps {
  name: string;
  initials: string;
  avatarUrl: string | null;
}

export function ReviewerAvatar({
  name,
  initials,
  avatarUrl,
}: ReviewerAvatarProps) {
  const [failed, setFailed] = useState(false);

  if (!avatarUrl || failed) {
    return (
      <span
        aria-label={`${name} avatar`}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-border-hairline)] bg-[var(--color-clinical-blue)] font-[family-name:var(--font-manrope)] text-[13px] font-bold text-[var(--color-navy)]"
      >
        {initials}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={avatarUrl}
      alt={`${name} profile photo`}
      width={44}
      height={44}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-11 w-11 shrink-0 rounded-full border border-[var(--color-border-hairline)] object-cover"
    />
  );
}
