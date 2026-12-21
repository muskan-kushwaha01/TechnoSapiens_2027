// TECHNOSAPIENS 2027 // AIEC at Institute of Information Technology & Management (IITM)
// Official Event Data, Schedule, Competition Rules, and Specifications

export const EVENT_META = {
  name: "TECHNOSAPIENS",
  edition: "2027",
  tagline: "THE FUTURE IS LOADING.",
  subtitle: "NATIONAL DIGITAL FUTURISM TECHNOLOGY SUMMIT",
  organizer: "Artificial Intelligence & Electronics Club (AIEC)",
  institution: "Institute of Information Technology & Management (IITM)",
  affiliation: "Affiliated to GGSIP University, New Delhi",
  dates: "FEBRUARY 2-3, 2027",
  venue: "IITM Campus, Institutional Area, D-Block, Janakpuri, New Delhi - 110058",
  contactEmail: "aiec@iitmipu.ac.in",
  contactPhone: "+91 (011) 2852-0882 / 2852-0883",
  totalPrizePool: "INR 4,10,000",
  participationScale: "1,200+ Competitors // 45+ Institutions",
  systemVersion: "SYS_BUILD_2027.01_REL",
};

// Homepage countdown target.
// Event date: 2 February 2027 (Asia/Kolkata timezone: +05:30).
// Adjust `targetISO` if the date or time changes — update here in one place.
export const EVENT_COUNTDOWN = {
  targetISO: "2027-02-02T09:00:00+05:30",
  endISO: "2027-02-03T18:00:00+05:30",
  year: 2027,
  dateLabel: "02 FEB 2027",
  locationLine: "AIEC @ IITM JANAKPURI — NEW DELHI",
};

export const EVENT_CATEGORIES = [
  { id: "ALL", num: "01", label: "ALL ARENAS" },
  { id: "HACKATHON", num: "02", label: "HACKATHON" },
  { id: "ROBOTICS", num: "03", label: "ROBOTICS & AI" },
  { id: "DESIGN", num: "04", label: "UI/UX" },
  { id: "RESEARCH", num: "05", label: "RESEARCH" },
];

