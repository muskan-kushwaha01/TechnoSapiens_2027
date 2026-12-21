import React from 'react';

/**
 * HAND-INKED & HAND-COLORED JAPANESE MANGA MECHA ARTWORK
 * --------------------------------------------------------
 * Crafted with traditional comic production techniques:
 * - Hand-inked contours with variable stroke weights
 * - Fine cross-hatching and stipple shading
 * - Muted watercolor & colored-pencil palette:
 *     Muted Vermilion (#E63946), Deep Indigo (#2E5F8A),
 *     Warm Mustard (#D9A441), Muted Teal (#2F7E78)
 * - Restrained technical construction lines and artist margin notes
 */
export default function ChromeArtifact() {
  return (
    <div
      className="chrome-artifact-wrapper"
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: '260px',
        maxHeight: '420px',
        userSelect: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--paper-light)',
        overflow: 'hidden'
      }}
    >
      {/* Hand-Drawn Registration Corner Marks */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
        viewBox="0 0 400 360"
        preserveAspectRatio="none"
      >
        {/* Corner crop marks */}
        <line x1="8" y1="8" x2="22" y2="8" stroke="#111111" strokeWidth="1.5" />
        <line x1="8" y1="8" x2="8" y2="22" stroke="#111111" strokeWidth="1.5" />
        <line x1="392" y1="8" x2="378" y2="8" stroke="#111111" strokeWidth="1.5" />
        <line x1="392" y1="8" x2="392" y2="22" stroke="#111111" strokeWidth="1.5" />
        <line x1="8" y1="352" x2="22" y2="352" stroke="#111111" strokeWidth="1.5" />
        <line x1="8" y1="352" x2="8" y2="338" stroke="#111111" strokeWidth="1.5" />
        <line x1="392" y1="352" x2="378" y2="352" stroke="#111111" strokeWidth="1.5" />
        <line x1="392" y1="352" x2="392" y2="338" stroke="#111111" strokeWidth="1.5" />
      </svg>

      {/* Top Editorial Sketch Note */}
      <div
        style={{
          position: 'absolute',
          top: 8,
          left: 12,
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          gap: '6px'
        }}
      >
        <span
          className="manga-badge manga-badge-dark"
          style={{ fontSize: '0.62rem', padding: '1px 6px' }}
        >
          FIG. 01 // HAND-INKED
        </span>
        <span
          className="ink-note"
          style={{ fontSize: '0.95rem', color: 'var(--vermilion)' }}
        >
          vol. 26 cover draft
        </span>
      </div>

      {/* Subtle Hand-Drawn Sound Effect / Impact Stamp */}
      <div
        style={{
          position: 'absolute',
          top: 10,
          right: 12,
          zIndex: 10,
          fontFamily: 'var(--font-gothic)',
          fontSize: '1.05rem',
          color: 'var(--vermilion)',
          transform: 'rotate(4deg)',
          opacity: 0.9
        }}
      >
        ãƒ‰ã‚©ãƒ³!
      </div>

      {/* Hand-Inked Vector Mecha Illustration */}
      <svg
        viewBox="0 0 500 500"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid meet"
        style={{ width: '100%', height: '100%', maxHeight: '400px' }}
        role="img"
        aria-label="Hand-inked Japanese manga mecha robotics illustration for TechnoSapiens"
      >
        <defs>
          {/* Subtle Halftone Pattern */}
          <pattern id="handHalftone" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="2.5" cy="2.5" r="1.4" fill="#111111" opacity="0.3" />
          </pattern>
          {/* Hand Hatching Pattern for Shadows */}
          <pattern id="crossHatch" width="6" height="6" patternUnits="userSpaceOnUse">
            <line x1="0" y1="6" x2="6" y2="0" stroke="#111111" strokeWidth="1" opacity="0.25" />
          </pattern>
        </defs>

        {/* 1. Hand-Drawn Radial Action Lines */}
        <g stroke="#111111" strokeWidth="1.5" opacity="0.2" strokeLinecap="round">
          <line x1="250" y1="240" x2="30" y2="40" />
          <line x1="250" y1="240" x2="100" y2="20" strokeWidth="2" />
          <line x1="250" y1="240" x2="180" y2="10" />
          <line x1="250" y1="240" x2="250" y2="5" strokeWidth="2.5" />
          <line x1="250" y1="240" x2="320" y2="10" />
          <line x1="250" y1="240" x2="400" y2="20" strokeWidth="2" />
          <line x1="250" y1="240" x2="470" y2="40" />
          <line x1="250" y1="240" x2="490" y2="140" strokeWidth="2" />
          <line x1="250" y1="240" x2="495" y2="240" />
          <line x1="250" y1="240" x2="480" y2="350" strokeWidth="2" />
          <line x1="250" y1="240" x2="420" y2="460" />
          <line x1="250" y1="240" x2="310" y2="490" strokeWidth="2" />
          <line x1="250" y1="240" x2="190" y2="490" />
          <line x1="250" y1="240" x2="80" y2="460" strokeWidth="2" />
          <line x1="250" y1="240" x2="20" y2="350" />
          <line x1="250" y1="240" x2="5" y2="240" strokeWidth="2" />
          <line x1="250" y1="240" x2="10" y2="140" />
        </g>

        {/* 2. Light Circular Screentone Disc Behind Head */}
        <circle cx="250" cy="240" r="165" fill="url(#handHalftone)" />
        <circle cx="250" cy="240" r="150" fill="none" stroke="#E63946" strokeWidth="3" strokeDasharray="10 8" opacity="0.65" />
        <circle cx="250" cy="240" r="138" fill="none" stroke="#2E5F8A" strokeWidth="1.5" opacity="0.5" />

        {/* 3. Mecha Torso & Pauldron Base */}
        <g id="mecha-torso">
          {/* Neck Structure */}
          <path
            d="M 190 460 L 225 365 L 275 365 L 310 460 Z"
            fill="#FCF6E7"
            stroke="#111111"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Hydraulic Conduits (Warm Mustard & Muted Teal) */}
          <line x1="235" y1="365" x2="218" y2="450" stroke="#D9A441" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="265" y1="365" x2="282" y2="450" stroke="#D9A441" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="250" y1="365" x2="250" y2="450" stroke="#2F7E78" strokeWidth="5" strokeLinecap="round" />
          {/* Neck Shadow Hatching */}
          <polygon points="220,380 280,380 270,410 230,410" fill="url(#crossHatch)" />

          {/* Left Pauldron (Deep Indigo) */}
          <polygon
            points="75,475 125,380 195,385 185,475"
            fill="#2E5F8A"
            stroke="#111111"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <polygon points="100,430 135,395 180,400 160,450" fill="#111111" />
          <polygon points="110,420 130,400 155,405 140,430" fill="#D9A441" />

          {/* Right Pauldron (Deep Indigo) */}
          <polygon
            points="425,475 375,380 305,385 315,475"
            fill="#2E5F8A"
            stroke="#111111"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <polygon points="400,430 365,395 320,400 340,450" fill="#111111" />
          <polygon points="390,420 370,400 345,405 360,430" fill="#D9A441" />

          {/* Center Chest Plate (Muted Vermilion) */}
          <polygon
            points="185,475 210,390 250,415 290,390 315,475"
            fill="#E63946"
            stroke="#111111"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Reactor Core Dial */}
          <circle cx="250" cy="445" r="22" fill="#111111" stroke="#111111" strokeWidth="2.5" />
          <circle cx="250" cy="445" r="16" fill="#D9A441" stroke="#111111" strokeWidth="1.5" />
          <circle cx="250" cy="445" r="8" fill="#FCF6E7" />
          <text x="250" y="449" textAnchor="middle" fontFamily="'Space Mono', monospace" fontSize="9" fontWeight="bold" fill="#111111">
            TS-26
          </text>
        </g>

        {/* 4. Hand-Inked Mecha Head */}
        <g id="mecha-head">
          {/* Chin Armor */}
          <polygon
            points="232,360 250,380 268,360 258,335 242,335"
            fill="#E63946"
            stroke="#111111"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <polygon points="244,365 250,373 256,365" fill="#D9A441" stroke="#111111" strokeWidth="1" />

          {/* Face Mask Vent */}
          <polygon
            points="228,320 272,320 264,342 236,342"
            fill="#FCF6E7"
            stroke="#111111"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <line x1="238" y1="327" x2="262" y2="327" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
          <line x1="240" y1="333" x2="260" y2="333" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
          <line x1="242" y1="339" x2="258" y2="339" stroke="#111111" strokeWidth="2" strokeLinecap="round" />

          {/* Optic Sensors / Cyber Eyes (Muted Teal & Mustard) */}
          <polygon
            points="220,296 242,299 238,312 218,306"
            fill="#2F7E78"
            stroke="#111111"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polygon points="224,300 238,303 235,308 221,305" fill="#D9A441" />

          <polygon
            points="280,296 258,299 262,312 282,306"
            fill="#2F7E78"
            stroke="#111111"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polygon points="276,300 262,303 265,308 279,305" fill="#D9A441" />

          {/* Helmet Cheek Guards (Deep Indigo) */}
          <polygon
            points="188,272 222,290 222,342 192,338 178,296"
            fill="#2E5F8A"
            stroke="#111111"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="200" cy="314" r="7" fill="#111111" stroke="#D9A441" strokeWidth="1.5" />

          <polygon
            points="312,272 278,290 278,342 308,338 322,296"
            fill="#2E5F8A"
            stroke="#111111"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="300" cy="314" r="7" fill="#111111" stroke="#D9A441" strokeWidth="1.5" />

          {/* Forehead Helmet Dome (Off-White) */}
          <polygon
            points="208,232 292,232 278,290 222,290"
            fill="#FCF6E7"
            stroke="#111111"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Center Sensor Jewel */}
          <polygon points="242,240 258,240 255,264 245,264" fill="#E63946" stroke="#111111" strokeWidth="2" />
          <rect x="247" y="246" width="6" height="8" fill="#D9A441" />

          {/* Iconic Hand-Inked V-Fin Antenna Crest */}
          <polygon
            points="250,235 236,175 145,115 208,195 246,230"
            fill="#D9A441"
            stroke="#111111"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <polygon
            points="250,235 264,175 355,115 292,195 254,230"
            fill="#D9A441"
            stroke="#111111"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Inner Accent Layer (Muted Vermilion) */}
          <polygon points="250,226 241,186 168,138 212,195" fill="#E63946" stroke="#111111" strokeWidth="2" />
          <polygon points="250,226 259,186 332,138 288,195" fill="#E63946" stroke="#111111" strokeWidth="2" />

          {/* Center Crest Emblem */}
          <polygon points="250,188 260,216 250,238 240,216" fill="#E63946" stroke="#111111" strokeWidth="2.5" />
          <circle cx="250" cy="216" r="3.5" fill="#FCF6E7" />
        </g>

        {/* 5. Hand-Drawn Technical Notes & Construction Marks */}
        <g id="artist-annotations" stroke="#111111" strokeWidth="1" opacity="0.6">
          {/* Dimension ticks */}
          <line x1="120" y1="100" x2="135" y2="85" />
          <line x1="135" y1="85" x2="175" y2="85" />
          <text x="140" y="80" fontFamily="'Space Mono', monospace" fontSize="8" fill="#111111" stroke="none">
            CREST_32DEG
          </text>

          <line x1="380" y1="410" x2="410" y2="410" />
          <line x1="410" y1="410" x2="425" y2="430" />
          <text x="375" y="405" fontFamily="'Space Mono', monospace" fontSize="8" fill="#111111" stroke="none">
            PAULDRON_ARMOR
          </text>
        </g>
      </svg>

      {/* Bottom Inked Artist Plate Caption */}
      <div
        style={{
          position: 'absolute',
          bottom: 6,
          left: 12,
          right: 12,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.66rem',
          color: 'var(--ink-soft)',
          borderTop: '1.5px dashed var(--ink)',
          paddingTop: '4px',
          zIndex: 10
        }}
      >
        <span>AIEC // ROBOTICS &amp; COGNITIVE MECHA</span>
        <span className="ink-note" style={{ fontSize: '0.95rem' }}>
          hand inked, 2026
        </span>
      </div>
    </div>
  );
}