import { useCallback, useEffect, useRef, useState } from 'react';
import { EVENTS_DATA, EVENT_CATEGORIES } from '../data/eventData';
import './EventDetails.css';
import ShiromEventDialog from './ShiromEventDialog';

const EDITORIAL = {
  'cyber-forge': { title: 'CYBER FORGE', label: 'Hackathon', art: 'terminal', theme: 'ink' },
  'neural-botics': { title: 'NEURAL BOTICS', label: 'Robotics & AI', art: 'robot', theme: 'paper' },
  'algo-storm': { title: 'ALGO STORM', label: 'Algorithmic Research', art: 'code', theme: 'red' },
  'web3-matrix': { title: 'WEB3 MATRIX', label: 'Web3 Hackathon', art: 'network', theme: 'ink' },
  'pixel-craft': { title: 'PIXEL CRAFT', label: 'UI/UX design', art: 'design', theme: 'paper' },
  'cyber-quest': { title: 'CYBER QUEST', label: 'Research & Quiz', art: 'research', theme: 'red' },
  'stack-sprint': { title: 'STACK SPRINT', label: 'Full-Stack Hackathon', art: 'code', theme: 'red' },
  'mecha-clash': { title: 'MECHA CLASH', label: 'Robo Combat', art: 'robot', theme: 'ink' },
  'vision-genai': { title: 'VISION GEN AI', label: 'Computer Vision & AI', art: 'network', theme: 'paper' },
  'graphic-forge': { title: 'GRAPHIC FORGE', label: 'Graphic design', art: 'graphic', theme: 'red' },
  'web-canvas': { title: 'WEB CANVAS', label: 'Web design', art: 'web', theme: 'ink' },
  'quantum-symposium': { title: 'QUANTUM SYMPOSIUM', label: 'Whitepaper Research', art: 'research', theme: 'paper' },
};

