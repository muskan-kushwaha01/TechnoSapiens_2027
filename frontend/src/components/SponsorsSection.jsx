import React from 'react';
import crumbldLogo from '../assets/gallery/Crumbld.jpeg';
import craftedloopLogo from '../assets/gallery/craftedloop.jpeg';
import hireflowLogo from '../assets/gallery/Hireflow.jpeg';
import belgianWaffleLogo from '../assets/gallery/Belgian Waffle.png';
import munchLabLogo from '../assets/gallery/Munch Lab.jpeg';
import sjniyaLogo from '../assets/gallery/sjniya_jwellers.jpeg';

const SPONSORS = [
  {
    id: 'crumbld',
    name: 'Crumbld',
    src: crumbldLogo,
    instagram: 'https://www.instagram.com/crumbld_',
  },
  {
    id: 'craftedloop',
    name: 'Craftedloop',
    src: craftedloopLogo,
    instagram: null,
  },
  {
    id: 'hireflow',
    name: 'HireFlow',
    src: hireflowLogo,
    instagram: 'https://www.instagram.com/hireflow.tech',
  },
  {
    id: 'belgian-waffle',
    name: 'The Belgian Waffle',
    src: belgianWaffleLogo,
    instagram: 'https://www.instagram.com/thebelgianwaffleco',
  },
  {
    id: 'munch-lab',
    name: 'The Munch Lab',
    src: munchLabLogo,
    instagram: 'https://www.instagram.com/the_munchlab.official',
  },
  {
    id: 'sjniya-fine-jewellery',
    name: 'SJNIYA Fine Jewellery',
    src: sjniyaLogo,
    instagram: null,
  },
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
            {[...SPONSORS, ...SPONSORS].map((item, idx) => {
              const isDuplicate = idx >= SPONSORS.length;
              const content = (
                <img
                  src={item.src}
                  alt={isDuplicate ? '' : `${item.name} — Event Sponsor`}
                  loading="lazy"
                />
              );

              if (item.instagram) {
                return (
                  <a
                    key={`${item.id}-${idx}`}
                    href={item.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ts-sponsor-img-card ts-sponsor-link-card"
                    aria-hidden={isDuplicate || undefined}
                    tabIndex={isDuplicate ? -1 : undefined}
                    aria-label={isDuplicate ? undefined : `${item.name} on Instagram (opens in a new tab)`}
                    title={isDuplicate ? undefined : `${item.name} — Instagram`}
                  >
                    {content}
                  </a>
                );
              }

              return (
                <div
                  key={`${item.id}-${idx}`}
                  className="ts-sponsor-img-card"
                  aria-hidden={isDuplicate || undefined}
                >
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
