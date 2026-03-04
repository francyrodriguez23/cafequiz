'use client';

interface Props {
  size?: number;
}

export default function KawaiiLatte({ size = 130 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 155"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Steam */}
      <path d="M42 20 Q44 10 40 0" stroke="#FFAB91" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.3">
        <animate attributeName="d" values="M42 20 Q44 10 40 0;M42 20 Q38 10 42 0;M42 20 Q44 10 40 0" dur="2.3s" repeatCount="indefinite" />
      </path>
      <path d="M60 18 Q62 8 58 -2" stroke="#FFAB91" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.35">
        <animate attributeName="d" values="M60 18 Q62 8 58 -2;M60 18 Q56 8 60 -2;M60 18 Q62 8 58 -2" dur="2s" repeatCount="indefinite" />
      </path>

      {/* Tall glass */}
      <rect x="30" y="28" width="50" height="90" rx="8" fill="#FFF3E0" stroke="#FFAB91" strokeWidth="3" />

      {/* Milk layer (bottom) */}
      <rect x="33" y="70" width="44" height="42" rx="5" fill="#FFEEDD" />

      {/* Coffee layer (middle) */}
      <rect x="33" y="45" width="44" height="28" rx="0" fill="#C8956C" />

      {/* Foam layer (top) */}
      <rect x="33" y="35" width="44" height="14" rx="5" fill="#FFF8F0" />

      {/* Heart decoration on foam */}
      <text x="49" y="47" fontSize="10" fill="#E8917A" opacity="0.7">♥</text>

      {/* Face - Eyes (gentle) */}
      <circle cx="44" cy="78" r="3" fill="#3D2C1E" />
      <circle cx="66" cy="78" r="3" fill="#3D2C1E" />
      <circle cx="45.5" cy="76.5" r="1" fill="white" />
      <circle cx="67.5" cy="76.5" r="1" fill="white" />

      {/* Mouth - gentle smile */}
      <path d="M49 87 Q55 92 61 87" stroke="#3D2C1E" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Blush */}
      <ellipse cx="38" cy="84" rx="4" ry="2.5" fill="#FFB5B5" opacity="0.45" />
      <ellipse cx="72" cy="84" rx="4" ry="2.5" fill="#FFB5B5" opacity="0.45" />

      {/* Sparkles */}
      <text x="15" y="40" fontSize="9" opacity="0.45">✦</text>
      <text x="85" y="55" fontSize="10" opacity="0.4">♥</text>
    </svg>
  );
}