// Original vector illustrations, kept inside this component so it is portable.
function ArenaArtwork({ kind, id }) {
  const grid = `se-grid-${id}`;
  const hatch = `se-hatch-${id}`;
  const ariaLabels = {
    terminal: 'Hackathon code terminal illustration',
    robot: 'Autonomous robotics illustration',
    code: 'Speed coding illustration',
    network: 'Decentralized network illustration',
    design: 'Interface design illustration',
    research: 'Research and science illustration',
    graphic: 'Graphic design and branding illustration',
    web: 'Responsive web design illustration',
  };

  return <svg className="se-illustration" viewBox="0 0 440 250" fill="none" role="img" aria-label={ariaLabels[kind] || 'Competition illustration'}>
    <defs>
      <pattern id={grid} width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" stroke="currentColor" strokeWidth=".5" opacity=".12"/></pattern>
      <pattern id={hatch} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0v5" stroke="currentColor" strokeWidth="1" opacity=".22"/></pattern>
    </defs>
    <path fill={`url(#${grid})`} d="M0 0h440v250H0z"/>
    <circle cx="224" cy="124" r="96" className="se-art-disc"/>
    <g stroke="currentColor" strokeWidth="1" opacity=".3"><path d="M24 44V28h16M400 28h16v16M24 206v16h16M400 222h16v-16M220 22v12M214 28h12M220 216v12M214 222h12"/><path d="M48 124h40m264 0h40" strokeDasharray="3 5"/></g>
    {kind === 'terminal' && <g stroke="currentColor" strokeLinejoin="round">
      <path d="m100 85 218-24 25 127-218 24Z" fill={`url(#${hatch})`} strokeWidth="1.5"/>
      <path d="m116 56 216 16-9 139-216-16Z" className="se-art-paper" strokeWidth="2.5"/>
      <path d="m114 82 216 16M125 69l1 .1m8 .5 1 .1m8 .5 1 .1" strokeWidth="3" strokeLinecap="round"/>
      <path d="m156 114 22 22-25 19m44 2 43 3" className="se-art-red-stroke" strokeWidth="5" strokeLinecap="square"/>
      <path d="m265 116 40 3m-41 11 28 2m-29 12 35 2m-36 12 19 1" strokeWidth="2" opacity=".45"/>
      <path d="m84 171 20-2m226-115 25-10m-18 20 23-3" strokeWidth="2"/>
    </g>}
    {kind === 'robot' && <g stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round">
      <path d="m160 76 22-22h78l22 22 5 91-25 31h-82l-26-31Z" className="se-art-paper"/>
      <path d="m182 54 13 22h52l13-22M160 76l22 18h78l22-18M154 111h-14v43l17 12m130-55h14v43l-16 12" fill={`url(#${hatch})`}/>
      <path d="m171 103 13 36h75l13-36Z" className="se-art-ink"/>
      <path d="m185 117 22 8m26 0 22-8" stroke="#D7192D" strokeWidth="5"/>
      <path d="m207 139-5 22h32l-5-22m-44 32h72m-63 9h54m-33-126V35h14v19"/>
      <path d="M183 198v16h76v-16M173 112l5 24m86-24-5 24"/>
      <path d="m110 85 20-10m-23 23 24-6m180 85 21 8m-24 5 22 10" strokeWidth="1.5"/>
    </g>}
    {kind === 'code' && <g stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round">
      <path d="m103 87 241-30-8 110-242 30Z" fill={`url(#${hatch})`}/>
      <path d="m120 65 220 25-18 117-220-25Z" className="se-art-paper"/>
      <path d="m174 108-25 18 20 24m96-32 21 23-27 19m-40-53-22 54" strokeWidth="6"/>
      <path d="m257 51-26 36h20l-24 31 50-43h-24l20-24Z" className="se-art-red" strokeWidth="1.5"/>
      <path d="M62 110h33m-49 13h44m-20 13h16m259 15h32m-37 13h51" strokeWidth="1.5"/>
    </g>}
    {kind === 'network' && <g stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="m220 49 50 29v58l-50 29-50-29V78Z" className="se-art-paper"/>
      <path d="m170 78 50 29 50-29m-50 29v58"/>
      <path d="m126 128 34 20v40l-34 20-34-20v-40Z" fill={`url(#${hatch})`}/>
      <path d="m92 148 34 20 34-20m-34 20v40m194-80 34 20v40l-34 20-34-20v-40Z" className="se-art-paper"/>
      <path d="m286 148 34 20 34-20m-34 20v40m-160-45 40-24m43 0 43 24M126 128V79l44-25m150 74V79l-50-25" strokeDasharray="5 5"/>
      <path d="m220 78 20 12-20 12-20-12Z" className="se-art-red"/>
      <circle cx="126" cy="78" r="5" className="se-art-red"/><circle cx="320" cy="78" r="5" className="se-art-red"/>
    </g>}
    {kind === 'design' && <g stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M124 55h168v144H124Z" fill={`url(#${hatch})`}/>
      <path d="M144 38h168v144H144Z" className="se-art-paper"/>
      <path d="M144 64h168M158 51h4m6 0h4m6 0h4M160 80h52v60h-52Zm64 0h71m-71 12h54m-54 16h71m-71 12h63m-63 16h45M160 155h64"/>
      <path d="m242 126 18 77 15-24 27-6Z" className="se-art-red" strokeWidth="2.5"/>
      <path d="M104 68h14m-7-7v14m215 129h14m-7-7v14"/>
      <rect x="137" y="31" width="12" height="12" className="se-art-paper"/><rect x="306" y="31" width="12" height="12" className="se-art-paper"/><rect x="137" y="176" width="12" height="12" className="se-art-paper"/>
    </g>}
    {kind === 'graphic' && <g stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
      <rect x="108" y="48" width="152" height="164" fill={`url(#${hatch})`}/>
      <rect x="128" y="34" width="152" height="164" className="se-art-paper"/>
      <circle cx="204" cy="96" r="34" className="se-art-red"/>
      <path d="M150 150h108M150 166h72"/>
      <path d="m274 70 48-28 16 28-48 28Z" className="se-art-paper"/>
      <path d="m274 70-18 28 34-0Z" className="se-art-ink"/>
      <circle cx="322" cy="146" r="18" className="se-art-paper"/>
      <circle cx="322" cy="182" r="18" className="se-art-red"/>
    </g>}
    {kind === 'web' && <g stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
      <rect x="86" y="54" width="224" height="148" rx="4" fill={`url(#${hatch})`}/>
      <rect x="100" y="40" width="224" height="148" rx="4" className="se-art-paper"/>
      <path d="M100 66h224M116 53h6m8 0h6m8 0h6"/>
      <rect x="118" y="82" width="108" height="44" className="se-art-red"/>
      <path d="M118 142h108M118 156h82M118 170h56"/>
      <rect x="266" y="88" width="76" height="122" rx="6" className="se-art-paper" strokeWidth="2.5"/>
      <path d="M266 106h76M282 122h44v26h-44Zm0 40h44m-44 14h32"/>
      <circle cx="304" cy="198" r="3" className="se-art-red"/>
    </g>}
    {kind === 'research' && <g stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <ellipse cx="222" cy="116" rx="104" ry="35" transform="rotate(-30 222 116)"/><ellipse cx="222" cy="116" rx="104" ry="35" transform="rotate(30 222 116)"/>
      <ellipse cx="222" cy="116" rx="35" ry="96"/><circle cx="222" cy="116" r="21" className="se-art-red"/>
      <circle cx="137" cy="166" r="7" className="se-art-ink"/><circle cx="310" cy="164" r="7" className="se-art-ink"/>
      <path d="M115 201q53-21 107 0 54-21 107 0v22q-54-21-107 0-54-21-107 0Z" className="se-art-paper"/>
      <path d="M222 201v22m-89-13q31-8 64 0m50 0q32-8 64 0"/>
    </g>}
  </svg>;
}