export const EVENTS_DATA = [
  {
    id: "cyber-forge",
    code: "EVENT_01",
    name: "CYBER_FORGE",
    category: "HACKATHON",
    categoryLabel: "36-Hour Autonomous Hackathon",
    tagline: "Build Next-Generation Autonomous Systems & Edge AI",
    date: "FEBRUARY 2-3, 2027",
    time: "09:00 AM (36H CONTINUOUS)",
    location: "Innovation Hub & Computing Lab 4, IITM",
    prize: "INR 1,50,000",
    teamSize: "2 - 4 Engineers",
    eligibility: "Undergraduate / Postgraduate Engineering, Computer Science, and Tech students with valid institutional ID.",
    status: "REGISTRATION OPEN",
    seatsRemaining: "18 / 60 Teams",
    shortDescription: "A flagship 36-hour physical hackathon challenging developers to architect edge-intelligent software, autonomous agents, and next-era hardware-software bridges.",
    layoutType: "horizontal-strip",
    tracks: [
      "Autonomous Agent Swarms & Decision Engines",
      "Edge Machine Learning & Low-Power Hardware",
      "Decentralized Data Protocols & Zero-Knowledge Systems",
      "Assistive Technologies & Neural Interfaces"
    ],
    rules: [
      "All codebases must be initialized from scratch at the commencement of the official hackathon timer.",
      "Use of open-source frameworks and public APIs is permitted; foundational core logic must be created during the event.",
      "Mandatory git commit check-in every 6 hours with automated integrity checks.",
      "Hardware sandbox gear provided by AIEC (Microcontrollers, Sensor Arrays, LoRa Modules) upon request.",
      "Final jury evaluation comprises a 5-minute technical presentation followed by a 3-minute live execution demonstration."
    ],
    prizesBreakdown: [
      { position: "1st Place (Grand Champion)", amount: "INR 75,000", perk: "AIEC Incubation Track + Hardware Grant" },
      { position: "2nd Place (Runner Up)", amount: "INR 45,000", perk: "Cloud Computing Credits + Tool Subscriptions" },
      { position: "3rd Place (Innovator Award)", amount: "INR 30,000", perk: "IITM Innovation Trophy + Merit Citation" }
    ]},
  {
    id: "neural-botics",
    code: "EVENT_02",
    name: "NEURAL_BOTICS",
    category: "ROBOTICS",
    categoryLabel: "Autonomous Robotics & Embedded Arena",
    tagline: "High-Precision Embedded Vision & Autonomous Arena Navigation",
    date: "FEBRUARY 2, 2027",
    time: "11:30 AM - 05:00 PM",
    location: "IITM Central Multipurpose Arena",
    prize: "INR 75,000",
    teamSize: "1 - 3 Roboticists",
    eligibility: "Open to all enrolled university students with verified student identification.",
    status: "REGISTRATION OPEN",
    seatsRemaining: "12 / 40 Teams",
    shortDescription: "An intensive physical robotics combat and obstacle navigation arena where custom-built rovers must solve dynamic mazes and neural obstacle fields using onboard computer vision.",
    layoutType: "mechanical-panel",
    tracks: [
      "Vision-guided Autonomous Maze Navigation",
      "Micromouse High-Speed Algorithmic Traversal",
      "Robotic Dexterity & Precise Object Manipulation"
    ],
    rules: [
      "Maximum physical chassis dimensions: 30cm x 30cm x 30cm; maximum weight limit: 3.5 kg.",
      "Bots must operate strictly autonomously; no RF or wireless remote teleoperation permitted once the run starts.",
      "Time penalty applied for boundary breaches or manual reset interventions (max 2 resets allowed).",
      "All sensory systems must be onboard; off-board compute tethering is strictly forbidden."
    ],
    prizesBreakdown: [
      { position: "Arena Winner", amount: "INR 40,000", perk: "Embedded Development Board Kit" },
      { position: "1st Runner Up", amount: "INR 22,000", perk: "Hardware Sensor Kit + Certificate" },
      { position: "Best Autonomous Algorithm", amount: "INR 13,000", perk: "Special Technical Commendation" }
    ]},
  {
    id: "algo-storm",
    code: "EVENT_03",
    name: "ALGO_STORM",
    category: "RESEARCH",
    categoryLabel: "Speed Algorithmic & Cryptographic Clash",
    tagline: "Ultra-Fast Data Structures, Graph Theory & Micro-Optimizations",
    date: "FEBRUARY 2, 2027",
    time: "02:00 PM - 05:30 PM",
    location: "IITM High Performance Computing Labs 1 & 2",
    prize: "INR 50,000",
    teamSize: "Individual Competitor",
    eligibility: "All undergraduate students possessing proficiency in C++, Java, Python 3, or Rust.",
    status: "REGISTRATION OPEN",
    seatsRemaining: "24 / 100 Seats",
    shortDescription: "A high-octane 3-hour speed algorithmic tournament testing theoretical data structure mastery, quantum-resistant cryptanalysis, and microsecond optimization.",
    layoutType: "asymmetric-deck",
    tracks: [
      "Round 01: Rapid Code Sprint (8 Problems, 60 Mins)",
      "Round 02: Hardcore Graph & DP Duel (4 Problems, 75 Mins)",
      "Round 03: Cryptographic Cipher Breaker (2 Problems, 45 Mins)"
    ],
    rules: [
      "Permitted programming languages: C++20, Java 17, Python 3.11, Rust 1.75.",
      "Execution time limit: 1.0s per test case (2.0s for Python); Memory limit: 256MB.",
      "Strict zero-tolerance policy on plagiarism; automated AST code similarity matrix executed post-round.",
      "Ties broken by instantaneous submission timestamp and penalty minutes."
    ],
    prizesBreakdown: [
      { position: "Grand Grandmaster", amount: "INR 25,000", perk: "IITM Gold Trophy + Mechanical Keyboard" },
      { position: "Master Coder", amount: "INR 15,000", perk: "Silver Trophy + Tech Goodies" },
      { position: "Fastest Submitter", amount: "INR 10,000", perk: "Speed Excellence Plaque" }
    ]},
  {
    id: "web3-matrix",
    code: "EVENT_04",
    name: "WEB3_MATRIX",
    category: "HACKATHON",
    categoryLabel: "Decentralized Protocols & Security Audit",
    tagline: "Smart Contract Vulnerability Hunting & Consensus Engineering",
    date: "FEBRUARY 3, 2027",
    time: "10:00 AM - 03:00 PM",
    location: "IITM Seminar Hall A",
    prize: "INR 60,000",
    teamSize: "1 - 3 Developers",
    eligibility: "Web3 researchers, Solidity / Rust developers, and cyber security enthusiasts.",
    status: "REGISTRATION OPEN",
    seatsRemaining: "15 / 50 Teams",
    shortDescription: "A specialized decentralized system challenge featuring live smart contract vulnerability auditing (Capture-The-Flag style) and zero-knowledge protocol design.",
    layoutType: "layered-module",
    tracks: [
      "Smart Contract Re-entrancy & Logic Exploit Capture",
      "Zero-Knowledge Rollup Circuit Design",
      "Decentralized Storage & P2P Networking Optimization"
    ],
    rules: [
      "Testnet infrastructure provided; teams must identify vulnerabilities and submit signed cryptographic proof of exploit.",
      "Live leaderboard updated in real-time on the TechnoSapiens central telemetry board.",
      "Exploits must be documented with root-cause analysis and proposed patch remediations."
    ],
    prizesBreakdown: [
      { position: "Top Security Auditor", amount: "INR 30,000", perk: "Protocol Security Bounty Certificate" },
      { position: "ZK Circuit Master", amount: "INR 20,000", perk: "Web3 Ecosystem Grants Priority" },
      { position: "3rd Place", amount: "INR 10,000", perk: "Certificate of Excellence" }
    ]},
  {
    id: "pixel-craft",
    code: "EVENT_05",
    name: "PIXEL_CRAFT",
    category: "DESIGN",
    categoryLabel: "Y2K Interface & Physical Product Design Arena",
    tagline: "Authentic Hardware-Inspired UX, Tactile Interfaces & Digital Design",
    date: "FEBRUARY 3, 2027",
    time: "10:30 AM - 02:30 PM",
    location: "Design & Multimedia Studio, IITM",
    prize: "INR 40,000",
    teamSize: "1 - 2 Designers",
    eligibility: "Product designers, UI/UX engineers, and digital artists.",
    status: "REGISTRATION OPEN",
    seatsRemaining: "10 / 30 Teams",
    shortDescription: "A real-time design sprint challenging creators to architect futuristic hardware interfaces, cockpit instrument clusters, and early-2000s cyber aesthetics using modern design systems.",
    layoutType: "editorial-viewport",
    tracks: [
      "Futuristic Cyber-Physical Cockpit HUD",
      "Next-Gen Consumer Audio Player & OS UI",
      "Tactile Synthesizer Hardware & Software Interface"
    ],
    rules: [
      "Design assets must be crafted live during the 4-hour sprint window using Figma, Blender, Spline, or SVG/CSS.",
      "Design systems must include complete token sets, interactive click-through prototypes, and micro-interaction states.",
      "Evaluation based on aesthetic authenticity, functional accessibility, tactile feedback simulation, and typography hierarchy."
    ],
    prizesBreakdown: [
      { position: "Design Champion", amount: "INR 22,000", perk: "1-Year Creative Tool Subscription + Trophy" },
      { position: "UX Excellence Award", amount: "INR 12,000", perk: "Industrial Design Book Set" },
      { position: "Best Micro-Interactions", amount: "INR 6,000", perk: "Certificate of Distinction" }
    ]},
  {
    id: "cyber-quest",
    code: "EVENT_06",
    name: "CYBER_QUEST",
    category: "RESEARCH",
    categoryLabel: "National Tech Quiz & Research Paper Symposium",
    tagline: "Computing History, Quantum Paradigms & Future Computing Research",
    date: "FEBRUARY 3, 2027",
    time: "01:00 PM - 04:30 PM",
    location: "IITM Main Auditorium",
    prize: "INR 35,000",
    teamSize: "2 Researchers / Quizzers",
    eligibility: "Open to all students with interest in deep technology, compute history, and computational research.",
    status: "REGISTRATION OPEN",
    seatsRemaining: "20 / 60 Teams",
    shortDescription: "A dual-stage academic event featuring an exhilarating rapid-fire technology quiz on computing history followed by peer-reviewed presentations on emerging computing frontiers.",
    layoutType: "dual-deck",
    tracks: [
      "Hardware Architecture & Evolution (1970 - 2027)",
      "Neuromorphic Computing & Silicon Photonics",
      "Quantum Information Theory & Post-Silicon Computing"
    ],
    rules: [
      "Stage 1: 30-minute written elimination round testing deep tech history, semiconductor trivia, and algorithmic riddles.",
      "Stage 2: Top 6 teams qualify for the live buzzer stage with audio-visual hardware identification rounds.",
      "Paper track: 8-minute slide deck presentation followed by 4 minutes of faculty jury cross-examination."
    ],
    prizesBreakdown: [
      { position: "1st Place (Quiz & Paper)", amount: "INR 20,000", perk: "Journal Publication Recommendation + Trophy" },
      { position: "2nd Place", amount: "INR 10,000", perk: "IITM Silver Shield + Book Voucher" },
      { position: "3rd Place", amount: "INR 5,000", perk: "Certificate of Merit" }
    ]},
  {
    id: "stack-sprint",
    code: "EVENT_07",
    name: "STACK_SPRINT",
    category: "HACKATHON",
    categoryLabel: "24-Hour Full-Stack & Cloud Hackathon",
    tagline: "Rapid Product Prototyping, Scalable APIs & Cloud Deployment",
    date: "FEBRUARY 2-3, 2027",
    time: "12:00 PM (24H SPRINT)",
    location: "Innovation Hub & Lab 2, IITM",
    prize: "INR 55,000",
    teamSize: "2 - 4 Developers",
    eligibility: "Undergraduate & postgraduate engineering and computer application students.",
    status: "REGISTRATION OPEN",
    seatsRemaining: "16 / 45 Teams",
    shortDescription: "Ship a production-grade full-stack web or mobile platform in 24 hours with live API integration, resilient cloud deployment, and real-time product demos.",
    layoutType: "horizontal-strip",
    tracks: [
      "FinTech & Instant Campus Payments",
      "Developer Tooling & Workflow Automation",
      "Sustainable Smart Campus Platforms"
    ],
    rules: [
      "All application code and cloud templates must be committed during the sprint window.",
      "Apps must be deployed to a live accessible endpoint prior to final jury review.",
      "Teams present a 4-minute live walkthrough plus architecture Q&A."
    ],
    prizesBreakdown: [
      { position: "1st Place", amount: "INR 30,000", perk: "Cloud Hosting Credits + Trophy" },
      { position: "2nd Place", amount: "INR 15,000", perk: "Developer Pro Licenses" },
      { position: "Best UI Polish", amount: "INR 10,000", perk: "Merit Citation" }
    ]
  },
  {
    id: "mecha-clash",
    code: "EVENT_08",
    name: "MECHA_CLASH",
    category: "ROBOTICS",
    categoryLabel: "Autonomous Robo-Sumo & Combat Arena",
    tagline: "High-Torque Mechatronics, Sensor Fusion & Arena Combat",
    date: "FEBRUARY 2, 2027",
    time: "01:30 PM - 06:00 PM",
    location: "IITM Outdoor Robotics Ring",
    prize: "INR 50,000",
    teamSize: "2 - 4 Builders",
    eligibility: "Open to all university robotics clubs and hardware engineering teams.",
    status: "REGISTRATION OPEN",
    seatsRemaining: "10 / 32 Teams",
    shortDescription: "Head-to-head autonomous and sensor-driven robo-sumo battles inside a reinforced circular dohyo testing mechanical torque, traction, and edge-detection reflexes.",
    layoutType: "mechanical-panel",
    tracks: [
      "3kg Autonomous Dohyo Sumo",
      "Line-Edge Reflex & Push-Out Rounds",
      "Knockout Championship Bracket"
    ],
    rules: [
      "Maximum bot footprint: 25cm x 25cm; strict weight cap of 3.0 kg.",
      "No projectile, flame, liquid, or arena-damaging mechanisms permitted.",
      "Matches run best-of-three 90-second bouts."
    ],
    prizesBreakdown: [
      { position: "Arena Champion", amount: "INR 28,000", perk: "Motor Driver & LiPo Pack Kit" },
      { position: "Runner Up", amount: "INR 14,000", perk: "Robotics Tooling Kit" },
      { position: "Best Chassis Engineering", amount: "INR 8,000", perk: "Engineering Excellence Medal" }
    ]
  },
  {
    id: "vision-genai",
    code: "EVENT_09",
    name: "VISION_GENAI",
    category: "ROBOTICS",
    categoryLabel: "Applied Computer Vision & AI Agents",
    tagline: "Real-Time Multimodal Inference & Autonomous Reasoning",
    date: "FEBRUARY 3, 2027",
    time: "10:00 AM - 03:30 PM",
    location: "AI & Neural Compute Lab, IITM",
    prize: "INR 45,000",
    teamSize: "1 - 3 Engineers",
    eligibility: "Students experienced with Python, PyTorch, OpenCV, or multimodal agent frameworks.",
    status: "REGISTRATION OPEN",
    seatsRemaining: "14 / 40 Teams",
    shortDescription: "Build low-latency computer vision pipelines and tool-calling AI agents capable of solving live visual inspection, OCR, and multimodal reasoning benchmarks.",
    layoutType: "layered-module",
    tracks: [
      "Real-Time Edge Object & Defect Detection",
      "Multimodal Document & Visual QA Agents",
      "Latency-Constrained Quantized Model Optimization"
    ],
    rules: [
      "Models must run locally or via approved evaluation sandboxes within strict latency caps.",
      "Pretrained open-weights models are allowed; fine-tuning scripts must be reproducible.",
      "Judged on accuracy (F1), inference throughput (FPS), and agent reliability."
    ],
    prizesBreakdown: [
      { position: "1st Place", amount: "INR 24,000", perk: "GPU Compute Grant + Trophy" },
      { position: "2nd Place", amount: "INR 14,000", perk: "AI Research Fellowship Pass" },
      { position: "Fastest Edge Model", amount: "INR 7,000", perk: "Merit Certificate" }
    ]
  },
  {
    id: "graphic-forge",
    code: "EVENT_10",
    name: "GRAPHIC_FORGE",
    category: "DESIGN",
    categoryLabel: "Graphic Design & Brand Identity Arena",
    tagline: "Visual Storytelling, Editorial Typography & Brand Systems",
    date: "FEBRUARY 2, 2027",
    time: "11:00 AM - 02:30 PM",
    location: "Creative Media Lab, IITM",
    prize: "INR 30,000",
    teamSize: "Individual or Duo (1 - 2)",
    eligibility: "Graphic designers, illustrators, and creative technologists with valid student ID.",
    status: "REGISTRATION OPEN",
    seatsRemaining: "18 / 45 Entries",
    shortDescription: "A high-energy graphic design showdown crafting bold festival posters, vector emblems, brand guidelines, and print-ready campaign visuals under a live creative brief.",
    layoutType: "editorial-viewport",
    tracks: [
      "Editorial Poster & Typography Composition",
      "Brand Identity & Logo Emblem System",
      "Social Campaign Key Visual Suite"
    ],
    rules: [
      "Prompts and brand briefs are revealed at the start of the 3.5-hour session.",
      "Permitted tools: Illustrator, Photoshop, Figma, Affinity, or Inkscape.",
      "All final vector and print-ready exports must be original work created on-site."
    ],
    prizesBreakdown: [
      { position: "Best Visual Identity", amount: "INR 16,000", perk: "Drawing Tablet + Trophy" },
      { position: "1st Runner Up", amount: "INR 9,000", perk: "Creative Cloud Voucher" },
      { position: "Typography Distinction", amount: "INR 5,000", perk: "Certificate of Merit" }
    ]
  },
  {
    id: "web-canvas",
    code: "EVENT_11",
    name: "WEB_CANVAS",
    category: "DESIGN",
    categoryLabel: "Web Design & Interactive Frontend Craft",
    tagline: "Responsive Web Layouts, Motion Systems & Accessible UI",
    date: "FEBRUARY 3, 2027",
    time: "11:00 AM - 03:00 PM",
    location: "Web & Multimedia Studio, IITM",
    prize: "INR 35,000",
    teamSize: "1 - 2 Designers / Devs",
    eligibility: "Web designers and frontend engineers fluent in Figma, HTML/CSS, and interactive UI.",
    status: "REGISTRATION OPEN",
    seatsRemaining: "12 / 40 Teams",
    shortDescription: "Design and ship a visually striking, fully responsive web experience combining editorial layout grids, fluid micro-interactions, and mobile-first usability.",
    layoutType: "editorial-viewport",
    tracks: [
      "Responsive Landing Page & Grid Architecture",
      "Interactive Motion & Micro-Interaction Craft",
      "Accessible Component & Theme Systems"
    ],
    rules: [
      "Submissions must be responsive across desktop (1440px) and mobile (375px) viewports.",
      "Both Figma interactive prototypes and live HTML/CSS/React builds are accepted.",
      "Evaluated on visual hierarchy, responsiveness, accessibility, and craft."
    ],
    prizesBreakdown: [
      { position: "Web Design Champion", amount: "INR 18,000", perk: "Pro Design Subscription + Trophy" },
      { position: "Best Mobile Experience", amount: "INR 11,000", perk: "Frontend Toolkit Bundle" },
      { position: "Best Motion Craft", amount: "INR 6,000", perk: "Certificate of Excellence" }
    ]
  },
  {
    id: "quantum-symposium",
    code: "EVENT_12",
    name: "QUANTUM_SYMPOSIUM",
    category: "RESEARCH",
    categoryLabel: "Deep-Tech Research & Whitepaper Pitch",
    tagline: "Peer-Reviewed Technical Papers, AI Ethics & Next-Gen Systems",
    date: "FEBRUARY 3, 2027",
    time: "09:30 AM - 01:00 PM",
    location: "Seminar Hall C, IITM",
    prize: "INR 32,000",
    teamSize: "1 - 3 Researchers",
    eligibility: "Undergraduate & postgraduate researchers presenting original technical papers or surveys.",
    status: "REGISTRATION OPEN",
    seatsRemaining: "15 / 35 Teams",
    shortDescription: "Present peer-reviewed research papers, experimental benchmarks, and architectural whitepapers spanning quantum computing, trustworthy AI, and green silicon before faculty and industry panels.",
    layoutType: "dual-deck",
    tracks: [
      "Post-Quantum Cryptography & Network Security",
      "Explainable & Energy-Efficient AI Systems",
      "RISC-V & Sustainable Hardware Architectures"
    ],
    rules: [
      "Papers must follow IEEE two-column formatting (max 6 pages) with <15% similarity index.",
      "Each team gets 10 minutes to present followed by 5 minutes of technical defense.",
      "Selected papers receive proceedings publication endorsement."
    ],
    prizesBreakdown: [
      { position: "Best Research Paper", amount: "INR 18,000", perk: "Proceedings Publication + Shield" },
      { position: "Best Technical Defense", amount: "INR 9,000", perk: "Research Grant Citation" },
      { position: "Rising Researcher", amount: "INR 5,000", perk: "Certificate of Merit" }
    ]
  }
];

