/* Verified portfolio content derived directly from Zaheer Khan's profile and GitHub repositories */

window.PORTFOLIO_DATA = {
  experiences: [
    {
      period: 'Dec 2025 — Present',
      location: 'Abu Dhabi, UAE',
      role: 'Senior Software Development Engineer',
      org: 'TAMM (EDGE Corporation)',
      bullets: [
        'Developing Web + AI workbench services for the entity.',
        'Developing services for ADCA - Customs.',
        'Working closely with product and QA teams to deliver production-ready solutions.'
      ],
      stack: ['TypeScript', 'Next.js', 'NestJS', 'AI / LLM', 'AWS']
    },
    {
      period: 'Jan 2025 — Nov 2025',
      location: 'Abu Dhabi, UAE',
      role: 'Software Development Engineer',
      org: 'TAMM (Hidden Brains)',
      bullets: [
        'Built ICP AI Chatbot Services showcased live at GITEX, backed by scalable REST APIs.',
        'Migrated TAMM content infrastructure from Sitecore to headless Payload CMS with Next.js and MongoDB.',
        'Contributed to G42 API migrations and built internal low-code tooling to accelerate feature delivery.'
      ],
      stack: ['Payload CMS', 'Node.js', 'NestJS', 'GraphQL', 'PostgreSQL']
    },
    {
      period: 'May 2022 — Dec 2024',
      location: 'Jaipur, India',
      role: 'Full Stack Developer',
      org: 'Fexle Services (Xoriant)',
      bullets: [
        'Engineered full-stack web applications using React, Node.js, Express, NestJS, and MongoDB.',
        'Designed reusable frontend component systems and modular backend service architecture.',
        'Optimised API performance, scalability, and long-term maintainability.'
      ],
      stack: ['React', 'Node.js', 'Express', 'NestJS', 'MongoDB']
    },
    {
      period: 'Jan 2020 — Apr 2022',
      location: 'Faridabad, India',
      role: 'Web Developer',
      org: 'Hostlelo Web Solution',
      bullets: [
        'Led a team of 3 developers from technical planning through production delivery.',
        'Built full-stack React and Node.js applications while improving deployment stability and page performance.'
      ],
      stack: ['React', 'Node.js', 'JavaScript', 'REST APIs']
    },
    {
      period: 'Jul 2019 — Sep 2019',
      location: 'Jaipur, India',
      role: 'Web Development Intern',
      org: 'DVS Web Infotech',
      bullets: [
        'Built responsive, interactive UI components and assisted with debugging and cross-browser testing.'
      ],
      stack: ['HTML', 'CSS', 'JavaScript']
    }
  ],

  projects: [
    {
      id: 'jaanch',
      category: 'civic-ai',
      categoryLabel: 'Civic & AI',
      year: '2026',
      org: 'Open Source · Civic Tech',
      title: 'Jaanch (जाँच) — Pre-Submission Claim Engine',
      summary: 'Moves government and EPFO claim rejection verdicts from six weeks post-filing to day-one validation, generating bilingual Hindi/English fixes and printable PDF correction packs.',
      stack: ['TypeScript', 'Next.js', 'Rules Engine', 'Vitest'],
      repoUrl: 'https://github.com/Zaheer-zk/JAANCH-WE_MOVE_INDIA',
      specimenType: 'rules',
      caseStudy: {
        problem: 'Portals accept provident-fund claims and return cryptic failure codes 3–6 weeks later for issues knowable on day one (e.g. Aadhaar name mismatches, missing employer exit dates, inactive bank IFSCs).',
        architecture: [
          'Deterministic rule engine decoupled from any single department so new schemes (like NSP scholarships) plug in without touching engine logic.',
          'Document extraction with explicit user field confirmation before generating pass/fail/not-checked verdicts in plain Hindi or English.',
          'Correction-pack generator producing an ordered fix checklist, pre-filled joint declaration, employer letter, and offline-first operator mode.'
        ]
      }
    },
    {
      id: 'workbench',
      category: 'enterprise',
      categoryLabel: 'Enterprise',
      year: '2025 — Present',
      org: 'TAMM (EDGE Corporation)',
      title: 'Web + AI Workbench & ADCA - Customs Services',
      summary: 'Building Web + AI workbench capabilities and backend/frontend services for ADCA - Customs at TAMM (EDGE Corporation), collaborating with product and QA for production readiness.',
      stack: ['TypeScript', 'Next.js', 'NestJS', 'AI / LLM', 'AWS'],
      specimenType: 'pipeline',
      caseStudy: {
        problem: 'Enterprise entities needed reliable AI-assisted workbench tooling and scalable digital customs services for ADCA within strict production and QA gates.',
        architecture: [
          'Modular NestJS service layer exposing typed REST contracts for ADCA - Customs and Web + AI workbench workflows.',
          'Responsive Next.js workspace interfaces engineered with product and QA teams for production deployment on AWS.'
        ]
      }
    },
    {
      id: 'clipboard',
      category: 'apps',
      categoryLabel: 'Apps & Commerce',
      year: '2026',
      org: 'Apple Platforms · SwiftUI',
      title: 'Clipboard — Private iOS, iPadOS & macOS App',
      summary: 'Native Soft-UI clipboard history across iPhone, iPad, and Mac using SwiftUI and SwiftData—100% on-device with Face ID lock, Shortcuts, and zero cloud tracking.',
      stack: ['Swift', 'SwiftUI', 'SwiftData', 'Shortcuts'],
      repoUrl: 'https://github.com/Zaheer-zk/ios_clipboard',
      liveUrl: 'https://zaheer-zk.github.io/ios_clipboard/',
      specimenType: 'clipboard',
      caseStudy: {
        problem: 'Most clipboard managers require cloud accounts, analytics, or subscriptions for basic copy-paste history across Apple devices.',
        architecture: [
          'Local-only SwiftData persistence excluded from cloud backups, with zero network entitlement on macOS.',
          'Neumorphic Soft UI surfaces adapting cleanly from iPhone SE to multi-column iPad split views and a ⌘1–⌘9 macOS menu bar.',
          'VoiceOver, Dynamic Type, optional Face ID / Touch ID lock, and native Apple Shortcuts actions.'
        ]
      }
    },
    {
      id: 'icp-chatbot',
      category: 'enterprise',
      categoryLabel: 'Enterprise',
      year: '2025 · GITEX',
      org: 'TAMM',
      title: 'ICP AI Chatbot Services',
      summary: 'Conversational AI service platform developed for TAMM and showcased live at GITEX, engineered for high concurrency and clear citizen-facing interactions.',
      stack: ['Node.js', 'NestJS', 'TypeScript', 'React', 'REST APIs'],
      specimenType: 'trace',
      caseStudy: {
        problem: 'Deliver a responsive, production-ready conversational assistant capable of handling public-sector inquiries during a live GITEX showcase.',
        architecture: [
          'Backend conversational orchestration built in NestJS & TypeScript with resilient REST integrations.',
          'Clean React chat client tuned for fast turn-around latency and transparent fallback handling.'
        ]
      }
    },
    {
      id: 'quick-easy-mart',
      category: 'apps',
      categoryLabel: 'Apps & Commerce',
      year: '2026',
      org: 'Open Source · Monorepo',
      title: 'Quick Easy Mart (Apni Kirana Store)',
      summary: 'Hyperlocal delivery ecosystem for neighborhood kirana, grocery, and pharmacy stores—spanning customer, driver, store, and admin surfaces in one Turborepo.',
      stack: ['TypeScript', 'Next.js 15', 'Expo', 'Prisma', 'Docker'],
      repoUrl: 'https://github.com/Zaheer-zk/apni-kirana-store',
      specimenType: 'topology',
      caseStudy: {
        problem: 'Neighborhood kirana and pharmacy stores across South Asia lack lightweight, self-hostable hyperlocal ordering and dispatch infrastructure.',
        architecture: [
          'Turborepo workspace unifying Expo React Native apps (Customer, Driver, Store) with a Next.js 15 operations admin dashboard.',
          'Realtime WebSocket rooms for order lifecycle updates, store-matching and driver assignment algorithms, Prisma schema, and Dockerized Ubuntu VPS deployment.'
        ]
      }
    },
    {
      id: 'payload-cms',
      category: 'enterprise',
      categoryLabel: 'Enterprise',
      year: '2025',
      org: 'TAMM',
      title: 'Sitecore → Payload CMS Migration',
      summary: 'Re-architected TAMM’s content platform from Sitecore to headless Payload CMS, Next.js, and MongoDB—modernising editorial workflows and frontend delivery.',
      stack: ['Payload CMS', 'Next.js', 'TypeScript', 'MongoDB'],
      specimenType: 'migration',
      caseStudy: {
        problem: 'Legacy enterprise CMS tooling slowed editorial updates, added operational overhead, and coupled content schemas tightly to legacy templates.',
        architecture: [
          'Designed typed Payload CMS collections and clean migration paths from Sitecore content models into MongoDB.',
          'Decoupled Next.js frontend rendering for faster builds, cleaner developer ergonomics, and maintainable content governance.'
        ]
      }
    },
    {
      id: 'route-to-janna',
      category: 'apps',
      categoryLabel: 'Apps & Commerce',
      year: '2026',
      org: 'Open Source · EdTech',
      title: 'Route to Janna LMS',
      summary: 'Custom open-source Learning Management System with Next.js 16, React 19, PostgreSQL/Prisma, Auth.js, Razorpay payments, and QR-verified PDF certificates.',
      stack: ['Next.js 16', 'React 19', 'PostgreSQL', 'Prisma', 'Razorpay'],
      repoUrl: 'https://github.com/Zaheer-zk/route-to-janna',
      specimenType: 'lms',
      caseStudy: {
        problem: 'Institutes need an open, self-hostable LMS handling enrollment, payments, role-based access, and verifiable student credentials without SaaS lock-in.',
        architecture: [
          'PostgreSQL + Prisma data layer paired with NextAuth role access control and Zod request validation.',
          'Integrated Razorpay checkout, React-PDF certificate generation, QR verification, and Docker/Nginx deployment scripts.'
        ]
      }
    },
    {
      id: 'g42-api',
      category: 'enterprise',
      categoryLabel: 'Enterprise',
      year: '2025',
      org: 'TAMM',
      title: 'G42 API Modernization & Low-Code Tools',
      summary: 'Contributed to migrating and hardening G42 service APIs alongside building internal low-code utilities that accelerated team feature rollouts.',
      stack: ['Node.js', 'GraphQL', 'PostgreSQL', 'Low-Code'],
      specimenType: 'api',
      caseStudy: {
        problem: 'Cross-entity API integrations required stronger reliability, cleaner schemas, and faster internal scaffolding for repeating feature patterns.',
        architecture: [
          'Migrated and refined G42 API contracts with GraphQL and PostgreSQL backing.',
          'Built internal low-code builder primitives enabling engineers to ship repetitive internal workflows in hours instead of sprints.'
        ]
      }
    }
  ],

  curatedRepos: [
    {
      name: 'JAANCH-WE_MOVE_INDIA',
      year: '2026',
      language: 'TypeScript',
      description: 'Pre-submission validation layer for Indian government & EPFO claims with bilingual Hindi/English PDF packs.',
      url: 'https://github.com/Zaheer-zk/JAANCH-WE_MOVE_INDIA'
    },
    {
      name: 'ios_clipboard',
      year: '2026',
      language: 'Swift',
      description: 'Native Soft-UI clipboard history app for iPhone, iPad, and Mac built with SwiftUI & SwiftData.',
      url: 'https://github.com/Zaheer-zk/ios_clipboard',
      homepage: 'https://zaheer-zk.github.io/ios_clipboard/'
    },
    {
      name: 'apni-kirana-store',
      year: '2026',
      language: 'TypeScript',
      description: 'Hyperlocal delivery platform for kirana, grocery, and pharmacy stores across South Asia.',
      url: 'https://github.com/Zaheer-zk/apni-kirana-store'
    },
    {
      name: 'route-to-janna',
      year: '2026',
      language: 'TypeScript',
      description: 'Open-source LMS with Next.js 16, PostgreSQL/Prisma, Auth.js, Razorpay, and QR-verified PDFs.',
      url: 'https://github.com/Zaheer-zk/route-to-janna'
    },
    {
      name: 'snap-save',
      year: '2026',
      language: 'JavaScript',
      description: 'Monorepo media downloader built with React 18, Vite, Tailwind, Shadcn UI, and Framer Motion.',
      url: 'https://github.com/Zaheer-zk/snap-save',
      homepage: 'https://snap-save-client.vercel.app'
    },
    {
      name: 'my-medusa-store-storefront',
      year: '2026',
      language: 'TypeScript',
      description: 'Next.js 15 commerce storefront paired with Medusa V2 backend and Stripe integration.',
      url: 'https://github.com/Zaheer-zk/my-medusa-store-storefront',
      homepage: 'https://my-medusa-store-storefront-ruby.vercel.app'
    },
    {
      name: 'weeding-invitation-card',
      year: '2026',
      language: 'JavaScript',
      description: 'Interactive digital wedding invitation experience deployed on Vercel.',
      url: 'https://github.com/Zaheer-zk/weeding-invitation-card',
      homepage: 'https://weeding-invitation-card.vercel.app'
    },
    {
      name: 'shaikh-resin-art',
      year: '2026',
      language: 'CSS',
      description: 'Editorial showcase and gallery site for Shaikh Resin Art.',
      url: 'https://github.com/Zaheer-zk/shaikh-resin-art',
      homepage: 'https://zaheer-zk.github.io/shaikh-resin-art/'
    },
    {
      name: 'Asaan_Tajweed_Qaida',
      year: '2026',
      language: 'HTML',
      description: 'Interactive web-based Tajweed Qaida learning primer.',
      url: 'https://github.com/Zaheer-zk/Asaan_Tajweed_Qaida'
    },
    {
      name: 'barq-printings-c-1',
      year: '2025',
      language: 'HTML',
      description: 'Business website for Barq Printing, a photo studio in Dubai.',
      url: 'https://github.com/Zaheer-zk/barq-printings-c-1',
      homepage: 'https://zaheer-zk.github.io/barq-printings-c-1'
    },
    {
      name: 'console-beauty',
      year: '2024',
      language: 'JavaScript',
      description: 'Published npm package wrapping Chalk for expressive CLI and terminal output styling.',
      url: 'https://github.com/Zaheer-zk/console-beauty'
    },
    {
      name: 'Data-Structure-Algorithm',
      year: '2024',
      language: 'JavaScript',
      description: 'Curated JavaScript solutions and notes across core algorithms and data structures.',
      url: 'https://github.com/Zaheer-zk/Data-Structure-Algorithm'
    },
    {
      name: 'islamic-overflow',
      year: '2023',
      language: 'TypeScript',
      description: 'Community Q&A web application built with Next.js App Router, Tailwind, and TypeScript.',
      url: 'https://github.com/Zaheer-zk/islamic-overflow'
    },
    {
      name: 'Food-Hunt',
      year: '2023',
      language: 'JavaScript',
      description: 'Restaurant discovery & ordering web interface deployed on Netlify.',
      url: 'https://github.com/Zaheer-zk/Food-Hunt',
      homepage: 'https://foodhunte.netlify.app/'
    }
  ],

  jaanchRules: [
    {
      id: 'aadhaar_name',
      labelEn: 'Name matches Aadhaar & UAN exactly',
      labelHi: 'नाम आधार और UAN से बिल्कुल मेल खाता है',
      sub: 'Rule EPF-104 · Identity Alignment',
      fixEn: 'Submit Joint Declaration to align UAN spelling with Aadhaar before filing.',
      fixHi: 'दावा करने से पहले UAN और आधार का नाम ठीक करने हेतु Joint Declaration जमा करें।'
    },
    {
      id: 'exit_date',
      labelEn: 'Employer marked Date of Exit',
      labelHi: 'नियोक्ता ने Date of Exit दर्ज की है',
      sub: 'Rule EPF-208 · Employment Separation',
      fixEn: 'Request HR to update exit date on EPFO portal or wait 60 days to self-mark.',
      fixHi: 'HR से EPFO पोर्टल पर निकास तिथि अपडेट करने को कहें या 60 दिन बाद स्वयं दर्ज करें।'
    },
    {
      id: 'bank_ifsc',
      labelEn: 'Bank account active (non-merged IFSC)',
      labelHi: 'बैंक खाता सक्रिय है (वैध IFSC)',
      sub: 'Rule EPF-312 · Payout Routing',
      fixEn: 'Re-seed KYC with updated post-merger IFSC and wait for employer approval.',
      fixHi: 'नए विलय-पश्चात IFSC के साथ बैंक KYC दोबारा सीड करें और अनुमोदन की प्रतीक्षा करें।'
    },
    {
      id: 'service_tenure',
      labelEn: 'Continuous service ≥ 6 months verified',
      labelHi: 'निरंतर सेवा ≥ 6 माह सत्यापित है',
      sub: 'Rule EPF-401 · Form 10C Eligibility',
      fixEn: 'Transfer previous PF service history via Form 13 before submitting Form 10C.',
      fixHi: 'Form 10C भरने से पहले Form 13 से पिछली सेवा का इतिहास ट्रांसफर करें।'
    }
  ],

  sampleClips: [
    {
      id: 'c1',
      type: 'link',
      label: 'Live Site · Clipboard',
      text: 'https://zaheer-zk.github.io/ios_clipboard/',
      pinned: true
    },
    {
      id: 'c2',
      type: 'code',
      label: 'CLI · Console Beauty',
      text: "beautifyConsoleOutput('TAMM Deploy OK', ['bold', 'color:green'])",
      pinned: true
    },
    {
      id: 'c3',
      type: 'link',
      label: 'Repo · Jaanch Civic Engine',
      text: 'https://github.com/Zaheer-zk/JAANCH-WE_MOVE_INDIA',
      pinned: false
    },
    {
      id: 'c4',
      type: 'code',
      label: 'Contact · Direct Email',
      text: 'khanzaheersami@gmail.com',
      pinned: false
    }
  ]
};
