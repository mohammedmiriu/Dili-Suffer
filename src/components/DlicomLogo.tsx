import React from 'react';

interface DlicomLogoProps {
  size?: number | string;
  className?: string;
  showGlow?: boolean;
  withContainer?: boolean;
  withText?: boolean;
}

export const DlicomLogo: React.FC<DlicomLogoProps> = ({
  size = 64,
  className = '',
  showGlow = true,
  withContainer = false,
  withText = false,
}) => {
  const dimension = typeof size === 'number' ? `${size}px` : size;

  const logoSvg = (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full select-none"
    >
      <defs>
        {/* Glorious background gradient with vertical speedlines & cyan bloom */}
        <radialGradient id="dlicomBloom" cx="50%" cy="80%" r="70%">
          <stop offset="0%" stopColor="#00f5ff" stopOpacity="0.8" />
          <stop offset="35%" stopColor="#0284c7" stopOpacity="0.6" />
          <stop offset="70%" stopColor="#091b3e" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#030814" stopOpacity="1" />
        </radialGradient>

        <linearGradient id="dlicomBgGrad" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#020612" />
          <stop offset="50%" stopColor="#071b3e" />
          <stop offset="85%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#00f5ff" />
        </linearGradient>

        {/* Diamond blue neon stroke gradient */}
        <linearGradient id="dlicomDiamondBlue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="50%" stopColor="#00b4d8" />
          <stop offset="100%" stopColor="#00f5ff" />
        </linearGradient>

        {/* Speed lines pattern */}
        <pattern id="gloriousSpeedlines" width="4" height="400" patternUnits="userSpaceOnUse">
          <line x1="1" y1="0" x2="1" y2="400" stroke="#00f5ff" strokeWidth="0.8" strokeOpacity="0.25" />
          <line x1="3" y1="0" x2="3" y2="400" stroke="#38bdf8" strokeWidth="0.5" strokeOpacity="0.15" />
        </pattern>

        {/* Luminous Glow filter */}
        <filter id="gloriousGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" result="blur1" />
          <feGaussianBlur stdDeviation="15" result="blur2" />
          <feMerge>
            <feMergeNode in="blur2" />
            <feMergeNode in="blur1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Container Background with Speedlines & Bloom (matches uploaded avatar) */}
      {withContainer && (
        <g>
          {/* Base square with rounded corners */}
          <rect width="400" height="400" rx="48" fill="url(#dlicomBgGrad)" />
          {/* Vertical speed lines */}
          <rect width="400" height="400" rx="48" fill="url(#gloriousSpeedlines)" />
          {/* Lower cyan luminous bloom */}
          <circle cx="200" cy="360" r="180" fill="url(#dlicomBloom)" filter="blur(20px)" />
        </g>
      )}

      {/* --- EXACT VECTOR EMBLEM MATCHING eRwyMMHQ (1).jpg --- */}
      <g filter={showGlow ? 'url(#gloriousGlow)' : undefined}>
        
        {/* 1. UPPER WHITE WING */}
        <path
          d="M 116 226
             C 106 178, 142 108, 206 108
             L 338 108
             C 348 108, 354 116, 346 124
             L 236 170
             L 200 170
             C 180 185, 172 195, 154 210
             L 116 226 Z"
          fill="#ffffff"
        />

        {/* 2. LOWER WHITE WING */}
        <path
          d="M 284 174
             C 294 222, 258 292, 194 292
             L 62 292
             C 52 292, 46 284, 54 276
             L 164 230
             L 200 230
             C 220 215, 228 205, 246 190
             L 284 174 Z"
          fill="#ffffff"
        />

        {/* 3. CENTER BLUE CONNECTOR BAR AND TILTED DIAMOND */}
        {/* Diagonal connecting channel */}
        <line
          x1="120"
          y1="228"
          x2="280"
          y2="172"
          stroke="#00b4d8"
          strokeWidth="14"
          strokeLinecap="round"
        />

        {/* Center Diamond Frame (Blue border, hollow dark/transparent center) */}
        <g transform="translate(200, 200) rotate(45) translate(-200, -200)">
          {/* Diamond Outer Blue Ring */}
          <rect
            x="160"
            y="160"
            width="80"
            height="80"
            rx="6"
            fill="none"
            stroke="url(#dlicomDiamondBlue)"
            strokeWidth="18"
            strokeLinejoin="miter"
          />
          {/* Inner Clear Center */}
          <rect
            x="172"
            y="172"
            width="56"
            height="56"
            rx="2"
            fill="#061633"
          />
        </g>
      </g>
    </svg>
  );

  if (withText) {
    return (
      <div className={`inline-flex items-center gap-4 ${className}`}>
        <div style={{ width: dimension, height: dimension }} className="shrink-0 relative">
          {logoSvg}
        </div>
        <div className="flex flex-col">
          <span className="font-black tracking-widest text-white text-2xl font-mono uppercase drop-shadow-[0_0_20px_rgba(0,210,255,0.9)]">
            DLICOM
          </span>
          <span className="text-xs text-cyan-300 font-bold tracking-widest uppercase">
            Official Identity Pass
          </span>
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: dimension, height: dimension }} className={`relative shrink-0 ${className}`}>
      {logoSvg}
    </div>
  );
};