export const SCHEDULE_DATA = [
  {
    day: "DAY_01",
    date: "Tuesday, February 2, 2027",
    tagline: "Inaugural Keynote, Hackathon Kickoff & Main Arena Qualifiers",
    items: [
      {
        slot: "01",
        time: "09:00 AM - 09:30 AM",
        title: "Attendee Registration & Check-In",
        location: "IITM Reception & Foyer",
        type: "ADMIN",
        description: "Badge issuance, QR check-in, and distribution of participant kits at the IITM reception desk."
      },
      {
        slot: "02",
        time: "09:30 AM - 10:30 AM",
        title: "Inaugural Ceremony & Opening Keynote",
        location: "Main Auditorium",
        type: "CEREMONY",
        description: "Welcome address by the Director of IITM and opening keynote on autonomous systems and applied engineering."
      },
      {
        slot: "03",
        time: "11:00 AM",
        title: "Cyber Forge 36-Hour Hackathon Kickoff",
        location: "Computing Lab 4 & Innovation Hub",
        type: "HACKATHON",
        description: "Problem statement unveiling, mentor allocation, sandbox access provisioning, and hackathon clock initialization."
      },
      {
        slot: "04",
        time: "11:00 AM - 01:00 PM",
        title: "Neural Botics: Autonomous Arena Qualifiers",
        location: "Central Multipurpose Arena",
        type: "ARENA",
        description: "Chassis parameter verification, obstacle course calibration runs, and preliminary head-to-head bot trials."
      },
      {
        slot: "05",
        time: "01:00 PM - 03:00 PM",
        title: "Algo Storm: Speed Algorithmic Tournament",
        location: "High Performance Computing Lab 1",
        type: "COMPETITION",
        description: "Intense 3-round competitive programming clash covering dynamic programming, graph theory, and cryptographic puzzles."
      },
      {
        slot: "06",
        time: "03:00 PM - 04:00 PM",
        title: "AIEC Tech Talk: Hardware Acceleration in 2027",
        location: "Seminar Hall B",
        type: "WORKSHOP",
        description: "Interactive session by industry pioneers on edge silicon, FPGA compilation, and custom RISC-V compute accelerators."
      },
      {
        slot: "07",
        time: "04:00 PM - 04:30 PM",
        title: "Hackathon Build Session & Day-End Checkpoint",
        location: "Innovation Hub (24/7 Access)",
        type: "HACKATHON",
        description: "A final build sprint, mentor feedback, and repository integrity checkpoint before the day concludes."
      }
    ]
  },
  {
    day: "DAY_02",
    date: "Wednesday, February 3, 2027",
    tagline: "Design Sprints, Protocol Audits, Jury Expo & Felicitation",
    items: [
      {
        slot: "08",
        time: "09:00 AM - 09:30 AM",
        title: "Day 02 Check-In & Morning Breakfast",
        location: "IITM Cafeteria Deck",
        type: "ADMIN",
        description: "Participant nourishment, morning system state verification, and mentor check-in desk."
      },
      {
        slot: "09",
        time: "09:30 AM - 11:30 AM",
        title: "Web3 Matrix: Smart Contract Audit Challenge",
        location: "Seminar Hall A",
        type: "COMPETITION",
        description: "Live smart contract capture-the-flag audit environment and zero-knowledge circuit optimization challenge."
      },
      {
        slot: "10",
        time: "10:30 AM - 02:30 PM",
        title: "Pixel Craft: Interface Design Sprint",
        location: "Design & Multimedia Studio",
        type: "DESIGN",
        description: "Live 4-hour tactile UI/UX sprint focusing on hardware instrumentation and industrial design systems."
      },
      {
        slot: "11",
        time: "11:30 AM - 12:00 PM",
        title: "Cyber Forge Hackathon Code-Freeze",
        location: "Innovation Hub",
        type: "HACKATHON",
        description: "Strict repository commit cutoff, automated test suite runs, and preparation for jury stage demonstrations."
      },
      {
        slot: "12",
        time: "12:00 PM - 02:30 PM",
        title: "Cyber Quest: National Tech Quiz & Paper Symposium",
        location: "Main Auditorium",
        type: "RESEARCH",
        description: "Live buzzer stage finals and peer-reviewed technical paper presentations on emerging computing paradigms."
      },
      {
        slot: "13",
        time: "01:30 PM - 03:30 PM",
        title: "Grand Jury Expo & Live Project Demonstrations",
        location: "Computing Labs & Exhibition Area",
        type: "EXPO",
        description: "Top 12 hackathon finalist live hardware-software executions before distinguished academic and industry judges."
      },
      {
        slot: "14",
        time: "03:30 PM - 04:30 PM",
        title: "Grand Felicitation & Closing Ceremony",
        location: "Main Auditorium",
        type: "CEREMONY",
        description: "Announcement of winners, distribution of INR 4,10,000 prize pool, institutional awards, and valedictory address."
      }
    ]
  }
];

