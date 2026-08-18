import React from 'react';

interface MascotAvatarProps {
  size?: number;
  className?: string;
  glow?: boolean;
}

export const MascotAvatar: React.FC<MascotAvatarProps> = ({
  size = 64,
  className = '',
  glow = true,
}) => {
  return (
    <div
      className={`relative rounded-full flex items-center justify-center shrink-0 overflow-visible ${className}`}
      style={{ width: size, height: size }}
    >
      {glow && (
        <div
          className="absolute inset-0 rounded-full bg-sky-500/30 blur-md scale-110 pointer-events-none animate-pulse"
          style={{ filter: 'blur(8px)' }}
        />
      )}
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-full drop-shadow-xl"
      >
        <defs>
          {/* Glass dome gradient */}
          <radialGradient id="glassSphere" cx="45%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
            <stop offset="60%" stopColor="#38bdf8" stopOpacity="0.2" />
            <stop offset="90%" stopColor="#0284c7" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#00d2ff" stopOpacity="0.9" />
          </radialGradient>

          {/* Glowing neon ring */}
          <linearGradient id="neonRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f5ff" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>

          {/* Hoodie Blue gradient */}
          <linearGradient id="hoodieBlue" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>

          {/* Cape Blue gradient */}
          <linearGradient id="capeBlue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e40af" />
            <stop offset="100%" stopColor="#172554" />
          </linearGradient>
        </defs>

        {/* --- Superhero Cape behind body --- */}
        <path
          d="M 35 155 Q 25 185 45 195 Q 100 185 155 195 Q 175 185 165 155 Z"
          fill="url(#capeBlue)"
        />

        {/* --- Hoodie Body --- */}
        <path
          d="M 50 148 Q 100 135 150 148 L 155 200 L 45 200 Z"
          fill="url(#hoodieBlue)"
        />

        {/* Front Hoodie Kangaroo Pocket */}
        <path
          d="M 68 170 Q 100 166 132 170 L 136 198 L 64 198 Z"
          fill="#1d4ed8"
          stroke="#3b82f6"
          strokeWidth="2"
        />

        {/* White "D" on chest */}
        <path
          d="M 90 148 L 98 148 Q 108 148 108 156 Q 108 164 98 164 L 90 164 Z"
          fill="#ffffff"
        />
        <path
          d="M 94 152 L 97 152 Q 102 152 102 156 Q 102 160 97 160 L 94 160 Z"
          fill="#1d4ed8"
        />

        {/* Hoodie Collar Around Neck Base */}
        <ellipse cx="100" cy="142" rx="42" ry="12" fill="#1e40af" />

        {/* --- Astronaut Glass Bubble Outer Dome --- */}
        <circle cx="100" cy="78" r="68" fill="url(#glassSphere)" />
        <circle
          cx="100"
          cy="78"
          r="66"
          stroke="url(#neonRing)"
          strokeWidth="3.5"
          opacity="0.85"
        />

        {/* Glass Specular Highlights */}
        <ellipse cx="80" cy="45" rx="22" ry="10" fill="#ffffff" opacity="0.3" transform="rotate(-25 80 45)" />
        <circle cx="132" cy="105" r="4" fill="#ffffff" opacity="0.4" />

        {/* --- Inner Floating Speech-Bubble Face --- */}
        <g transform="translate(62, 46)">
          {/* Speech bubble rounded body */}
          <rect x="0" y="0" width="76" height="52" rx="18" fill="#1d4ed8" />
          {/* Speech bubble pointer / tail */}
          <path d="M 52 48 L 66 65 L 42 50 Z" fill="#1d4ed8" />

          {/* Left Chevron Eye '<' */}
          <path
            d="M 24 18 L 14 26 L 24 34"
            stroke="#ffffff"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Right Chevron Eye '>' */}
          <path
            d="M 52 18 L 62 26 L 52 34"
            stroke="#ffffff"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Cute Smile Mouth */}
          <path
            d="M 34 33 Q 38 40 42 33"
            stroke="#0f172a"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
};
