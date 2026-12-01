import { useId } from "react";

interface WhatsAppIconProps {
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
  size?: number;
  gradient?: boolean;
}

export function WhatsAppIcon({
  className = "h-4 w-4",
  "aria-hidden": ariaHidden,
  size,
  gradient = false,
}: WhatsAppIconProps) {
  const gradientId = useId();

  return (
    <svg
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={ariaHidden}
      width={size}
      height={size}
      className={className}
      fill="none"
    >
      {gradient && (
        <defs>
          <linearGradient id={gradientId} x1="24" y1="2" x2="24" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#61FD7D" />
            <stop offset="100%" stopColor="#2BB826" />
          </linearGradient>
        </defs>
      )}

      {/* Green circle background */}
      <circle
        cx="24"
        cy="24"
        r="22"
        fill={gradient ? `url(#${gradientId})` : "currentColor"}
      />

      {/* Official WhatsApp phone/chat path in white */}
      <path
        d="M34.9 13.1C32.4 10.5 29 9 25.3 9c-7.6 0-13.8 6.2-13.8 13.8 0 2.4.6 4.8 1.8 6.9L11 38l8.5-2.2c2 1.1 4.3 1.7 6.6 1.7h.1c7.6 0 13.8-6.2 13.8-13.8-.1-3.7-1.6-7.1-4.1-9.6zM25.3 35c-2.1 0-4.1-.6-5.9-1.6l-.4-.2-4.3 1.1 1.1-4.2-.3-.4c-1.1-1.8-1.7-3.9-1.7-6 0-6.3 5.1-11.4 11.4-11.4 3 0 5.9 1.2 8 3.3 2.1 2.1 3.3 5 3.3 8-.1 6.3-5.2 11.4-11.2 11.4zm6.2-8.6c-.3-.2-2-.9-2.3-1.1-.3-.2-.6-.2-.8.2-.2.3-.9 1.1-1.1 1.4-.2.2-.4.3-.8.1-.3-.2-1.4-.5-2.7-1.6-1-.9-1.7-2-1.9-2.3-.2-.4 0-.6.2-.7.2-.2.3-.4.5-.6.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6-.1-.2-.8-1.9-1.1-2.6-.3-.7-.6-.6-.8-.6h-.7c-.3 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.3 1.4 3.6c.2.2 2.4 3.6 5.8 5.1.8.4 1.5.6 2 .7.8.3 1.6.2 2.2.1.7-.1 2.1-.9 2.4-1.7.3-.8.3-1.5.2-1.6-.2 0-.4-.1-.7-.3z"
        fill="white"
      />
    </svg>
  );
}