function EventCard({ event, onSelectEvent, isInCart, onAddToCart, onOpenCart }) {
  const visual = EDITORIAL[event.id] || {
    title: event.name.replaceAll('_', ' '),
    label: event.categoryLabel,
    art: 'terminal',
    theme: 'paper',
  };
  const theme = visual.theme || (['terminal', 'network', 'web'].includes(visual.art) ? 'ink' : ['code', 'research', 'graphic'].includes(visual.art) ? 'red' : 'paper');

  return (
    <article className={'se-card se-card--' + theme} aria-labelledby={'se-title-' + event.id}>
      <div className="se-card-art" aria-hidden="true">
        <ArenaArtwork kind={visual.art} id={event.id} />
      </div>
      <div className="se-card-body">
        <p className="se-card-format">{visual.label}</p>
        <h3 id={'se-title-' + event.id}>{visual.title}</h3>
      </div>
      <div className="se-card-actions">
        <button type="button" className="se-detail-button" aria-label={'View details for ' + visual.title} onClick={() => onSelectEvent(event)}>Details</button>
        <button
          type="button"
          className={`se-register-button${isInCart ? ' is-in-cart' : ''}`}
          aria-label={isInCart ? `View cart for ${visual.title}` : `Add ${visual.title} to cart`}
          onClick={() => (isInCart ? onOpenCart?.() : onAddToCart?.(event))}
        >
          {isInCart ? 'View Cart ✓' : 'Add to Cart'}
        </button>
      </div>
    </article>
  );
}

export default function EventDetails({ cartIds = [], onAddToCart, onOpenCart }) {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const closeDetails = useCallback(() => setSelectedEvent(null), []);
  const [category, setCategory] = useState('ALL');
  const [query, setQuery] = useState('');
  const tabsRef = useRef(null);

  useEffect(() => {
    const tabs = tabsRef.current;
    if (!tabs || typeof IntersectionObserver === 'undefined' ||
        !window.matchMedia('(max-width: 768px) and (prefers-reduced-motion: no-preference)').matches) return;

    tabs.classList.add('se-tabs-waiting');
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      tabs.classList.remove('se-tabs-waiting');
      tabs.classList.add('se-tabs-entered');
      observer.disconnect();
    }, { threshold: 0.15 });
    observer.observe(tabs);
    return () => {
      observer.disconnect();
      tabs.classList.remove('se-tabs-waiting', 'se-tabs-entered');
    };
  }, []);

  const searchTerm = query.trim().toLowerCase().replaceAll('_', ' ');
  const filtered = EVENTS_DATA.filter(event => {
    const haystack = [event.name, event.categoryLabel, event.shortDescription, ...(event.tracks || [])].join(' ').replaceAll('_', ' ').toLowerCase();
    return (category === 'ALL' || event.category === category) && haystack.includes(searchTerm);
  });

  return (
    <section id="events" className="ts-events-section shirom-events ts-section-dark" aria-labelledby="se-heading">
      <div className="se-backdrop" aria-hidden="true" />
      <div className="ts-container">
        <div className="ts-section-header-editorial ts-header-dark">
          <div className="ts-editorial-eyebrow">
            <span className="ts-red-dash" aria-hidden="true" />
            <span className="ts-eyebrow-text">03 // COMPETITIONS &amp; ARENAS · 競技一覧</span>
          </div>
          <div className="ts-editorial-title-row">
            <h2 id="se-heading" className="ts-editorial-main-title">
              THE <span className="ts-title-red">COMPETITIONS</span>
            </h2>
          </div>
        </div>

        <div className="se-toolbar">
          <div className="se-cat-tabs" ref={tabsRef} role="tablist" aria-label="Competition categories">
            {EVENT_CATEGORIES.map((item, index) => {
              const isActive = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`se-cat-tab${isActive ? ' is-active' : ''}`}
                  style={{ '--tab-index': index }}
                  onClick={(e) => {
                    setCategory(item.id);
                    const prefersReduced =
                      typeof window !== 'undefined' &&
                      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
                    e.currentTarget.scrollIntoView({
                      behavior: prefersReduced ? 'auto' : 'smooth',
                      inline: 'center',
                      block: 'nearest',
                    });
                  }}
                >
                  <span className="se-cat-num">{item.num}</span>
                  <span className="se-cat-label">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="se-search-wrap">
            <input
              aria-label="Search events"
              type="search"
              placeholder="Search events…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <p className="se-sr-only" role="status">{filtered.length} events found</p>
        {filtered.length ? (
          <div className="se-grid">
            {filtered.map(event => (
              <EventCard
                key={event.id}
                event={event}
                onSelectEvent={setSelectedEvent}
                isInCart={cartIds.includes(event.id)}
                onAddToCart={onAddToCart}
                onOpenCart={onOpenCart}
              />
            ))}
          </div>
        ) : (
          <div className="se-empty">
            <h3>No arenas found.</h3>
            <button type="button" onClick={() => { setCategory('ALL'); setQuery(''); }}>Show all arenas</button>
          </div>
        )}
      </div>
      {selectedEvent && (
        <ShiromEventDialog
          event={selectedEvent}
          onClose={closeDetails}
          isInCart={cartIds.includes(selectedEvent.id)}
          onAddToCart={onAddToCart}
          onOpenCart={() => {
            setSelectedEvent(null);
            onOpenCart?.();
          }}
        />
      )}
    </section>
  );
}
