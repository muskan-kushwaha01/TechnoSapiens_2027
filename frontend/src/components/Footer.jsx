import React from 'react';
import { EVENT_META } from '../data/eventData';

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'events', label: 'Competitions' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'sponsors', label: 'Sponsors' },
  { id: 'faq', label: 'FAQ' },
];

const IITM_MAP_EMBED_URL =
  'https://www.google.com/maps?q=Institute+of+Information+Technology+%26+Management,+D-29,+Institutional+Area,+Janakpuri,+New+Delhi+110058&output=embed';
const IITM_MAP_LINK =
  'https://www.google.com/maps/search/?api=1&query=Institute+of+Information+Technology+and+Management+IITM+D-29+Janakpuri+New+Delhi+110058';

export default function Footer({ onNavigate, onOpenLegal }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="ts-site-footer ts-footer-sleek">
      <div className="ts-footer-ambient-glow" aria-hidden="true" />
      <div className="ts-container">
        {/* Main 3-Column Sleek Footer Grid */}
        <div className="ts-footer-sleek-grid">
          {/* Column 1: Brand, Short Event Info & Circular Icon Buttons */}
          <div className="ts-footer-brand-col">
            <div className="ts-footer-brand-header">
              <span className="ts-footer-logo-box" aria-hidden="true"><img src="/techno%20logo2.jpeg" alt="" className="ts-logo-img" /></span>
              <span className="ts-footer-brand-name">
                TECHNOSAPIENS <em>2027</em>
              </span>
            </div>

            <p className="ts-footer-desc">
              The annual national technology festival by the AIEC at {EVENT_META.institution} — {EVENT_META.dates}.
            </p>

            <div className="ts-footer-icon-row">
              <a
                className="ts-footer-circle-icon"
                href="https://www.instagram.com/ai_ec_iitm"
                target="_blank"
                rel="noreferrer"
                aria-label="AIEC IITM Instagram"
                title="Instagram"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              <a
                className="ts-footer-circle-icon"
                href="mailto:Contactaieciitm@gmail.com"
                aria-label="Email AIEC IITM"
                title="Contactaieciitm@gmail.com"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <polyline points="3 7 12 13 21 7" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="ts-footer-nav-col">
            <h4 className="ts-footer-sleek-title">QUICK LINKS</h4>
            <ul className="ts-footer-sleek-links">
              {QUICK_LINKS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="ts-footer-sleek-link"
                    onClick={() => onNavigate?.(item.id)}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Us & Campus Location Map */}
          <div className="ts-footer-contact-col">
            <h4 className="ts-footer-sleek-title">CONTACT US</h4>
            <address className="ts-footer-sleek-address">
              <div className="ts-footer-contact-item">
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>D-29, Institutional Area, Janakpuri, New Delhi - 110058</span>
              </div>

              <div className="ts-footer-contact-item">
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <polyline points="3 7 12 13 21 7" />
                </svg>
                <a href="mailto:Contactaieciitm@gmail.com">Contactaieciitm@gmail.com</a>
              </div>

              <div className="ts-footer-contact-item">
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>
                  Falak Ali (President): <a href="tel:+918527988652">+91 85279 88652</a>
                </span>
              </div>

              <div className="ts-footer-contact-item">
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>
                  Tanish Galhotra (Vice-President): <a href="tel:+918882069089">+91 88820 69089</a>
                </span>
              </div>
            </address>

            <div className="ts-footer-sleek-map">
              <iframe
                src={IITM_MAP_EMBED_URL}
                title="IITM Janakpuri Campus Location Map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a
                href={IITM_MAP_LINK}
                target="_blank"
                rel="noreferrer"
                className="ts-footer-sleek-map-link"
              >
                Open in Google Maps ↗
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back-to-Top Bar */}
        <div className="ts-footer-sleek-bottom">
          <p className="ts-footer-sleek-copy">
            &copy; 2027 TECHNOSAPIENS · AIEC IITM. All rights reserved.
          </p>

          <div className="ts-footer-sleek-bottom-right">
            {onOpenLegal && (
              <div className="ts-footer-sleek-legal">
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                >
                  Terms of Service
                </button>
              </div>
            )}

            <button
              type="button"
              className="ts-footer-top-btn"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
            >
              ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
