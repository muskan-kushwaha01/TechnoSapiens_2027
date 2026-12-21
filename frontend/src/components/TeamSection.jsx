import React from 'react';
import { TEAM_MEMBERS } from '../data/eventData';

export default function TeamSection() {
  return (
    <section id="team" className="ts-team-section">
      <div className="ts-container">
        {/* Section Header */}
        <div className="ts-section-header-editorial">
          <div className="ts-editorial-eyebrow">
            <span className="ts-red-dash" aria-hidden="true" />
            <span className="ts-eyebrow-text">07 // COMMAND SQUAD · 実行委員会</span>
          </div>
          <div className="ts-editorial-title-row">
            <h2 className="ts-editorial-main-title">
              THE ORGANIZING <span className="ts-title-red">TEAM</span>
            </h2>

          </div>
        </div>

        {/* Clean Editorial Team Grid */}
        <div className="ts-team-editorial-grid">
          {TEAM_MEMBERS.map((member) => (
            <article key={member.id} className="ts-team-member-card">
              <div className="ts-member-portrait-frame">
                <div className="ts-member-avatar-box">
                  <span className="ts-avatar-initials">{member.initials || member.name.charAt(0)}</span>
                </div>
                <div className="ts-member-tag-col">
                  <span className="ts-member-tag">{member.tag || 'AIEC'}</span>
                  <span className="ts-member-id-code">ID_{member.id.toUpperCase()}</span>
                </div>
              </div>

              <div className="ts-member-info">
                <span className="ts-member-role">{member.role}</span>
                <h3 className="ts-member-name">{member.name}</h3>
                <p className="ts-member-dept">{member.dept}</p>
                <p className="ts-member-bio">{member.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
