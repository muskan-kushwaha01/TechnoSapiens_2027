/**
 * =========================================================================
 * TECHNOSAPIENS 2027 — INTERACTIVE JAPANESE MANGA-INSPIRED MEMORY BOOK DATA
 * AIEC @ Institute of Information Technology & Management (IITM)
 *
 * Centralized data source for the Interactive Memory Book gallery.
 * Structure:
 * - 4 Main Categories + Closing Ceremony Rewards (5 Chapters total):
 *     01. Event Highlights (Opening Ceremony & Inaugural Moments)
 *     02. Skills Show (Dashboard Competition, Lab Challenges & Performances)
 *     03. Fun Events (Techno Bid & Entertainment Activities)
 *     04. Gaming Arena (Valorant, BGMI & Esports Combat)
 *     05. Rewards (Closing Ceremony Rewards & Award Distribution)
 * - 13 Gallery Pages total (within 10–15 pages)
 * - Exactly 2 images per event entry page, displayed together in an aligned layout
 * - Zero duplicate images
 * =========================================================================
 */

export const GALLERY_CATEGORIES = [
  { id: 'all', label: 'ALL ARCHIVES', shortLabel: 'ALL', kanji: '全画集' },
  { id: 'event-highlights', label: 'EVENT HIGHLIGHTS', shortLabel: 'HIGHLIGHTS', number: '01', kanji: '開会式' },
  { id: 'skills-show', label: 'SKILLS SHOW', shortLabel: 'SKILLS SHOW', number: '02', kanji: '技術披露' },
  { id: 'fun-events', label: 'FUN EVENTS', shortLabel: 'FUN EVENTS', number: '03', kanji: '交流企画' },
  { id: 'gaming-arena', label: 'GAMING ARENA', shortLabel: 'GAMING ARENA', number: '04', kanji: '競技場' },
  { id: 'rewards', label: 'REWARDS', shortLabel: 'REWARDS', number: '05', kanji: '表彰式' }
];

