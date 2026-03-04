'use client';

interface Props {
  size?: number;
}

export default function KawaiiCappuccino({ size = 130 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Steam */}
      <path d="M35 30 Q37 20 33 10" stroke="#A1887F" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.35">
        <animate attributeName="d" values="M35 30 Q37 20 33 10;M35 30 Q31 20 35 10;M35 30 Q37 20 33 10" dur="2s" repeatCount="indefinite" />
      </path>
      <path d="M55 27 Q57 17 53 7" stroke="#A1887F" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.3">
        <animate attributeName="d" values="M55 27 Q57 17 53 7;M55 27 Q51 17 55 7;M55 27 Q57 17 53 7" dur="2.4s" repeatCount="indefinite" />
      </path>
      <path d="M75 30 Q77 20 73 10" stroke="#A1887F" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.3">
        <animate attributeName="d" values="M75 30 Q77 20 73 10;M75 30 Q71 20 75 10;M75 30 Q77 20 73 10" dur="2.2s" repeatCount="indefinite" />
      </path>

      {/* Wide cup body */}
      <path d="M18 50 L22 110 Q22 120 32 120 L78 120 Q88 120 88 110 L92 50 Z" fill="#FFF8E1" stroke="#A1887F" strokeWidth="3" />

      {/* Coffee liquid */}
      <path d="M24 60 L27 108 Q27 115 35 115 L75 115 Q83 115 83 108 L86 60 Z" fill="#8D6E63" />

      {/* Foam top (fluffy) */}
      <ellipse cx="55" cy="52" rx="38" ry="12" fill="#FFF8E1" stroke="#A1887F" strokeWidth="2" />
      {/* Latte art dots */}
      <circle cx="48" cy="50" r="3" fill="#C8956C" opacity="0.5" />
      <circle cx="55" cy="48" r="2" fill="#C8956C" opacity="0.4" />
      <circle cx="62" cy="50" r="3" fill="#C8956C" opacity="0.5" />

      {/* Handle */}
      <path d="M92 58 Q110 58 110 78 Q110 98 92 98" stroke="#A1887F" strokeWidth="3" fill="none" />

      {/* Face - Eyes (happy) */}
      <circle cx="42" cy="80" r="3" fill="#3D2C1E" />
      <circle cx="68" cy="80" r="3" fill="#3D2C1E" />
      <circle cx="43.5" cy="78.5" r="1.2" fill="white" />
      <circle cx="69.5" cy="78.5" r="1.2" fill="white" />

      {/* Mouth - wide happy smile */}
      <path d="M44 90 Q55 100 66 90" stroke="#3D2C1E" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Blush */}
      <ellipse cx="34" cy="88" rx="5" ry="3" fill="#FFB5B5" opacity="0.5" />
      <ellipse cx="76" cy="88" rx="5" ry="3" fill="#FFB5B5" opacity="0.5" />

      {/* Sparkles */}
      <text x="5" y="42" fontSize="10" opacity="0.5">✦</text>
      <text x="100" y="70" fontSize="8" opacity="0.4">♥</text>
    </svg>
  );
}