// Re-export centralized gallery data
export { GALLERY_ITEMS, GALLERY_CATEGORIES } from './galleryData.js';

export const TEAM_MEMBERS = [
  {
    id: "t1",
    name: "Dr. Sandeep Rawat",
    role: "FACULTY PATRON & CONVENOR",
    dept: "Department of Computer Science & Engineering, IITM",
    tag: "FACULTY_HEAD",
    initials: "SR",
    bio: "Guiding institutional research in distributed computational models, high-performance computing, and student technological leadership."
  },
  {
    id: "t2",
    name: "Dr. Meenakshi Sharma",
    role: "FACULTY COORDINATOR // AIEC",
    dept: "Information Technology & AI Lab, IITM",
    tag: "COORDINATOR",
    initials: "MS",
    bio: "Championing innovative pedagogy in embedded robotics, artificial neural networks, and inter-collegiate technical symposia."
  },
  {
    id: "t3",
    name: "Aarav Sharma",
    role: "PRESIDENT // AIEC",
    dept: "B.Tech CSE // Final Year",
    tag: "CORE_LEAD",
    initials: "AS",
    bio: "Lead architect of TechnoSapiens 2027 infrastructure, full-stack systems engineer, and autonomous robotics researcher."
  },
  {
    id: "t4",
    name: "Rhea Sen",
    role: "VICE PRESIDENT & HACKATHON LEAD",
    dept: "B.Tech IT // Final Year",
    tag: "OPERATIONS",
    initials: "RS",
    bio: "Director of hackathon problem matrix development, cloud sandbox architecture, and participant relations."
  },
  {
    id: "t5",
    name: "Kunal Verma",
    role: "ROBOTICS & EMBEDDED SYSTEMS LEAD",
    dept: "B.Tech CSE // 3rd Year",
    tag: "HARDWARE",
    initials: "KV",
    bio: "Designer of the Neural Botics obstacle maze, custom STM32 breakout boards, and live telemetry tracking."
  },
  {
    id: "t6",
    name: "Tanvi Saxena",
    role: "HEAD OF DESIGN & DIGITAL IDENTITY",
    dept: "B.Tech IT // 3rd Year",
    tag: "VISUAL_DEV",
    initials: "TS",
    bio: "Creator of the TechnoSapiens Y2K digital futurism design system, physical hardware aesthetics, and spatial UX frameworks."
  },
  {
    id: "t7",
    name: "Vikramaditya Nair",
    role: "HEAD OF COMPETITIVE PROGRAMMING",
    dept: "B.Tech CSE // 3rd Year",
    tag: "ALGORITHMS",
    initials: "VN",
    bio: "Candidate Master on Codeforces, author of Algo Storm problem vaults, and graph theory problem setter."
  },
  {
    id: "t8",
    name: "Devansh Mehra",
    role: "TECHNICAL DIRECTOR // WEB3 & PROTOCOLS",
    dept: "B.Tech CSE // Final Year",
    tag: "SYSTEMS",
    initials: "DM",
    bio: "Specializing in zero-knowledge state transitions, smart contract auditing frameworks, and decentralized telemetry nodes."
  }
];