export const MEMORY_BOOK_EVENTS = [
  {
    id: 'event-highlights',
    eventIndex: 1,
    categoryId: 'event-highlights',
    name: 'EVENT HIGHLIGHTS',
    shortName: '01. HIGHLIGHTS',
    shortTitle: 'HIGHLIGHTS',
    eventNumber: '01',
    pages: [
      {
        id: 'eh-page-1',
        title: 'OPENING CEREMONY & LAMP LIGHTING',
        subtitle: 'Ceremonial lamp lighting and dignitary welcome at IITM Main Auditorium',
        photos: [
          {
            id: 'eh-p1',
            title: 'INAUGURAL LAMP LIGHTING',
            caption: 'Dignitaries and faculty patrons lighting the ceremonial lamp to launch TechnoSapiens.',
            src: '/gallery/img19.jpg',
            placeholderTag: 'OPENING CEREMONY // LAMP LIGHTING'
          },
          {
            id: 'eh-p2',
            title: 'DIGNITARY WELCOME & FELICITATION',
            caption: 'Welcoming our esteemed keynote guest with a floral bouquet on the main stage.',
            src: '/gallery/img20.jpg',
            placeholderTag: 'OPENING CEREMONY // GUEST WELCOME'
          }
        ]
      },
      {
        id: 'eh-page-2',
        title: 'AUDITORIUM ASSEMBLY & KICKOFF',
        subtitle: 'Packed auditorium sessions and opening moments of the festival',
        photos: [
          {
            id: 'eh-p3',
            title: 'OPENING AUDITORIUM ASSEMBLY',
            caption: 'Students, participants, and organizers gathered in the Main Auditorium for the kickoff.',
            src: '/gallery/img21.jpg',
            placeholderTag: 'EVENT HIGHLIGHTS // AUDITORIUM'
          },
          {
            id: 'eh-p4',
            title: 'INAUGURAL KEYNOTE ADDRESS',
            caption: 'Opening ceremony address from the IITM podium welcoming participating teams.',
            src: '/gallery/img27.jpg',
            placeholderTag: 'EVENT HIGHLIGHTS // KEYNOTE STAGE'
          }
        ]
      }
    ]
  },
  {
    id: 'skills-show',
    eventIndex: 2,
    categoryId: 'skills-show',
    name: 'SKILLS SHOW',
    shortName: '02. SKILLS SHOW',
    shortTitle: 'SKILL SHOW',
    eventNumber: '02',
    pages: [
      {
        id: 'ss-page-1',
        title: 'DASHBOARD MAKING SHOWDOWN',
        subtitle: 'Data storytelling and analytical dashboard architecture challenge',
        photos: [
          {
            id: 'ss-p1',
            title: 'DASHBOARD SKILL SHOWCASE',
            caption: 'Competitors crafting interactive analytics dashboards under live tournament clocks.',
            src: '/gallery/img7.jpeg',
            placeholderTag: 'SKILLS SHOW // DASHBOARD ARENA'
          },
          {
            id: 'ss-p2',
            title: 'LIVE ANALYTICS ARCHITECTURE',
            caption: 'High-precision data modeling and visual metric engineering in action.',
            src: '/gallery/img8.jpeg',
            placeholderTag: 'SKILLS SHOW // DATA MODELING'
          }
        ]
      },
      {
        id: 'ss-page-3',
        title: 'WEB FORGE & LAB SHOWDOWN',
        subtitle: 'Live coding collaboration, mentoring, and team problem solving',
        photos: [
          {
            id: 'ss-p5',
            title: 'LAB PARTICIPANTS & MENTORS',
            caption: 'Student competitors and faculty mentors gathered inside the IITM computing lab.',
            src: '/gallery/img30.jpg',
            placeholderTag: 'SKILLS SHOW // LAB GROUP'
          },
          {
            id: 'ss-p6',
            title: 'LIVE CODING & COLLABORATION',
            caption: 'Teams brainstorming and debugging solutions during the live lab round.',
            src: '/gallery/img31.jpg',
            placeholderTag: 'SKILLS SHOW // LAB COLLABORATION'
          }
        ]
      },
      {
        id: 'ss-page-4',
        title: 'COMPUTING LAB & STAGE PERFORMANCE',
        subtitle: 'Hands-on technical rounds and classical stage performance showcase',
        photos: [
          {
            id: 'ss-p7',
            title: 'COMPUTING LAB TECHNICAL ROUND',
            caption: 'Participants competing inside the IITM computing lab under faculty mentorship.',
            src: '/gallery/img22.jpg',
            placeholderTag: 'SKILLS SHOW // LAB ROUND'
          },
          {
            id: 'ss-p8',
            title: 'CLASSICAL STAGE PERFORMANCE',
            caption: 'Graceful Bharatanatyam classical dance performance on the TechnoSapiens main stage.',
            src: '/gallery/img23.jpg',
            placeholderTag: 'SKILLS SHOW // STAGE PERFORMANCE'
          }
        ]
      }
    ]
  },
  {
    id: 'fun-events',
    eventIndex: 3,
    categoryId: 'fun-events',
    name: 'FUN EVENTS',
    shortName: '03. FUN EVENTS',
    shortTitle: 'FUN EVENTS',
    eventNumber: '03',
    pages: [
      {
        id: 'fe-page-1',
        title: 'TECHNO BID & STAGE CHALLENGES',
        subtitle: 'Live bidding wars, rapid-fire auctions, and energetic stage hosting',
        photos: [
          {
            id: 'fe-p1',
            title: 'TECHNO BID LIVE AUCTION',
            caption: 'Stage anchors leading the high-energy Techno Bid auction with mics and gavel.',
            src: '/gallery/img24.jpg',
            placeholderTag: 'FUN EVENTS // TECHNO BID'
          },
          {
            id: 'fe-p3',
            title: 'PARTICIPANT MOMENTS',
            caption: 'Participants during the festival.',
            src: '/gallery/dsc06715.jpg',
            placeholderTag: 'FUN EVENTS // PARTICIPANTS'
          }
        ]
      }
    ]
  },
  {
    id: 'gaming-arena',
    eventIndex: 4,
    categoryId: 'gaming-arena',
    name: 'GAMING ARENA',
    shortName: '04. GAMING ARENA',
    shortTitle: 'ARENA',
    eventNumber: '04',
    pages: [
      {
        id: 'ga-page-1',
        title: 'VALORANT & BGMI ARENA',
        subtitle: 'Opening esports clash and tactical LAN combat across the Gaming Arena',
        photos: [
          {
            id: 'ga-p1',
            title: 'VALORANT & BGMI ARENA',
            caption: 'An arena full of competitive esports action and tactical team play.',
            src: '/gallery/img1.jpeg',
            placeholderTag: 'GAMING ARENA // VALORANT & BGMI'
          },
          {
            id: 'ga-p2',
            title: 'VALORANT MATCH COMBAT',
            caption: 'An intense LAN environment filled with coordinated Valorant rounds.',
            src: '/gallery/img2.jpeg',
            placeholderTag: 'GAMING ARENA // VALORANT COMBAT'
          }
        ]
      },
      {
        id: 'ga-page-2',
        title: 'PRE-MATCH PREP & CLUTCH PLAY',
        subtitle: 'Warmup drills, squad comms, and adrenaline-charged BGMI engagements',
        photos: [
          {
            id: 'ga-p3',
            title: 'BEFORE MATCH PREPS',
            caption: 'Squad warmups, peripheral checks, and strategy calls before the final fight.',
            src: '/gallery/img3.jpeg',
            placeholderTag: 'GAMING ARENA // MATCH PREP'
          },
          {
            id: 'ga-p4',
            title: 'IN-MATCH INTENSE MOMENTS',
            caption: 'High-stakes final circle engagements during the BGMI tournament.',
            src: '/gallery/img4.jpeg',
            placeholderTag: 'GAMING ARENA // BGMI ACTION'
          }
        ]
      },
      {
        id: 'ga-page-3',
        title: 'PEAK FOCUS & VICTORY JOY',
        subtitle: 'Locked-in concentration and unforgettable post-match celebrations',
        photos: [
          {
            id: 'ga-p5',
            title: 'HIGH FOCUS LOCK-IN',
            caption: 'Unwavering concentration and split-second reflexes in decisive rounds.',
            src: '/gallery/img5.jpeg',
            placeholderTag: 'GAMING ARENA // HIGH FOCUS'
          },
          {
            id: 'ga-p6',
            title: 'AFTER WIN HAPPINESS',
            caption: 'Pure celebration and team spirit right after securing the arena victory.',
            src: '/gallery/img6.jpeg',
            placeholderTag: 'GAMING ARENA // VICTORY JOY'
          }
        ]
      }
    ]
  },
  {
    id: 'rewards',
    eventIndex: 5,
    categoryId: 'rewards',
    name: 'CLOSING CEREMONY & REWARDS',
    shortName: '05. REWARDS',
    shortTitle: 'REWARDS',
    eventNumber: '05',
    pages: [
      {
        id: 'rw-page-1',
        title: 'CLOSING CEREMONY REWARDS',
        subtitle: 'Official winner announcements and Closing Ceremony stage felicitations',
        photos: [
          {
            id: 'rw-p1',
            title: 'FACULTY APPRECIATION CEREMONY',
            caption: 'Presenting Certificates of Appreciation to faculty coordinators on the Closing Ceremony stage.',
            src: '/gallery/img29.jpg',
            placeholderTag: 'REWARDS // FACULTY APPRECIATION'
          },
          {
            id: 'rw-p2',
            title: 'HEAD COUNCIL AWARD PRESENTATION',
            caption: 'Student council leads presiding over the Closing Ceremony award distribution.',
            src: '/gallery/img14.jpeg',
            placeholderTag: 'REWARDS // HEAD COUNCIL'
          }
        ]
      },
      {
        id: 'rw-page-2',
        title: 'TROPHY & CERTIFICATE DISTRIBUTION',
        subtitle: 'Honoring competition winners on the Closing Ceremony stage',
        photos: [
          {
            id: 'rw-p3',
            title: 'CHAMPION TROPHY & CERTIFICATE',
            caption: 'Presenting the winner trophy and certificate of achievement with faculty leadership.',
            src: '/gallery/img25.jpg',
            placeholderTag: 'REWARDS // TROPHY PRESENTATION'
          },
          {
            id: 'rw-p4',
            title: 'WINNERS & MERIT AWARDEES',
            caption: 'Tournament winners holding trophies alongside faculty coordinators on stage.',
            src: '/gallery/img26.jpg',
            placeholderTag: 'REWARDS // AWARDEES ON STAGE'
          }
        ]
      },
      {
        id: 'rw-page-3',
        title: 'FACULTY & TECH TEAM HONORS',
        subtitle: 'Award distribution with faculty patrons and technical track heads',
        photos: [
          {
            id: 'rw-p5',
            title: 'FACULTY PATRON FELICITATION',
            caption: 'Faculty heads presenting shields, trophies, and merit certificates to winners.',
            src: '/gallery/img15.jpeg',
            placeholderTag: 'REWARDS // FACULTY HONORS'
          },
          {
            id: 'rw-p6',
            title: 'TECH TEAM HEADS RECOGNITION',
            caption: 'Honoring the technical leads who powered every arena and competition.',
            src: '/gallery/img16.jpeg',
            placeholderTag: 'REWARDS // TECH TEAM HEADS'
          }
        ]
      },
      {
        id: 'rw-page-4',
        title: 'CORE TEAM & GRAND FINALE',
        subtitle: 'Core organizing team honors and Closing Ceremony group photograph',
        photos: [
          {
            id: 'rw-p7',
            title: 'CORE TEAM RECOGNITION',
            caption: 'Core student organizers honored with trophies and Certificates of Appreciation alongside faculty leadership.',
            src: '/gallery/img28.jpg',
            placeholderTag: 'REWARDS // CORE TEAM FINALE'
          },
          {
            id: 'rw-p8',
            title: 'CLOSING CEREMONY GROUP PHOTOGRAPH',
            caption: 'Commemorative Closing Ceremony portrait with winners, faculty, and AIEC crew.',
            src: '/gallery/img18.jpeg',
            placeholderTag: 'REWARDS // GRAND FINALE'
          }
        ]
      }
    ]
  }
];

export const GALLERY_ITEMS = [];
