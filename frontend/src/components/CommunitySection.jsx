import React from 'react';

const WHATSAPP_GROUP_URL = 'https://chat.whatsapp.com/Fgj0zbmx2Ni0ClVGGGtfuU';
const INSTAGRAM_URL = 'https://www.instagram.com/technosapiens.iitm/';

const qrUrl = (url) =>
  `https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=12&data=${encodeURIComponent(url)}`;

export default function CommunitySection() {
  return (
    <section id="community" className="ts-community-section">
      <div className="ts-container ts-community-inner">
        <div className="ts-community-copy">
          <div className="ts-editorial-eyebrow">
            <span className="ts-red-dash" aria-hidden="true" />
            <span className="ts-eyebrow-text">08 // CONNECT · コミュニティ</span>
          </div>
          <h2 className="ts-editorial-main-title">
            ENTER THE <span className="ts-title-red">COMMUNITY</span>
          </h2>
          <p>
            Updates, teammate hunting, event drops and all the chaos live here.
            Scan a code or tap through to stay in the loop.
          </p>
          <div className="ts-community-status" aria-label="Community channels">
            <span className="ts-community-status-dot" aria-hidden="true" />
            <span>2 channels online</span>
            <strong>JOIN THE SIGNAL</strong>
          </div>
        </div>

        <div className="ts-community-cards">
          <article className="ts-community-card ts-community-whatsapp">
            <div className="ts-community-card-topline">
              <span>01 / GROUP CHAT</span>
              <span aria-hidden="true">↗</span>
            </div>
            <div className="ts-community-qr-frame">
              <img
                src={qrUrl(WHATSAPP_GROUP_URL)}
                alt="QR code to join the Technosapiens WhatsApp community"
                loading="lazy"
              />
            </div>
            <div className="ts-community-card-copy">
              <span className="ts-community-card-kicker">WHATSAPP COMMUNITY</span>
              <h3>FIND YOUR CREW</h3>
              <a href={WHATSAPP_GROUP_URL} target="_blank" rel="noopener noreferrer">
                Join the WhatsApp group
              </a>
            </div>
          </article>

          <article className="ts-community-card ts-community-instagram">
            <div className="ts-community-card-topline">
              <span>02 / SOCIAL FEED</span>
              <span aria-hidden="true">↗</span>
            </div>
            <div className="ts-community-qr-frame">
              <img
                src={qrUrl(INSTAGRAM_URL)}
                alt="QR code for the Technosapiens Instagram handle"
                loading="lazy"
              />
            </div>
            <div className="ts-community-card-copy">
              <span className="ts-community-card-kicker">INSTAGRAM / @TECHNOSAPIENS.IITM</span>
              <h3>FOLLOW THE SIGNAL</h3>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                Open Instagram
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
