import React from 'react';

export default function FestivalHighlights() {
  const highlights = [
    {
      number: '02',
      unit: 'DAYS',
      title: 'DAYS OF INTENSE ACTION',
      desc: '48 continuous hours of hackathons, live robotics combat, algorithmic sprint duels, and keynote symposiums.',
      kicker: 'TIMELINE // 2日間',
      featured: false,
    },
    {
      number: '06',
      unit: 'ARENAS',
      title: 'NATIONAL COMPETITIONS',
      desc: 'Distinct high-stakes arenas spanning autonomous edge AI, robotics, speed coding, Web3, tactile design, and research.',
      kicker: 'DOMAINS // 6競技',
      featured: true,
    },
    {
      number: '₹4.1L',
      unit: 'VAULT',
      title: 'CONSOLIDATED PRIZE POOL',
      desc: 'Direct merit cash rewards and hardware development grants distributed across all competition podium finishers.',
      kicker: 'PRIZE // 賞金総額',
      featured: true,
    },
    {
      number: '1,200+',
      unit: 'CREATORS',
      title: 'VERIFIED COMPETITORS',
      desc: 'Top engineering minds, algorithmic problem-solvers, and product designers converging from across the nation.',
      kicker: 'SCALE // 参加者',
      featured: false,
    },
    {
      number: '45+',
      unit: 'COLLEGES',
      title: 'ACADEMIC INSTITUTIONS',
      desc: 'Pan-India participation from premier technical universities, engineering institutes, and research departments.',
      kicker: 'REACH // 大学連盟',
      featured: false,
    },
    {
      number: '100%',
      unit: 'FREE',
      title: 'ZERO REGISTRATION FEE',
      desc: 'Committed to open meritocracy: complete access to competitions, hardware sandboxes, and meals with zero entry charge.',
      kicker: 'ACCESS // 無料参加',
      featured: false,
    },
  ];

  return (
    <section id="highlights" className="ts-highlights-section">
      <div className="ts-container">
        {/* Section Header */}
        <div className="ts-section-header-editorial">
          <div className="ts-editorial-eyebrow">
            <span className="ts-red-dash" aria-hidden="true" />
            <span className="ts-eyebrow-text">03 // BY THE NUMBERS · 実績概要</span>
          </div>
          <div className="ts-editorial-title-row">
            <h2 className="ts-editorial-main-title">
              HIGH-OCTANE <span className="ts-title-red">IMPACT</span>
            </h2>
         
          </div>
        </div>

        {/* Asymmetrical Highlights Grid */}
        <div className="ts-highlights-grid">
          {highlights.map((item, idx) => (
            <article
              key={idx}
              className={`ts-highlight-card${item.featured ? ' is-featured' : ''}`}
            >
              <div className="ts-hl-card-top">
                <span className="ts-hl-kicker">{item.kicker}</span>
                <span className="ts-hl-unit-badge">{item.unit}</span>
              </div>

              <div className="ts-hl-card-middle">
                <span className="ts-hl-number">{item.number}</span>
              </div>

              <div className="ts-hl-card-bottom">
                <h3 className="ts-hl-title">{item.title}</h3>
                <p className="ts-hl-desc">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
