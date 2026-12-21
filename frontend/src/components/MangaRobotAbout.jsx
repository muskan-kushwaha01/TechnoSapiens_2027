import React from 'react';

/**
 * Animated manga mecha robot illustration for the About Section
 */
export default function MangaRobotAbout({ activeCode = '01', isBoosted = false }) {
  const accentColor =
    activeCode === '02' ? '#E11D48' : activeCode === '03' ? '#FF2E43' : '#D7192D';

  return (
    <div
      className={`about-mecha-art is-mode-${activeCode}${isBoosted ? ' is-boosted' : ''}`}
      aria-hidden="true"
    >
      <svg
        viewBox="14 16 218 188"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="about-mecha-svg"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <pattern id="aboutHalftone" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="1.5" fill="#111111" opacity="0.14" />
          </pattern>
          <clipPath id="aboutVisorClip">
            <polygon points="68,68 112,68 106,82 74,82" />
          </clipPath>
        </defs>

        {/* Halftone quadrant */}
        <rect x="60" y="20" width="140" height="140" fill="url(#aboutHalftone)" />

        {/* Decorative red waves */}
        <path
          d="M30 180 C70 140, 110 200, 150 160 C190 120, 210 170, 240 140"
          stroke="#D7192D"
          strokeWidth="2"
          fill="none"
          opacity="0.6"
          className="ts-about-wave"
        />
        <path
          d="M20 195 C60 155, 100 215, 140 175 C180 135, 200 185, 230 155"
          stroke="#D7192D"
          strokeWidth="1"
          fill="none"
          opacity="0.3"
        />

        {/* Red sun crescent & rotating ring behind the mecha head */}
        <circle cx="165" cy="85" r="55" fill={accentColor} opacity="0.9" className="ts-about-sun" />
        <circle
          cx="165"
          cy="85"
          r="62"
          stroke="#111111"
          strokeWidth="1.2"
          strokeDasharray="5 4"
          opacity="0.55"
          className="ts-about-sun-ring"
        />

        {/* Mecha Companion Character / Bust (animated float) */}
        <g id="mini-mecha" transform="translate(75, 25)">
          <g className="ts-about-mecha-float">
            {/* Antennas */}
            <polygon points="90,40 45,5 70,35" fill="#FFFFFF" stroke="#111111" strokeWidth="1.8" />
            <polygon points="90,40 135,5 110,35" fill="#FFFFFF" stroke="#111111" strokeWidth="1.8" />
            <polygon points="90,40 135,5 110,35" fill="#111111" opacity="0.2" />

            {/* Crest Gem */}
            <polygon points="90,25 98,42 90,48 82,42" fill="#D7192D" stroke="#111111" strokeWidth="1.5" />

            {/* Helmet Dome */}
            <polygon points="65,45 90,35 115,45 120,68 60,68" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />

            {/* Visor with scan gleam */}
            <polygon points="68,68 112,68 106,82 74,82" fill="#D7192D" stroke="#111111" strokeWidth="1.8" />
            <line x1="74" y1="73" x2="106" y2="73" stroke="#FFFFFF" strokeWidth="1.5" />
            <g clipPath="url(#aboutVisorClip)">
              <polygon points="78,68 92,68 88,82 74,82" fill="#FFFFFF" opacity="0.55" className="ts-about-visor-gleam" />
            </g>

            {/* Cheeks */}
            <polygon points="56,60 68,48 72,90 52,80" fill="#FFFFFF" stroke="#111111" strokeWidth="1.5" />
            <polygon points="124,60 112,48 108,90 128,80" fill="#111111" stroke="#111111" strokeWidth="1.5" />

            {/* Faceplate */}
            <polygon points="74,83 106,83 100,108 90,114 80,108" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
            <line x1="84" y1="92" x2="96" y2="92" stroke="#111111" strokeWidth="1.5" />
            <line x1="86" y1="99" x2="94" y2="99" stroke="#111111" strokeWidth="1.5" />

            {/* Chin */}
            <polygon points="85,108 95,108 92,118 88,118" fill="#D7192D" stroke="#111111" strokeWidth="1.2" />

            {/* Neck & Collar */}
            <rect x="80" y="112" width="20" height="18" fill="#111111" />
            <polygon points="50,130 90,122 130,130 115,165 65,165" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
            <polygon points="90,122 130,130 115,165 90,150" fill="#111111" opacity="0.12" />

            {/* Animated Core Reactor */}
            <circle cx="90" cy="142" r="14" fill="none" stroke="#D7192D" strokeWidth="1.2" className="ts-about-reactor-wave" />
            <circle cx="90" cy="142" r="8" fill="#D7192D" stroke="#111111" strokeWidth="1.2" className="ts-about-reactor-core" />
            <circle cx="90" cy="142" r="3" fill="#FFFFFF" />
          </g>
        </g>
      </svg>
    </div>
  );
}
