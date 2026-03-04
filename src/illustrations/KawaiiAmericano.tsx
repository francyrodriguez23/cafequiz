'use client';

interface Props {
  size?: number;
}

export default function KawaiiAmericano({ size = 130 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Steam */}
      <path d="M38 25 Q40 15 36 5" stroke="#8D6E63" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.3">
        <animate attributeName="d" values="M38 25 Q40 15 36 5;M38 25 Q34 15 38 5;M38 25 Q40 15 36 5" dur="2.2s" repeatCount="indefinite" />
      </path>
      <path d="M55 22 Q57 12 53 2" stroke="#8D6E63" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.35">
        <animate attributeName="d" values="M55 22 Q57 12 53 2;M55 22 Q51 12 55 2;M55 22 Q57 12 53 2" dur="2s" repeatCount="indefinite" />
      </path>

      {/* Mug body */}
      <rect x="22" y="35" width="62" height="70" rx="10" fill="#EFEBE9" stroke="#8D6E63" strokeWidth="3" />

      {/* Coffee liquid */}
      <rect x="26" y="48" width="54" height="50" rx="7" fill="#5D4037" />

      {/* Crema */}
      <rect x="26" y="48" width="54" height="10" rx="5" fill="#8D6E63" />

      {/* Handle */}
      <path d="M84 50 Q102 50 102 72 Q102 92 84 92" stroke="#8D6E63" strokeWidth="3" fill="none" />

      {/* Mug rim */}
      <rect x="20" y="33" width="66" height="8" rx="4" fill="#EFEBE9" stroke="#8D6E63" strokeWidth="2" />

      {/* Face - Eyes (determined) */}
      <circle cx="42" cy="72" r="3.5" fill="#3D2C1E" />
      <circle cx="64" cy="72" r="3.5" fill="#3D2C1E" />
      <circle cx="43.5" cy="70.5" r="1.2" fill="white" />
      <circle cx="65.5" cy="70.5" r="1.2" fill="white" />

      {/* Eyebrows - determined */}
      <line x1="38" y1="64" x2="46" y2="65" stroke="#3D2C1E" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="60" y1="65" x2="68" y2="64" stroke="#3D2C1E" strokeWidth="1.5" strokeLinecap="round" />

      {/* Mouth - determined smile */}
      <path d="M46 83 Q53 89 60 83" stroke="#3D2C1E" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Blush */}
      <ellipse cx="35" cy="80" rx="5" ry="3" fill="#FFB5B5" opacity="0.4" />
      <ellipse cx="71" cy="80" rx="5" ry="3" fill="#FFB5B5" opacity="0.4" />

      {/* Sparkle */}
      <text x="8" y="45" fontSize="9" opacity="0.45">✦</text>
    </svg>
  );
}
