'use client';

interface Props {
  size?: number;
}

export default function KawaiiChai({ size = 130 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Steam */}
      <path d="M38 25 Q40 15 36 5" stroke="#FF7043" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.3">
        <animate attributeName="d" values="M38 25 Q40 15 36 5;M38 25 Q34 15 38 5;M38 25 Q40 15 36 5" dur="2s" repeatCount="indefinite" />
      </path>
      <path d="M55 22 Q57 12 53 2" stroke="#FF7043" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.35">
        <animate attributeName="d" values="M55 22 Q57 12 53 2;M55 22 Q51 12 55 2;M55 22 Q57 12 53 2" dur="2.3s" repeatCount="indefinite" />
      </path>

      {/* Mug body */}
      <rect x="22" y="35" width="60" height="68" rx="10" fill="#FBE9E7" stroke="#FF7043" strokeWidth="3" />

      {/* Chai liquid */}
      <rect x="26" y="48" width="52" height="48" rx="7" fill="#D4845A" />

      {/* Spice dots */}
      <circle cx="38" cy="55" r="2" fill="#8D6E63" opacity="0.5" />
      <circle cx="52" cy="58" r="1.5" fill="#5D4037" opacity="0.4" />
      <circle cx="65" cy="54" r="2" fill="#8D6E63" opacity="0.45" />
      <circle cx="45" cy="62" r="1.5" fill="#5D4037" opacity="0.35" />

      {/* Foam top */}
      <rect x="26" y="46" width="52" height="8" rx="4" fill="#FFEEDD" />

      {/* Handle */}
      <path d="M82 48 Q98 48 98 68 Q98 88 82 88" stroke="#FF7043" strokeWidth="3" fill="none" />

      {/* Star anise decoration */}
      <text x="14" y="50" fontSize="12" opacity="0.5">⭐</text>

      {/* Face - Eyes */}
      <circle cx="40" cy="72" r="3" fill="#3D2C1E" />
      <circle cx="64" cy="72" r="3" fill="#3D2C1E" />
      <circle cx="41.5" cy="70.5" r="1.2" fill="white" />
      <circle cx="65.5" cy="70.5" r="1.2" fill="white" />

      {/* Mouth with tongue - arc + tongue */}
      <path d="M46 82 Q52 88 58 82" stroke="#3D2C1E" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Tongue */}
      <ellipse cx="52" cy="88" rx="4" ry="3" fill="#FF8A80" opacity="0.7" />

      {/* Blush */}
      <ellipse cx="33" cy="79" rx="5" ry="3" fill="#FFB5B5" opacity="0.45" />
      <ellipse cx="71" cy="79" rx="5" ry="3" fill="#FFB5B5" opacity="0.45" />

      {/* Sparkle */}
      <text x="90" y="42" fontSize="9" opacity="0.45">✦</text>
    </svg>
  );
}
