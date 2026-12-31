import React from 'react';

/**
 * High-fidelity Manga Mecha Robot Hero composition
 * Contains:
 * - Red circular sun (#D7192D)
 * - Halftone dot textures
 * - Red diagonal speed stripes
 * - Japanese vertical typography in bordered frame
 * - Animated lightning / energy arcs & reactor lighting
 * - Large white, black and red manga-inspired mecha robot character
 */
export default function MangaRobotHero() {
  return (
    <div className="manga-hero-art" aria-label="Futuristic manga mecha robot composition">
      <svg
        viewBox="43 0 620 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="manga-hero-svg"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Manga Halftone Screentone Pattern */}
          <pattern id="heroHalftone" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="6" cy="6" r="2.2" fill="#111111" opacity="0.16" />
          </pattern>

          {/* Finer Halftone Pattern */}
          <pattern id="fineHalftone" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="1.5" fill="#D7192D" opacity="0.22" />
          </pattern>

          {/* Clip to SVG bounds so slow-motion drifting stripes never reveal edges */}
          <clipPath id="heroStripesClip">
            <rect x="43" y="0" width="620" height="520" />
          </clipPath>

          <clipPath id="mechaVisorClip">
            <polygon points="310,185 395,185 385,208 320,208" />
          </clipPath>

          {/* Energy streak gradients along the red diagonal stripes */}
          <linearGradient id="redStripBeamBright" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FCF3EA" stopOpacity="0" />
            <stop offset="32%" stopColor="#FF6B78" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#FCF3EA" stopOpacity="0.82" />
            <stop offset="68%" stopColor="#FF6B78" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#FCF3EA" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="redStripBeamCrimson" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D7192D" stopOpacity="0" />
            <stop offset="28%" stopColor="#D7192D" stopOpacity="0.52" />
            <stop offset="50%" stopColor="#FF5263" stopOpacity="0.78" />
            <stop offset="72%" stopColor="#D7192D" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#D7192D" stopOpacity="0" />
          </linearGradient>

          {/* Glowing Sun & Reactor Halo */}
          <radialGradient id="sunLightGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF4D5E" stopOpacity="0.55" />
            <stop offset="60%" stopColor="#D7192D" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#D7192D" stopOpacity="0" />
          </radialGradient>

          <filter id="mechaEnergyGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* --- LAYER 1: DIAGONAL RED SPEED STRIPES (ANIMATED) --- */}
        <g className="fx-speed-stripes" clipPath="url(#heroStripesClip)" opacity="0.85">
          <g className="ts-hero-stripe ts-hero-stripe-1">
            <polygon points="210.96,-140 245.96,-140 69.04,660 34.04,660" fill="#D7192D" opacity="0.15" />
          </g>

          <g className="ts-hero-stripe ts-hero-stripe-2">
            <polygon points="279.62,-140 309.62,-140 140.38,660 110.38,660" fill="#D7192D" opacity="0.2" />
            <polygon
              className="ts-hero-beam ts-hero-beam-3"
              points="218.27,150 248.27,150 201.73,370 171.73,370"
              fill="url(#redStripBeamCrimson)"
            />
          </g>

          <g className="ts-hero-stripe ts-hero-stripe-3">
            <polygon points="368.27,-140 383.27,-140 221.73,660 206.73,660" fill="#D7192D" />
            <polygon
              className="ts-hero-beam ts-hero-beam-1"
              points="309.71,150 324.71,150 280.29,370 265.29,370"
              fill="url(#redStripBeamBright)"
            />
          </g>

          <g className="ts-hero-stripe ts-hero-stripe-4">
            <polygon points="399.62,-140 439.62,-140 270.38,660 230.38,660" fill="#D7192D" opacity="0.85" />
            <polygon
              className="ts-hero-beam ts-hero-beam-2"
              points="351.38,140 369.38,140 318.62,380 300.62,380"
              fill="url(#redStripBeamBright)"
              opacity="0.85"
            />
          </g>

          <g className="ts-hero-stripe ts-hero-stripe-5">
            <polygon points="468.27,-140 478.27,-140 316.73,660 306.73,660" fill="#111111" opacity="0.1" />
          </g>

          <g className="ts-hero-stripe ts-hero-stripe-6">
            <polygon points="588.27,-140 613.27,-140 451.73,660 426.73,660" fill="#D7192D" opacity="0.15" />
            <polygon
              className="ts-hero-beam ts-hero-beam-4"
              points="529.71,150 554.71,150 510.29,370 485.29,370"
              fill="url(#redStripBeamCrimson)"
            />
          </g>
        </g>

        {/* --- LAYER 2: HALFTONE TEXTURE REGIONS --- */}
        <rect x="213" y="40" width="280" height="280" fill="url(#heroHalftone)" />
        <rect x="73" y="160" width="180" height="240" fill="url(#fineHalftone)" opacity="0.7" />

        {/* --- LAYER 3: RED CIRCULAR SUN & LIGHTING AURA --- */}
        <circle
          cx="353"
          cy="235"
          r="215"
          fill="url(#sunLightGlow)"
          className="ts-hero-sun-aura"
        />
        <circle
          cx="353"
          cy="235"
          r="165"
          fill="#D7192D"
          className="sun-disc"
        />

        {/* Concentric sun border rings */}
        <circle
          cx="353"
          cy="235"
          r="174"
          stroke="#111111"
          strokeWidth="1.5"
          strokeDasharray="6 4"
          opacity="0.55"
          className="ts-hero-sun-ring-dashed"
        />
        <circle
          cx="353"
          cy="235"
          r="186"
          stroke="#D7192D"
          strokeWidth="1.5"
          opacity="0.38"
          className="ts-hero-sun-ring-outer"
        />

        {/* --- LAYER 4: ANIMATED LIGHTNING ENERGY ARCS --- */}
        <g className="ts-hero-lightning-layer" filter="url(#mechaEnergyGlow)">
          <polyline
            points="130,195 162,175 154,205 188,185"
            stroke="#FF4D5E"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="ts-hero-lightning ts-hero-lightning-1"
          />
          <polyline
            points="518,168 548,148 538,178 574,154"
            stroke="#FF4D5E"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="ts-hero-lightning ts-hero-lightning-2"
          />
          <polyline
            points="210,108 238,88 234,114 264,92"
            stroke="#FCF3EA"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="ts-hero-lightning ts-hero-lightning-3"
          />
          <polyline
            points="448,92 478,112 472,88 504,108"
            stroke="#FCF3EA"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="ts-hero-lightning ts-hero-lightning-4"
          />
        </g>

        {/* --- LAYER 5: JAPANESE VERTICAL TYPOGRAPHY IN BORDERED FRAME --- */}
        <g className="jp-framed-box" transform="translate(585, 75)">
          <g className="ts-hero-jp-inner">
            <rect
              x="0"
              y="0"
              width="44"
              height="186"
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth="1.5"
              rx="2"
            />
            <line x1="4" y1="4" x2="40" y2="4" stroke="#D7192D" strokeWidth="2.5" />
            <line x1="4" y1="182" x2="40" y2="182" stroke="#D7192D" strokeWidth="2.5" />

            <text
              x="22"
              y="36"
              textAnchor="middle"
              fontFamily="'Noto Sans JP', sans-serif"
              fontWeight="900"
              fontSize="18"
              fill="#111111"
              letterSpacing="0.1em"
            >
              技
            </text>
            <text
              x="22"
              y="66"
              textAnchor="middle"
              fontFamily="'Noto Sans JP', sans-serif"
              fontWeight="900"
              fontSize="18"
              fill="#111111"
              letterSpacing="0.1em"
            >
              術
            </text>
            <text
              x="22"
              y="96"
              textAnchor="middle"
              fontFamily="'Noto Sans JP', sans-serif"
              fontWeight="900"
              fontSize="18"
              fill="#111111"
              letterSpacing="0.1em"
            >
              革
            </text>
            <text
              x="22"
              y="126"
              textAnchor="middle"
              fontFamily="'Noto Sans JP', sans-serif"
              fontWeight="900"
              fontSize="18"
              fill="#D7192D"
              letterSpacing="0.1em"
            >
              新
            </text>
            <text
              x="22"
              y="152"
              textAnchor="middle"
              fontFamily="'Space Mono', monospace"
              fontWeight="700"
              fontSize="7"
              fill="#111111"
              letterSpacing="0.08em"
            >
              TECHNO
            </text>
            <text
              x="22"
              y="164"
              textAnchor="middle"
              fontFamily="'Space Mono', monospace"
              fontWeight="700"
              fontSize="7"
              fill="#D7192D"
              letterSpacing="0.08em"
            >
              //2027
            </text>
          </g>
        </g>

        {/* --- LAYER 6: THE MANGA MECHA ROBOT (MAIN VISUAL HERO) --- */}
        <g className="mecha-robot" id="mecha-robot-body">
          {/* Shadow Silhouette Underlay */}
          <path
            d="M350 120 L400 90 L460 160 L505 240 L530 360 L515 480 L180 480 L170 350 L205 230 L255 160 L300 90 Z"
            fill="#111111"
            opacity="0.1"
          />

          {/* == LEFT SHOULDER PAULDRON == */}
          <g className="mecha-shoulder-left">
            <polygon
              points="155,270 215,220 250,265 240,360 160,345"
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <polygon points="155,270 185,245 200,285 160,345" fill="#111111" />
            <polygon
              points="190,240 215,220 225,235 200,255"
              fill="#D7192D"
              stroke="#111111"
              strokeWidth="1.5"
              className="ts-hero-light-accent"
            />
            <line x1="220" y1="270" x2="242" y2="270" stroke="#111111" strokeWidth="2.5" />
            <line x1="220" y1="280" x2="242" y2="280" stroke="#111111" strokeWidth="2.5" />
            <line x1="220" y1="290" x2="240" y2="290" stroke="#111111" strokeWidth="2.5" />
          </g>

          {/* == RIGHT SHOULDER PAULDRON == */}
          <g className="mecha-shoulder-right">
            <polygon
              points="485,260 545,215 575,265 550,355 475,350"
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <polygon points="545,215 575,265 550,355 525,295" fill="#111111" />
            <polygon
              points="485,260 515,235 528,255 498,280"
              fill="#D7192D"
              stroke="#111111"
              strokeWidth="1.5"
              className="ts-hero-light-accent"
            />
            <line x1="490" y1="295" x2="512" y2="295" stroke="#111111" strokeWidth="2.5" />
            <line x1="490" y1="305" x2="512" y2="305" stroke="#111111" strokeWidth="2.5" />
            <line x1="492" y1="315" x2="512" y2="315" stroke="#111111" strokeWidth="2.5" />
          </g>

          {/* == TORSO & CHEST ARMOR ASSEMBLY == */}
          <g className="mecha-torso">
            <rect x="330" y="225" width="46" height="50" fill="#111111" />
            <line x1="340" y1="230" x2="340" y2="270" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="3 3" />
            <line x1="365" y1="230" x2="365" y2="270" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="3 3" />

            <polygon points="290,265 330,245 345,275 305,295" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
            <polygon points="415,265 375,245 360,275 400,295" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
            <polygon points="305,270 325,258 335,272 315,284" fill="#D7192D" stroke="#111111" strokeWidth="1.2" className="ts-hero-light-accent" />
            <polygon points="400,270 380,258 370,272 390,284" fill="#D7192D" stroke="#111111" strokeWidth="1.2" className="ts-hero-light-accent" />

            <polygon
              points="250,300 353,275 455,300 435,395 353,425 270,395"
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <polygon points="353,275 455,300 435,395 353,425" fill="#111111" opacity="0.08" />
            <polygon points="385,305 440,318 425,385 370,405" fill="#111111" />

            <polygon
              points="320,315 385,315 398,375 353,400 308,375"
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth="2.5"
            />
            <polygon points="353,322 380,322 390,368 353,388" fill="#111111" />

            {/* Glowing Crimson Mecha Reactor Core */}
            <circle cx="353" cy="355" r="28" fill="none" stroke="#FF5263" strokeWidth="1.5" opacity="0.6" className="ts-hero-reactor-wave" />
            <circle cx="353" cy="355" r="21" fill="none" stroke="#D7192D" strokeWidth="1.8" opacity="0.7" className="ts-hero-reactor-aura" />
            <circle cx="353" cy="355" r="18" fill="#D7192D" stroke="#111111" strokeWidth="2" filter="url(#mechaEnergyGlow)" />
            <circle cx="353" cy="355" r="11" fill="#FFFFFF" opacity="0.45" className="ts-hero-reactor-core" />
            <circle cx="353" cy="355" r="6" fill="#FFFFFF" />

            {/* Chest Heat Dispersion Grids */}
            <g stroke="#111111" strokeWidth="2">
              <line x1="275" y1="330" x2="310" y2="330" />
              <line x1="278" y1="342" x2="310" y2="342" />
              <line x1="282" y1="354" x2="308" y2="354" />
              <line x1="286" y1="366" x2="306" y2="366" />
            </g>

            {/* Lower Abdomen Mechanical Ribs */}
            <polygon
              points="285,405 353,430 420,405 405,485 300,485"
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth="2.5"
            />
            <line x1="300" y1="430" x2="405" y2="430" stroke="#111111" strokeWidth="2.5" />
            <line x1="305" y1="450" x2="400" y2="450" stroke="#111111" strokeWidth="2.5" />
            <line x1="310" y1="470" x2="395" y2="470" stroke="#111111" strokeWidth="2.5" />

            {/* Center abdominal red power conduits */}
            <rect x="345" y="420" width="16" height="65" fill="#D7192D" stroke="#111111" strokeWidth="1.5" className="ts-hero-light-accent" />
          </g>

          {/* == HEAD & HELMET ASSEMBLY == */}
          <g className="mecha-head">
            <polygon
              points="353,150 250,55 310,135"
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <polygon points="353,150 280,105 310,135" fill="#111111" />
            <polygon
              points="353,150 455,55 395,135"
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <polygon points="455,55 395,135 425,105" fill="#111111" />

            <polygon
              points="353,95 368,140 353,155 338,140"
              fill="#D7192D"
              stroke="#111111"
              strokeWidth="2"
              className="ts-hero-light-accent"
            />
            <polygon points="353,95 368,140 353,155" fill="#111111" opacity="0.3" />

            <polygon
              points="305,150 353,130 400,150 412,185 293,185"
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth="2.5"
            />
            <polygon points="353,130 400,150 412,185 353,185" fill="#111111" opacity="0.1" />

            {/* Cheek Guards */}
            <polygon points="285,170 305,150 315,225 280,215" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
            <polygon points="280,215 315,225 300,240 270,225" fill="#111111" />
            <line x1="290" y1="185" x2="305" y2="185" stroke="#D7192D" strokeWidth="2.5" />

            <polygon points="420,170 400,150 390,225 425,215" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
            <polygon points="425,215 390,225 405,240 435,225" fill="#111111" />
            <line x1="415" y1="185" x2="400" y2="185" stroke="#D7192D" strokeWidth="2.5" />

            {/* Glowing Crimson Optical Visor */}
            <polygon
              points="310,185 395,185 385,208 320,208"
              fill="#D7192D"
              stroke="#111111"
              strokeWidth="2.5"
              filter="url(#mechaEnergyGlow)"
            />
            <line x1="318" y1="192" x2="388" y2="192" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <g clipPath="url(#mechaVisorClip)">
              <polygon points="335,186 368,186 358,206 325,206" fill="#FFFFFF" opacity="0.68" className="ts-hero-visor-gleam" />
            </g>

            {/* Faceplate */}
            <polygon
              points="320,210 385,210 375,250 353,260 330,250"
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth="2.5"
            />
            <polygon points="353,210 385,210 375,250 353,260" fill="#111111" opacity="0.15" />

            <rect x="340" y="222" width="10" height="2.5" fill="#111111" />
            <rect x="355" y="222" width="10" height="2.5" fill="#111111" />
            <rect x="342" y="232" width="8" height="2.5" fill="#111111" />
            <rect x="355" y="232" width="8" height="2.5" fill="#111111" />

            <polygon points="342,252 363,252 358,268 347,268" fill="#D7192D" stroke="#111111" strokeWidth="1.8" />
          </g>

          {/* == FOREGROUND MANGA SPEED ACCENT LINES == */}
          <g stroke="#D7192D" strokeWidth="1.8" opacity="0.7" className="ts-hero-speed-accents">
            <line x1="120" y1="210" x2="200" y2="210" strokeDasharray="12 6" />
            <line x1="480" y1="190" x2="560" y2="190" strokeDasharray="14 8" />
            <line x1="150" y1="410" x2="240" y2="410" strokeDasharray="8 6" />
            <line x1="470" y1="430" x2="550" y2="430" strokeDasharray="12 6" />
          </g>
        </g>
      </svg>
    </div>
  );
}
