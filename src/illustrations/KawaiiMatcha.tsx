'use client';

interface Props {
  size?: number;
}

export default function KawaiiMatcha({ size = 130 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Steam */}
      <path d="M42 30 Q44 20 40 10" stroke="#66BB6A" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.3">
        <animate attributeName="d" values="M42 30 Q44 20 40 10;M42 30 Q38 20 42 10;M42 30 Q44 20 40 10" dur="2.5s" repeatCount="indefinite" />
      </path>
      <path d="M62 28 Q64 18 60 8" stroke="#66BB6A" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.25">
        <animate attributeName="d" values="M62 28 Q64 18 60 8;M62 28 Q58 18 62 8;M62 28 Q64 18 60 8" dur="2s" repeatCount="indefinite" />
      </path>

      {/* Bowl body */}
      <ellipse cx="55" cy="95" rx="40" ry="22" fill="#E8F5E9" stroke="#66BB6A" strokeWidth="3" />
      <path d="M15 80 Q15 115 55 115 Q95 115 95 80" fill="#E8F5E9" stroke="#66BB6A" strokeWidth="3" />
      <rect x="16" y="65" width="78" height="18" rx="0" fill="#E8F5E9" />
      <ellipse cx="55" cy="65" rx="40" ry="12" fill="#E8F5E9" stroke="#66BB6A" strokeWidth="3" />

      {/* Matcha liquid */}
      <ellipse cx="55" cy="67" rx="35" ry="9" fill="#81C784" />

      {/* Foam swirl */}
      <path d="M40 65 Q48 60 55 67 Q62 60 70 65" stroke="white" strokeWidth="2" fill="none" opacity="0.6" />

      {/* Leaf decoration */}
      <path d="M78 50 Q82 45 80 40 Q85 45 82 50" fill="#66BB6A" opacity="0.6" />

      {/* Face - Eyes */}
      <circle cx="42" cy="82" r="3" fill="#3D2C1E" />
      <circle cx="68" cy="82" r="3" fill="#3D2C1E" />
      <circle cx="43.5" cy="80.5" r="1" fill="white" />
      <circle cx="69.5" cy="80.5" r="1" fill="white" />

      {/* Mouth - cat mouth :3 */}
      <path d="M50 92 Q53 96 55 92" stroke="#3D2C1E" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M55 92 Q57 96 60 92" stroke="#3D2C1E" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Blush */}
      <ellipse cx="35" cy="89" rx="5" ry="3" fill="#FFB5B5" opacity="0.45" />
      <ellipse cx="75" cy="89" rx="5" ry="3" fill="#FFB5B5" opacity="0.45" />

      {/* Sparkles */}
      <text x="5" y="55" fontSize="9" opacity="0.5">✦</text>
      <text x="98" y="60" fontSize="10" opacity="0.4">✦</text>
    </svg>
  );
}