export const FAQS_DATA = [
  {
    q: "WHO IS ELIGIBLE TO PARTICIPATE IN TECHNOSAPIENS 2027?",
    a: "TechnoSapiens is open to all enrolled undergraduate and postgraduate students from recognized universities and technical institutes across India. A valid college/university identity card is mandatory during physical registration."
  },
  {
    q: "IS THERE ANY REGISTRATION FEE FOR THE EVENTS?",
    a: "No. In accordance with AIEC and IITM academic outreach principles, participation in all TechnoSapiens 2027 competitions, workshops, and symposiums is 100% free of cost."
  },
  {
    q: "CAN A CANDIDATE REGISTER FOR MULTIPLE EVENTS?",
    a: "Yes, provided the event schedules do not overlap. Note that the CYBER_FORGE hackathon runs continuously for 36 hours from Day 01 morning to Day 02 noon."
  },
  {
    q: "WILL HARDWARE BE PROVIDED FOR THE ROBOTICS ARENA?",
    a: "Basic power drops (230V AC, 5V/12V DC benches), soldering stations, and standard test equipment will be available at the AIEC Hardware Sandbox. Teams must bring their core bot chassis, microcontrollers, and sensory modules."
  },
  {
    q: "WHAT ABOUT ACCOMMODATION AND FOOD FOR OVERNIGHT HACKERS?",
    a: "All verified CYBER_FORGE hackathon participants will be provided with overnight workspace access, high-speed wired internet, designated rest zones, meals, and continuous refreshments inside the IITM campus."
  }
];
