import React from 'react';

interface MascotArtworkProps {
  size?: number | string;
  className?: string;
  withGlow?: boolean;
}

export const MascotArtwork: React.FC<MascotArtworkProps> = ({
  size = 130,
  className = '',
  withGlow = true,
}) => {
  const dimension = typeof size === 'number' ? `${size}px` : size;

  return (
    <div
      style={{ width: dimension, height: dimension }}
      className={`relative inline-flex items-center justify-center select-none ${className}`}
    >
      {withGlow && (
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/30 via-cyan-400/40 to-sky-300/30 rounded-full blur-xl animate-pulse pointer-events-none" />
      )}

      <svg
        viewBox="0 0 320 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10 drop-shadow-2xl"
      >
        <defs>
          {/* Glass dome rim & specular gradients */}
          <linearGradient id="domeRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f5ff" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#38bdf8" stopOpacity="0.8" />
            <stop offset="80%" stopColor="#1d4ed8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#00f5ff" stopOpacity="0.95" />
          </linearGradient>

          <radialGradient id="domeInteriorGlow" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#00d2ff" stopOpacity="0.25" />
            <stop offset="70%" stopColor="#0b2354" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#030c1d" stopOpacity="0.85" />
          </radialGradient>

          {/* Character 3D Blue Hoodie Shading */}
          <linearGradient id="hoodieBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="45%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>

          <linearGradient id="capeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="50%" stopColor="#172554" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          {/* Letter D 3D Gradient */}
          <linearGradient id="letterDGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="85%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>

          {/* Face Bubble 3D Gradients */}
          <linearGradient id="faceBubbleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="35%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#1e40af" />
          </linearGradient>

          <filter id="glassSphereGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* --- 1. CAPE (Behind body) --- */}
        <g id="cape">
          <path
            d="M 68 185 
               C 55 240, 52 280, 60 320 
               L 95 320 
               L 95 210 Z"
            fill="url(#capeGrad)"
          />
          <path
            d="M 252 185 
               C 265 240, 268 280, 260 320 
               L 225 320 
               L 225 210 Z"
            fill="url(#capeGrad)"
          />
        </g>

        {/* --- 2. HOODIE BODY & LEGS --- */}
        <g id="body">
          {/* Cape Collar wrap */}
          <path
            d="M 100 170 
               C 130 185, 190 185, 220 170 
               C 230 182, 225 192, 210 196
               C 180 202, 140 202, 110 196
               C 95 192, 90 182, 100 170 Z"
            fill="#1e40af"
          />

          {/* Main Hoodie Torso */}
          <path
            d="M 98 182 
               C 120 188, 200 188, 222 182 
               L 230 290 
               C 210 296, 110 296, 90 290 
               Z"
            fill="url(#hoodieBodyGrad)"
          />

          {/* Hoodie Kangaroo Pocket */}
          <path
            d="M 108 245 
               C 135 240, 185 240, 212 245 
               L 205 285 
               C 175 288, 145 288, 115 285 
               Z"
            fill="#1d4ed8"
            stroke="#1e3a8a"
            strokeWidth="2"
          />

          {/* Right Arm (Resting in Pocket) */}
          <g transform="translate(0, 0)">
            <path
              d="M 98 182 
                 C 80 205, 75 245, 95 270 
                 C 105 280, 118 280, 120 268 
                 C 105 255, 98 225, 110 195 Z"
              fill="url(#hoodieBodyGrad)"
            />
            {/* Hoodie cuff */}
            <rect x="88" y="255" width="18" height="12" rx="4" transform="rotate(-25 88 255)" fill="#1d4ed8" />
          </g>

          {/* Left Arm & Thumbs-Up Hand (Viewer's Right) */}
          <g transform="translate(0, 0)">
            {/* Upper arm & forearm extending forward */}
            <path
              d="M 222 182 
                 C 242 205, 252 225, 245 250 
                 C 240 260, 225 255, 220 240 
                 C 225 220, 225 200, 210 192 Z"
              fill="url(#hoodieBodyGrad)"
            />
            
            {/* Forearm angled up */}
            <path
              d="M 226 215 
                 C 245 200, 255 190, 250 165 
                 C 242 162, 235 170, 230 185 Z"
              fill="url(#hoodieBodyGrad)"
            />

            {/* Hand with Thumbs-Up 👍 */}
            <g transform="translate(230, 135)">
              {/* Thumb sticking straight UP */}
              <rect x="6" y="0" width="12" height="26" rx="6" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="1.5" />
              {/* Fist fingers curled */}
              <rect x="0" y="22" width="22" height="22" rx="7" fill="#2563eb" />
              <line x1="2" y1="28" x2="18" y2="28" stroke="#1d4ed8" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="2" y1="34" x2="18" y2="34" stroke="#1d4ed8" strokeWidth="1.5" strokeLinecap="round" />
              {/* Thumb highlight */}
              <rect x="8" y="4" width="4" height="12" rx="2" fill="#93c5fd" />
            </g>
          </g>

          {/* Legs */}
          <path
            d="M 112 290 L 115 335 L 148 335 L 148 292 Z"
            fill="#2563eb"
          />
          <path
            d="M 172 292 L 172 335 L 205 335 L 208 290 Z"
            fill="#2563eb"
          />

          {/* --- 3. BOLD WHITE LETTER "D" ON CHEST --- */}
          <g transform="translate(142, 198)">
            {/* 3D Drop Shadow for letter D */}
            <path
              d="M 4 2 
                 L 22 2 
                 C 32 2, 38 8, 38 18 
                 C 38 28, 32 34, 22 34 
                 L 4 34 Z 
                 M 13 9 
                 L 13 27 
                 L 20 27 
                 C 25 27, 29 24, 29 18 
                 C 29 12, 25 9, 20 9 Z"
              fill="#0f172a"
              opacity="0.6"
            />
            {/* Main Bold White 3D Letter D */}
            <path
              d="M 2 0 
                 L 20 0 
                 C 31 0, 37 6, 37 16 
                 C 37 26, 31 32, 20 32 
                 L 2 32 Z 
                 M 11 7 
                 L 11 25 
                 L 18 25 
                 C 23 25, 27 22, 27 16 
                 C 27 10, 23 7, 18 7 Z"
              fill="url(#letterDGrad)"
              stroke="#cbd5e1"
              strokeWidth="1"
            />
          </g>
        </g>

        {/* --- 4. GLOWING GLASS ASTRONAUT HELMET SPHERE --- */}
        <g id="helmet">
          {/* Sphere Interior Backdrop */}
          <circle
            cx="160"
            cy="115"
            r="82"
            fill="url(#domeInteriorGlow)"
          />

          {/* --- 5. DLICOM SPEECH-BUBBLE HEAD INSIDE DOME --- */}
          <g id="bubbleFace" transform="translate(100, 68)">
            {/* 3D Drop Shadow / Lower Notch Block */}
            <rect x="52" y="58" width="18" height="18" rx="2" fill="#0f224a" />
            <path
              d="M 16 4 
                 C 40 -4, 80 -4, 104 4 
                 C 120 12, 120 44, 104 54 
                 L 70 54 
                 L 70 70 
                 L 52 70 
                 L 52 54 
                 L 16 54 
                 C 0 44, 0 12, 16 4 Z"
              fill="#172554"
            />

            {/* Main Cute 3D Face Bubble */}
            <path
              d="M 16 2 
                 C 40 -6, 80 -6, 104 2 
                 C 120 10, 120 42, 104 52 
                 L 68 52 
                 L 68 66 
                 L 52 66 
                 L 52 52 
                 L 16 52 
                 C 0 42, 0 10, 16 2 Z"
              fill="url(#faceBubbleGrad)"
              stroke="#60a5fa"
              strokeWidth="2"
            />

            {/* Top highlight shine on face */}
            <path
              d="M 22 6 Q 60 0 98 6"
              stroke="#bae6fd"
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity="0.8"
            />

            {/* --- CUTE ARROW / WINK EYES MATCHING IMAGE --- */}
            {/* Left Eye: '<' Arrow Style (White & Black) */}
            <g transform="translate(18, 16)">
              {/* Outer white arrow bracket */}
              <path
                d="M 22 2 L 6 15 L 22 28 L 15 28 L 0 15 L 15 2 Z"
                fill="#ffffff"
              />
              {/* Inner black angle */}
              <path
                d="M 18 6 L 8 15 L 18 24"
                stroke="#000000"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* Right Eye: '>' Arrow Style (White & Black) */}
            <g transform="translate(74, 16)">
              {/* Outer white arrow bracket */}
              <path
                d="M 0 2 L 16 15 L 0 28 L 7 28 L 22 15 L 7 2 Z"
                fill="#ffffff"
              />
              {/* Inner black angle */}
              <path
                d="M 4 6 L 14 15 L 4 24"
                stroke="#000000"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* Cute Happy Smile */}
            <path
              d="M 52 32 Q 60 42 68 32"
              stroke="#000000"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* --- 6. GLASS DOME REFLECTIONS & NEON RIM --- */}
          {/* Main Glowing Cyan Neon Sphere Rim */}
          <circle
            cx="160"
            cy="115"
            r="82"
            fill="none"
            stroke="url(#domeRimGrad)"
            strokeWidth="5"
            filter="url(#glassSphereGlow)"
          />

          {/* Thin crisp white inner rim */}
          <circle
            cx="160"
            cy="115"
            r="80"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.5"
            opacity="0.6"
          />

          {/* Top-Left Curved Glass Specular Highlight */}
          <path
            d="M 105 75 
               C 120 50, 155 42, 190 45"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.85"
          />

          {/* Bottom-Right Sub-surface reflection */}
          <path
            d="M 215 160 
               C 228 145, 235 125, 230 100"
            stroke="#00f5ff"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>
      </svg>
    </div>
  );
};
