import React from 'react';

const SPONSOR_IMAGES = [
  { id: 'sp-1', src: '/sponsors/sponsor-1.svg', alt: 'Nexus Labs — Event Sponsor' },
  { id: 'sp-2', src: '/sponsors/sponsor-2.svg', alt: 'Optic Core — Event Sponsor' },
  { id: 'sp-3', src: '/sponsors/sponsor-3.svg', alt: 'Synth Grid — Event Sponsor' },
  { id: 'sp-4', src: '/sponsors/sponsor-4.svg', alt: 'Volt Forge — Event Sponsor' },
  { id: 'sp-5', src: '/sponsors/sponsor-5.svg', alt: 'Apex Stack — Event Sponsor' },
  { id: 'sp-6', src: '/sponsors/sponsor-6.svg', alt: 'Kinetix IO — Event Sponsor' },
];

export default function SponsorsSection() {
  return (
    <section id="sponsors" className="ts-sponsors-section ts-section-dark">
      <div className="ts-container">
        <div className="ts-section-header-editorial ts-header-dark">
          <div className="ts-editorial-eyebrow">
            <span className="ts-red-dash" aria-hidden="true" />
            <span className="ts-eyebrow-text">06 // SPONSORS &amp; PARTNERS · 協賛</span>
          </div>
          <div className="ts-editorial-title-row">
            <h2 className="ts-editorial-main-title">
              EVENT <span className="ts-title-red">SPONSORS</span>
            </h2>
          </div>
        </div>

        <div className="ts-sponsors-marquee" aria-label="Event sponsors">
          <div className="ts-sponsors-track">
            {[...SPONSOR_IMAGES, ...SPONSOR_IMAGES].map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="ts-sponsor-img-card"
                aria-hidden={idx >= SPONSOR_IMAGES.length}
              >
                <img src={item.src} alt={idx >= SPONSOR_IMAGES.length ? '' : item.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
