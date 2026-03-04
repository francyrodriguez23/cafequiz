'use client';

interface Props {
  size?: number;
}

export default function KawaiiColdBrew({ size = 130 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 155"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Condensation drops */}
      <circle cx="78" cy="55" r="2" fill="#B3E5FC" opacity="0.6" />
      <circle cx="82" cy="72" r="1.5" fill="#B3E5FC" opacity="0.5" />
      <circle cx="80" cy="90" r="2" fill="#B3E5FC" opacity="0.5" />

      {/* Tall transparent glass */}
      <rect x="28" y="25" width="54" height="95" rx="8" fill="#E1F5FE" stroke="#4FC3F7" strokeWidth="3" />

      {/* Coffee liquid */}
      <rect x="32" y="42" width="46" height="72" rx="5" fill="#795548" opacity="0.75" />

      {/* Ice cubes */}
      <rect x="36" y="45" width="16" height="14" rx="3" fill="white" opacity="0.65" stroke="#B3E5FC" strokeWidth="1" />
      <rect x="56" y="48" width="16" height="14" rx="3" fill="white" opacity="0.6" stroke="#B3E5FC" strokeWidth="1" />
      <rect x="44" y="65" width="16" height="14" rx="3" fill="white" opacity="0.55" stroke="#B3E5FC" strokeWidth="1" />

      {/* Straw (pink) */}
      <rect x="56" y="8" width="5" height="80" rx="2.5" fill="#F8BBD0" />
      <rect x="52" y="8" width="13" height="6" rx="3" fill="#F8BBD0" />

      {/* Face - Eyes */}
      <circle cx="44" cy="92" r="3" fill="#3D2C1E" />
      <circle cx="64" cy="92" r="3" fill="#3D2C1E" />
      <circle cx="45.5" cy="90.5" r="1.2" fill="white" />
      <circle cx="65.5" cy="90.5" r="1.2" fill="white" />

      {/* Mouth - cool smile */}
      <path d="M48 101 Q54 106 60 101" stroke="#3D2C1E" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Blush */}
      <ellipse cx="37" cy="99" rx="5" ry="3" fill="#FFB5B5" opacity="0.4" />
      <ellipse cx="71" cy="99" rx="5" ry="3" fill="#FFB5B5" opacity="0.4" />

      {/* Sparkles */}
      <text x="10" y="35" fontSize="9" opacity="0.5">✦</text>
      <text x="88" y="42" fontSize="10" opacity="0.4">✦</text>
    </svg>
  );
}
