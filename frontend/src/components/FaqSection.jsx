import React, { useState } from 'react';
import { FAQS_DATA } from '../data/eventData';

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  const toggle = (idx) => {
    setOpenIdx((cur) => (cur === idx ? -1 : idx));
  };

  return (
    <section id="faq" className="ts-faq-section">
      <div className="ts-container">
        {/* Section Header */}
        <div className="ts-section-header-editorial">
          <div className="ts-editorial-eyebrow">
            <span className="ts-red-dash" aria-hidden="true" />
            <span className="ts-eyebrow-text">07 // EVENT FAQ &amp; RULES · 質疑応答</span>
          </div>
          <div className="ts-editorial-title-row">
            <h2 className="ts-editorial-main-title">
              FREQUENTLY ASKED <span className="ts-title-red">QUESTIONS</span>
            </h2>
            
          </div>
        </div>

        {/* Minimal Editorial Accordion */}
        <div className="ts-faq-accordion-list">
          {FAQS_DATA.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`ts-faq-item${isOpen ? ' is-open' : ''}`}
              >
                <button
                  type="button"
                  className="ts-faq-question-btn"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  aria-controls={`ts-faq-answer-${idx}`}
                  id={`ts-faq-q-${idx}`}
                >
                  <div className="ts-faq-q-left">
                    <span className="ts-faq-num">[Q_0{idx + 1}]</span>
                    <span className="ts-faq-q-text">{faq.q}</span>
                  </div>
                  <span className="ts-faq-toggle-icon" aria-hidden="true">
                    {isOpen ? '—' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`ts-faq-answer-${idx}`}
                    role="region"
                    aria-labelledby={`ts-faq-q-${idx}`}
                    className="ts-faq-answer-panel"
                  >
                    <div className="ts-faq-answer-inner">
                      <p>{faq.a}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
