export default function Logo({
  size = 44,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Isabella Cortez Advocacia"
      className={className}
    >
      <defs>
        <linearGradient id="ic-navy" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#24365E" />
          <stop offset="100%" stopColor="#101A30" />
        </linearGradient>
        <linearGradient id="ic-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#A8894F" />
          <stop offset="50%" stopColor="#E3CD9E" />
          <stop offset="100%" stopColor="#C9A86A" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#ic-navy)" />
      <rect
        x="2.5"
        y="2.5"
        width="59"
        height="59"
        rx="13"
        fill="none"
        stroke="url(#ic-gold)"
        strokeOpacity="0.55"
      />
      <text
        x="32"
        y="39"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="25"
        letterSpacing="1"
        fill="url(#ic-gold)"
      >
        IC
      </text>
      <path
        d="M17 47.5 H47"
        stroke="url(#ic-gold)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="32" cy="47.5" r="1.8" fill="#E3CD9E" />
    </svg>
  );
}
