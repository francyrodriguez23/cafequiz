'use client';

interface Props {
  size?: number;
}

export default function KawaiiEspresso({ size = 130 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Steam */}
      <path d="M40 28 Q42 18 38 8" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.35">
        <animate attributeName="d" values="M40 28 Q42 18 38 8;M40 28 Q36 18 40 8;M40 28 Q42 18 38 8" dur="2s" repeatCount="indefinite" />
      </path>
      <path d="M55 24 Q57 14 53 4" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.3">
        <animate attributeName="d" values="M55 24 Q57 14 53 4;M55 24 Q51 14 55 4;M55 24 Q57 14 53 4" dur="2.3s" repeatCount="indefinite" />
      </path>
      <path d="M70 28 Q72 18 68 8" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.3">
        <animate attributeName="d" values="M70 28 Q72 18 68 8;M70 28 Q66 18 70 8;M70 28 Q72 18 68 8" dur="2.5s" repeatCount="indefinite" />
      </path>

      {/* Saucer */}
      <ellipse cx="58" cy="130" rx="42" ry="10" fill="#E8DDD4" stroke="#D4A574" strokeWidth="2" />

      {/* Cup body */}
      <rect x="25" y="45" width="60" height="55" rx="8" fill="#FFF8E1" stroke="#C8956C" strokeWidth="3" />

      {/* Coffee liquid */}
      <rect x="28" y="55" width="54" height="38" rx="5" fill="#8D6E63" />

      {/* Crema layer */}
      <rect x="28" y="55" width="54" height="12" rx="5" fill="#C8956C" />

      {/* Handle */}
      <path d="M85 60 Q100 60 100 78 Q100 95 85 95" stroke="#C8956C" strokeWidth="3" fill="none" />

      {/* Face - Eyes */}
      <circle cx="44" cy="78" r="3" fill="#3D2C1E" />
      <circle cx="66" cy="78" r="3" fill="#3D2C1E" />
      {/* Eye highlights */}
      <circle cx="45.5" cy="76.5" r="1.2" fill="white" />
      <circle cx="67.5" cy="76.5" r="1.2" fill="white" />

      {/* Mouth - open smile */}
      <path d="M48 87 Q55 94 62 87" stroke="#3D2C1E" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Blush */}
      <ellipse cx="37" cy="85" rx="5" ry="3" fill="#FFB5B5" opacity="0.45" />
      <ellipse cx="73" cy="85" rx="5" ry="3" fill="#FFB5B5" opacity="0.45" />

      {/* Sparkles */}
      <text x="10" y="50" fontSize="10" opacity="0.5">✦</text>
      <text x="95" y="42" fontSize="8" opacity="0.4">✦</text>
    </svg>
  );
}
