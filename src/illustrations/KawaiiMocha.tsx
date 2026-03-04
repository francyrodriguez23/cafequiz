'use client';

interface Props {
  size?: number;
}

export default function KawaiiMocha({ size = 130 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 155"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Steam */}
      <path d="M40 15 Q42 5 38 -5" stroke="#E91E63" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.25">
        <animate attributeName="d" values="M40 15 Q42 5 38 -5;M40 15 Q36 5 40 -5;M40 15 Q42 5 38 -5" dur="2.2s" repeatCount="indefinite" />
      </path>
      <path d="M58 12 Q60 2 56 -8" stroke="#E91E63" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.3">
        <animate attributeName="d" values="M58 12 Q60 2 56 -8;M58 12 Q54 2 58 -8;M58 12 Q60 2 56 -8" dur="2s" repeatCount="indefinite" />
      </path>

      {/* Cup body */}
      <rect x="24" y="35" width="60" height="70" rx="10" fill="#FCE4EC" stroke="#E91E63" strokeWidth="3" />

      {/* Chocolate liquid */}
      <rect x="28" y="50" width="52" height="48" rx="7" fill="#5D4037" />

      {/* Whipped cream */}
      <ellipse cx="54" cy="38" rx="28" ry="14" fill="#FFFDE7" stroke="#E8DDD4" strokeWidth="1" />
      <ellipse cx="46" cy="35" rx="10" ry="8" fill="white" />
      <ellipse cx="62" cy="35" rx="10" ry="8" fill="white" />
      <ellipse cx="54" cy="32" rx="8" ry="7" fill="white" />

      {/* Chocolate drizzle */}
      <path d="M40 28 Q44 42 48 28" stroke="#5D4037" strokeWidth="2" fill="none" opacity="0.6" />
      <path d="M54 30 Q58 42 62 30" stroke="#5D4037" strokeWidth="2" fill="none" opacity="0.5" />

      {/* Chocolate chips */}
      <circle cx="44" cy="30" r="2" fill="#5D4037" opacity="0.7" />
      <circle cx="58" cy="28" r="1.5" fill="#5D4037" opacity="0.6" />
      <circle cx="52" cy="34" r="1.5" fill="#5D4037" opacity="0.5" />

      {/* Handle */}
      <path d="M84 48 Q100 48 100 68 Q100 88 84 88" stroke="#E91E63" strokeWidth="3" fill="none" />

      {/* Face - Eyes */}
      <circle cx="42" cy="72" r="3" fill="#3D2C1E" />
      <circle cx="66" cy="72" r="3" fill="#3D2C1E" />
      <circle cx="43.5" cy="70.5" r="1.2" fill="white" />
      <circle cx="67.5" cy="70.5" r="1.2" fill="white" />

      {/* Mouth - happy content smile */}
      <path d="M47 82 Q54 88 61 82" stroke="#3D2C1E" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Blush */}
      <ellipse cx="35" cy="79" rx="5" ry="3" fill="#FFB5B5" opacity="0.5" />
      <ellipse cx="73" cy="79" rx="5" ry="3" fill="#FFB5B5" opacity="0.5" />

      {/* Heart sparkle */}
      <text x="8" y="50" fontSize="11" opacity="0.5">♥</text>
      <text x="95" y="35" fontSize="8" opacity="0.4">✦</text>
    </svg>
  );
}
