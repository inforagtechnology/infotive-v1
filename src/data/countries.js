export const CORE_SPECIALTIES_TAGLINE =
  'We specialize in AI Automation, Website Development, Digital Marketing, and Video Production—helping businesses streamline operations, build a strong online presence, and scale faster.';

const buildCoreServices = (regionLabel) => [
  {
    title: 'AI Automation',
    icon: 'bi-cpu',
    text: `Custom AI agents, LLM workflows, CRM and lead automation, chatbots, and internal process pipelines tailored for ${regionLabel} teams to eliminate repetitive work and operate faster.`,
    to: '/services-repo/development/ai_development',
    cta: 'Explore AI automation',
  },
  {
    title: 'Website Development',
    icon: 'bi-code-slash',
    text: `Fast, SEO-ready websites, custom web apps, and high-converting landing pages engineered to build a strong online presence and turn ${regionLabel} visitors into customers.`,
    to: '/services-repo/development/website_development',
    cta: 'Explore web development',
  },
  {
    title: 'Digital Marketing',
    icon: 'bi-graph-up-arrow',
    text: `Performance campaigns, SEO, paid acquisition, social strategy, and conversion funnels designed to grow qualified traffic, brand authority, and measurable pipeline across ${regionLabel}.`,
    to: '/contact-page',
    cta: 'Plan your growth campaign',
  },
  {
    title: 'Video Production',
    icon: 'bi-camera-reels',
    text: `Brand films, product explainers, short-form social reels, ad creatives, and motion graphics that capture attention and tell your story clearly to ${regionLabel} audiences.`,
    to: '/contact-page',
    cta: 'Start a video project',
  },
];

const buildIndustries = (marketNote) => [
  {
    name: 'SaaS',
    text: `Automated onboarding, conversion-focused websites, demand gen, and product demo videos for ${marketNote} software brands.`,
    to: '/industries-rep/saas',
  },
  {
    name: 'Healthcare',
    text: 'Patient-first websites, intake automation, local SEO campaigns, and trust-building educational video content.',
    to: '/industries-rep/healthcare',
  },
  {
    name: 'FinTech',
    text: 'High-trust web platforms, compliant digital marketing funnels, workflow automation, and clear explainer videos.',
    to: '/industries-rep/fintech',
  },
  {
    name: 'EdTech',
    text: 'Scalable learning portals, enrollment marketing campaigns, AI support automation, and engaging course videos.',
    to: '/industries-rep/edtech',
  },
];

export const COUNTRIES = [
  {
    slug: 'united-states',
    path: '/locations/united-states',
    name: 'United States',
    shortName: 'USA',
    city: 'Dover',
    region: 'Delaware, North America',
    flag: '/pictures/flags-logo/usa-flag.svg',
    timezone: 'EST / PST Overlap',
    workingWindow: 'Daily overlap with US East & West Coast teams',
    badge: 'NORTH AMERICA HUB',
    title: 'AI Automation, Website Development, Digital Marketing & Video Production in USA | Infotive Solutions',
    description:
      'Infotive Solutions helps US businesses streamline operations, build a strong online presence, and scale faster with AI Automation, Website Development, Digital Marketing, and Video Production.',
    heroHeading: 'Scale faster in the US with AI, web, marketing & video',
    heroLead:
      'From our US hub in Dover, Delaware, we partner with startups and growing businesses across North America—delivering AI Automation, Website Development, Digital Marketing, and Video Production under one roof.',
    introEyebrow: 'United States • Dover',
    introHeading: 'Built to streamline operations and accelerate US growth',
    introText: CORE_SPECIALTIES_TAGLINE,
    highlights: [
      { label: 'Hub Focus', value: 'Dover, DE', detail: 'Serving businesses across all US time zones' },
      { label: 'AI & Web', value: 'Full-Stack', detail: 'Workflow automation, websites & conversion funnels' },
      { label: 'Growth Engine', value: 'Marketing + Video', detail: 'SEO, paid ads, brand films & social reels' },
      { label: 'Collaboration', value: 'EST / PST Sync', detail: 'Clear reporting, weekly demos & rapid turnaround' },
    ],
    services: buildCoreServices('US'),
    industries: buildIndustries('US'),
    whyPoints: [
      {
        title: 'One Partner, Four Growth Engines',
        text: 'Align AI Automation, Website Development, Digital Marketing, and Video Production in one coordinated roadmap instead of juggling disconnected vendors.',
      },
      {
        title: 'Daily US Business-Hour Overlap',
        text: 'Smooth standups, campaign reviews, and creative feedback across Eastern, Central, Mountain, and Pacific time zones.',
      },
      {
        title: 'Security & Performance Standards',
        text: 'Websites and automations engineered with speed, WCAG accessibility, HIPAA/SOC 2 readiness, and measurable ROI in mind.',
      },
    ],
    faqs: [
      {
        q: 'Which US time zones do you collaborate with?',
        a: 'We work seamlessly with teams across EST, CST, MST, and PST with scheduled daily overlap for standups, creative reviews, and campaign optimization.',
      },
      {
        q: 'Can we bundle Website Development with Digital Marketing and Video?',
        a: 'Yes. Pairing a fast, conversion-focused website with video creatives and paid/organic campaigns delivers stronger conversion rates and faster launch results.',
      },
      {
        q: 'How do we start a project in the United States?',
        a: 'Submit your goals through our Contact Us page or email infotivesolutions@gmail.com to schedule a discovery call.',
      },
    ],
    ctaHeading: 'Ready to scale your US business faster?',
    ctaText: 'Let’s align AI Automation, Website Development, Digital Marketing, and Video Production around your goals.',
  },
  {
    slug: 'switzerland',
    path: '/locations/switzerland',
    name: 'Switzerland',
    shortName: 'Switzerland',
    city: 'Lugano',
    region: 'Ticino, Central Europe',
    flag: '/pictures/flags-logo/switzerland-flag.webp',
    timezone: 'CET / CEST',
    workingWindow: 'Seamless Central European business-day collaboration',
    badge: 'CENTRAL EUROPE HUB',
    title: 'AI Automation, Website Development, Digital Marketing & Video Production in Switzerland | Infotive Solutions',
    description:
      'Precision AI Automation, Website Development, Digital Marketing, and Video Production for companies in Lugano, Zurich, Geneva, and across Switzerland.',
    heroHeading: 'Precision AI, web, marketing & video for Swiss businesses',
    heroLead:
      'Connected to Switzerland through Lugano, we help brands across Ticino, Zurich, Basel, and Geneva streamline operations, elevate their online presence, and scale faster with refined digital execution.',
    introEyebrow: 'Switzerland • Lugano',
    introHeading: 'Swiss-grade clarity across automation, web & media',
    introText: CORE_SPECIALTIES_TAGLINE,
    highlights: [
      { label: 'Hub Focus', value: 'Lugano, CH', detail: 'Supporting Ticino, Zurich, Basel & Geneva' },
      { label: 'Privacy', value: 'FADP & GDPR', detail: 'Privacy-by-design AI workflows & web platforms' },
      { label: 'Multilingual', value: 'EN / DE / FR / IT', detail: 'Websites, campaigns & videos ready for localization' },
      { label: 'Collaboration', value: 'CET / CEST', detail: 'Real-time sync during European business hours' },
    ],
    services: buildCoreServices('Swiss'),
    industries: buildIndustries('Swiss'),
    whyPoints: [
      {
        title: 'Privacy-First AI & Web Architecture',
        text: 'We design workflows and digital platforms with Swiss FADP and EU GDPR compliance expectations built in from day one.',
      },
      {
        title: 'Refined Brand & Video Storytelling',
        text: 'Clean web design paired with crisp brand videos and targeted digital marketing crafted for high-trust European audiences.',
      },
      {
        title: 'Predictable, Transparent Delivery',
        text: 'Structured sprints, clear documentation, and measurable KPIs across automation, traffic, and lead generation.',
      },
    ],
    faqs: [
      {
        q: 'Do you serve companies outside Lugano across Switzerland?',
        a: 'Yes. We collaborate smoothly with teams across Zurich, Geneva, Basel, Lausanne, Bern, and all Swiss cantons.',
      },
      {
        q: 'Can you produce multilingual websites and marketing campaigns?',
        a: 'Absolutely. We build scalable multilingual sites and ad/video assets suitable for English, German, French, and Italian audiences.',
      },
      {
        q: 'How do you handle sensitive data in AI Automation projects?',
        a: 'We follow strict access control practices, sign NDAs, and design architectures aligned with Swiss FADP and GDPR guidelines.',
      },
    ],
    ctaHeading: 'Elevating your brand in Switzerland?',
    ctaText: 'Reach out to plan your AI Automation, Website Development, Digital Marketing, or Video Production roadmap.',
  },
  {
    slug: 'estonia',
    path: '/locations/estonia',
    name: 'Estonia',
    shortName: 'Estonia',
    city: 'Tallinn',
    region: 'Baltics, European Union',
    flag: '/pictures/flags-logo/estonia-flag.webp',
    timezone: 'EET / EEST',
    workingWindow: 'Direct overlap with Baltic, Nordic & EU teams',
    badge: 'EU DIGITAL HUB',
    title: 'AI Automation, Website Development, Digital Marketing & Video Production in Estonia | Infotive Solutions',
    description:
      'Infotive Solutions partners with startups and enterprises in Tallinn, Estonia for AI Automation, Website Development, Digital Marketing, and Video Production.',
    heroHeading: 'Digital-first AI, web, marketing & video for Estonia',
    heroLead:
      'From Tallinn — one of Europe’s most agile tech hubs — we help e-Residency founders, Baltic startups, and EU teams streamline operations, grow visibility, and scale faster.',
    introEyebrow: 'Estonia • Tallinn',
    introHeading: 'Built for the pace of Estonia’s digital ecosystem',
    introText: CORE_SPECIALTIES_TAGLINE,
    highlights: [
      { label: 'Hub Focus', value: 'Tallinn, EE', detail: 'Supporting Baltic, Nordic & EU startups' },
      { label: 'Compliance', value: 'EU GDPR Ready', detail: 'Consent-ready sites, marketing & AI pipelines' },
      { label: 'Time Zone', value: 'EET / EEST', detail: 'Aligned with Tallinn, Helsinki & Central Europe' },
      { label: 'Go-To-Market', value: 'Fast Execution', detail: 'Launch web, automation & video campaigns rapidly' },
    ],
    services: buildCoreServices('Estonian & EU'),
    industries: buildIndustries('Estonian'),
    whyPoints: [
      {
        title: 'Matched to Founder Velocity',
        text: 'Lean sprints for AI Automation, Website Development, Digital Marketing, and launch videos so you reach EU customers faster.',
      },
      {
        title: 'EU-Ready Standards',
        text: 'Every website, tracking setup, and automated workflow respects GDPR consent and European accessibility expectations.',
      },
      {
        title: 'End-to-End Growth Support',
        text: 'From product demo reels and landing pages to automated lead nurturing and SEO, we help turn launches into traction.',
      },
    ],
    faqs: [
      {
        q: 'Do you work with Estonian e-Residency companies?',
        a: 'Yes. We collaborate with both locally based teams in Tallinn and Tartu as well as global founders operating through Estonia’s e-Residency program.',
      },
      {
        q: 'Can you help us launch a new brand online from scratch?',
        a: 'Definitely. We combine Website Development, Video Production, AI lead automation, and Digital Marketing into a unified launch package.',
      },
      {
        q: 'How can we get started?',
        a: 'Send us a message via the Contact Us page or email infotivesolutions@gmail.com to book a quick discovery session.',
      },
    ],
    ctaHeading: 'Launching or scaling from Estonia?',
    ctaText: 'Let’s combine automation, modern web engineering, marketing, and video to accelerate your EU growth.',
  },
  {
    slug: 'ukraine',
    path: '/locations/ukraine',
    name: 'Ukraine',
    shortName: 'Ukraine',
    city: 'Kyiv',
    region: 'Eastern Europe',
    flag: '/pictures/flags-logo/ukraine-flag.svg',
    timezone: 'EET / EEST',
    workingWindow: 'Strong overlap with EU, UK & US East Coast',
    badge: 'EASTERN EUROPE HUB',
    title: 'AI Automation, Website Development, Digital Marketing & Video Production in Ukraine | Infotive Solutions',
    description:
      'Partner with Infotive Solutions in Kyiv, Ukraine for AI Automation, Website Development, Digital Marketing, and Video Production built for global scale.',
    heroHeading: 'Resilient AI, web, marketing & video connected to Kyiv',
    heroLead:
      'With our presence in Kyiv, Ukraine, we help ambitious companies streamline operations, build a commanding online presence, and scale faster across Europe and global markets.',
    introEyebrow: 'Ukraine • Kyiv',
    introHeading: 'Technical strength paired with creative growth',
    introText: CORE_SPECIALTIES_TAGLINE,
    highlights: [
      { label: 'Hub Focus', value: 'Kyiv, UA', detail: 'Bridging Eastern Europe with global markets' },
      { label: 'Time Overlap', value: 'EET / EEST', detail: 'Great sync with EU, UK & US East Coast' },
      { label: 'Capabilities', value: '4 Core Pillars', detail: 'AI Automation, Web, Marketing & Video' },
      { label: 'Delivery', value: 'Cloud-Resilient', detail: 'Clear documentation & dependable async workflows' },
    ],
    services: buildCoreServices('Ukrainian & global'),
    industries: buildIndustries('global'),
    whyPoints: [
      {
        title: 'Engineering Depth Meets Creativity',
        text: 'Strong technical execution in AI Automation and Website Development paired directly with Digital Marketing and Video Production.',
      },
      {
        title: 'Resilient Distributed Delivery',
        text: 'Cloud-first processes, documented workflows, and steady sprint rhythms keep your campaigns and products moving.',
      },
      {
        title: 'Clear, Honest Communication',
        text: 'Direct collaboration with specialists, realistic timelines, and transparent reporting across every deliverable.',
      },
    ],
    faqs: [
      {
        q: 'Which regions can collaborate best with Kyiv time hours?',
        a: 'EET/EEST gives strong real-time overlap with Central/Western Europe, the UK, the Middle East, and US East Coast mornings.',
      },
      {
        q: 'Can you handle both tech builds and creative video/marketing?',
        a: 'Yes. We bring AI Automation, Website Development, Digital Marketing, and Video Production together in one integrated team.',
      },
      {
        q: 'How do we discuss a project?',
        a: 'Reach out on our Contact Us page or email infotivesolutions@gmail.com to share your brief and timeline.',
      },
    ],
    ctaHeading: 'Looking for a reliable growth partner in Ukraine?',
    ctaText: 'Talk to our team about streamlining operations and scaling your online presence.',
  },
  {
    slug: 'saudi-arabia',
    path: '/locations/saudi-arabia',
    name: 'Saudi Arabia',
    shortName: 'Saudi Arabia',
    city: 'Riyadh',
    region: 'Middle East (GCC)',
    flag: '/pictures/flags-logo/saudi-arabia-flag.svg',
    timezone: 'AST (UTC+3)',
    workingWindow: 'Direct Gulf business-day overlap (Sun–Thu / Mon–Fri)',
    badge: 'MIDDLE EAST HUB',
    title: 'AI Automation, Website Development, Digital Marketing & Video Production in Saudi Arabia | Infotive Solutions',
    description:
      'Powering Vision 2030 growth in Riyadh, Jeddah & across Saudi Arabia with AI Automation, Website Development, Digital Marketing, and Video Production.',
    heroHeading: 'Accelerating Vision 2030 businesses across Saudi Arabia',
    heroLead:
      'Supporting organizations in Riyadh, Jeddah, and Dammam, we specialize in AI Automation, Website Development, Digital Marketing, and Video Production—helping Saudi brands modernize operations and scale faster.',
    introEyebrow: 'Saudi Arabia • Riyadh',
    introHeading: 'Modern digital execution for the Kingdom’s rapid growth',
    introText: CORE_SPECIALTIES_TAGLINE,
    highlights: [
      { label: 'Market Focus', value: 'Riyadh & KSA', detail: 'Serving Riyadh, Jeddah, Khobar & Dammam' },
      { label: 'Localization', value: 'AR / EN Ready', detail: 'RTL Arabic & English websites, ads & video' },
      { label: 'Time Zone', value: 'AST (UTC+3)', detail: 'Real-time overlap with Saudi working hours' },
      { label: 'Core Focus', value: 'AI & Growth', detail: 'Automation, web platforms, marketing & video' },
    ],
    services: buildCoreServices('Saudi'),
    industries: buildIndustries('Saudi'),
    whyPoints: [
      {
        title: 'Arabic & English Digital Experiences',
        text: 'We design RTL-ready Arabic and English websites, localized marketing funnels, and culturally relevant video storytelling for KSA audiences.',
      },
      {
        title: 'AI Automation for Operational Scale',
        text: 'Automate WhatsApp/CRM lead capture, customer support workflows, and reporting pipelines to keep pace with booming demand.',
      },
      {
        title: 'Aligned With Rapid Expansion',
        text: 'High-impact brand videos, search visibility, and paid acquisition designed to capture market share across the Kingdom.',
      },
    ],
    faqs: [
      {
        q: 'Do you build Arabic (RTL) and bilingual websites?',
        a: 'Yes. We engineer fast, responsive websites supporting both Arabic (RTL) and English with seamless language switching.',
      },
      {
        q: 'Can you automate WhatsApp and CRM lead workflows for Saudi customers?',
        a: 'Absolutely. We build AI-powered chat, inquiry routing, follow-up, and CRM automation tailored to how GCC buyers communicate.',
      },
      {
        q: 'Which cities in Saudi Arabia do you work with?',
        a: 'We support companies nationwide including Riyadh, Jeddah, Al Khobar, Dammam, and NEOM-aligned ventures.',
      },
    ],
    ctaHeading: 'Ready to grow your business in Saudi Arabia?',
    ctaText: 'Let’s build your AI Automation, bilingual Website, Digital Marketing, and Video Production engine.',
  },
  {
    slug: 'uae',
    path: '/locations/uae',
    name: 'UAE',
    shortName: 'UAE',
    city: 'Dubai',
    region: 'Middle East (GCC)',
    flag: '/pictures/flags-logo/uae-flag.svg',
    timezone: 'GST (UTC+4)',
    workingWindow: 'Near-real-time overlap with India HQ (only 1.5 hrs)',
    badge: 'GCC GROWTH HUB',
    title: 'AI Automation, Website Development, Digital Marketing & Video Production in UAE | Infotive Solutions',
    description:
      'Helping businesses in Dubai, Abu Dhabi & Sharjah streamline operations, build a strong online presence, and scale faster with AI Automation, Website Development, Digital Marketing, and Video Production.',
    heroHeading: 'Built for Dubai & UAE brands that move fast',
    heroLead:
      'Serving ambitious businesses in Dubai, Abu Dhabi, and Sharjah, we bring together AI Automation, Website Development, Digital Marketing, and Video Production to drive speed, visibility, and revenue growth.',
    introEyebrow: 'UAE • Dubai & Abu Dhabi',
    introHeading: 'Streamlined operations and standout presence in the Emirates',
    introText: CORE_SPECIALTIES_TAGLINE,
    highlights: [
      { label: 'Market Focus', value: 'Dubai & UAE', detail: 'Covering Dubai, Abu Dhabi & Northern Emirates' },
      { label: 'Time Sync', value: 'UTC+4 (1.5h)', detail: 'Near-instant collaboration with our India HQ' },
      { label: 'Bilingual', value: 'EN / AR Ready', detail: 'Localized websites, funnels & ad creatives' },
      { label: 'Growth Stack', value: '4 Core Pillars', detail: 'AI Automation, Web, Marketing & Video' },
    ],
    services: buildCoreServices('UAE'),
    industries: buildIndustries('UAE'),
    whyPoints: [
      {
        title: 'Stand Out in a Competitive Market',
        text: 'Pair high-converting websites with scroll-stopping video production and laser-focused digital marketing built for Dubai’s fast-moving buyers.',
      },
      {
        title: 'Instant Lead Response With AI',
        text: 'Automate inquiry qualification, WhatsApp follow-ups, booking flows, and CRM updates 24/7 so no lead goes cold.',
      },
      {
        title: 'Near-Real-Time Collaboration',
        text: 'With only a 1.5-hour difference from our India HQ, reviews, launches, and campaign tweaks happen fast.',
      },
    ],
    faqs: [
      {
        q: 'Do you work with both startups and established firms in Dubai?',
        a: 'Yes. We support real estate, hospitality, e-commerce, SaaS, healthcare, and B2B enterprises across Dubai and Abu Dhabi.',
      },
      {
        q: 'Can you produce short-form reels and ad videos for UAE campaigns?',
        a: 'Yes. Our Video Production covers social reels, paid ad creatives, brand films, and product explainers tailored for high engagement.',
      },
      {
        q: 'How closely do your working hours align with the UAE?',
        a: 'GST (UTC+4) is just 1.5 hours behind IST, giving us nearly full-day real-time collaboration.',
      },
    ],
    ctaHeading: 'Scaling a brand in Dubai or Abu Dhabi?',
    ctaText: 'Connect with Infotive Solutions to launch AI Automation, web, marketing, and video that convert.',
  },
  {
    slug: 'australia',
    path: '/locations/australia',
    name: 'Australia',
    shortName: 'Australia',
    city: 'Sydney',
    region: 'Oceania / APAC',
    flag: '/pictures/flags-logo/australia-flag.svg',
    timezone: 'AEST / AEDT',
    workingWindow: 'Smooth morning/afternoon overlap with Sydney, Melbourne & Brisbane',
    badge: 'OCEANIA HUB',
    title: 'AI Automation, Website Development, Digital Marketing & Video Production in Australia | Infotive Solutions',
    description:
      'Infotive Solutions helps Australian businesses in Sydney, Melbourne, Brisbane & Perth scale faster with AI Automation, Website Development, Digital Marketing, and Video Production.',
    heroHeading: 'Smart AI, web, marketing & video for Australian businesses',
    heroLead:
      'Partnering with teams in Sydney, Melbourne, Brisbane, and Perth, we deliver AI Automation, Website Development, Digital Marketing, and Video Production that save time and drive measurable growth.',
    introEyebrow: 'Australia • Sydney',
    introHeading: 'Modern digital growth tailored for ANZ markets',
    introText: CORE_SPECIALTIES_TAGLINE,
    highlights: [
      { label: 'Market Focus', value: 'Sydney & ANZ', detail: 'Serving Sydney, Melbourne, Brisbane & Perth' },
      { label: 'Time Zone', value: 'AEST / AWST', detail: 'Daily working-hour overlap across Australia' },
      { label: 'Conversion', value: 'Web + Video', detail: 'Fast sites paired with engaging brand video' },
      { label: 'Automation', value: 'AI Workflows', detail: 'Reduce manual ops & speed up lead response' },
    ],
    services: buildCoreServices('Australian'),
    industries: buildIndustries('Australian'),
    whyPoints: [
      {
        title: 'Built for Lean, High-Growth Teams',
        text: 'Free your team from manual admin with AI Automation while our web, marketing, and video specialists grow your inbound pipeline.',
      },
      {
        title: 'Local SEO & High-Converting Funnels',
        text: 'Target Australian search intent, build trust quickly with crisp video storytelling, and convert traffic on fast, mobile-first websites.',
      },
      {
        title: 'Easy Collaboration Across Australia',
        text: 'Predictable weekly syncs and fast async updates covering Perth (AWST) through Sydney and Melbourne (AEST/AEDT).',
      },
    ],
    faqs: [
      {
        q: 'Which Australian cities do you support?',
        a: 'We work remotely with businesses across Sydney, Melbourne, Brisbane, Perth, Adelaide, and Canberra.',
      },
      {
        q: 'Can you help modernize our existing website and automate inquiries?',
        a: 'Yes. We frequently redesign slow sites into high-converting platforms connected directly to AI chatbots, CRMs, and automated follow-ups.',
      },
      {
        q: 'How do we kick off a project?',
        a: 'Reach out via our Contact Us page or email infotivesolutions@gmail.com to arrange an intro call.',
      },
    ],
    ctaHeading: 'Ready to scale across Australia?',
    ctaText: 'Let’s streamline your operations and grow your online presence with our integrated digital team.',
  },
  {
    slug: 'singapore',
    path: '/locations/singapore',
    name: 'Singapore',
    shortName: 'Singapore',
    city: 'Singapore',
    region: 'Southeast Asia',
    flag: '/pictures/flags-logo/singapore-flag.svg',
    timezone: 'SGT (UTC+8)',
    workingWindow: '2.5-hour offset from India HQ for fast daily collaboration',
    badge: 'SOUTHEAST ASIA HUB',
    title: 'AI Automation, Website Development, Digital Marketing & Video Production in Singapore | Infotive Solutions',
    description:
      'Helping businesses in Singapore streamline operations, build a strong online presence, and scale faster across APAC with AI Automation, Website Development, Digital Marketing, and Video Production.',
    heroHeading: 'Agile AI, web, marketing & video for Singapore & APAC',
    heroLead:
      'From startups to regional headquarters in Singapore, we deliver AI Automation, Website Development, Digital Marketing, and Video Production built for speed, precision, and Southeast Asian expansion.',
    introEyebrow: 'Singapore • APAC',
    introHeading: 'Engineered for regional scale from Singapore',
    introText: CORE_SPECIALTIES_TAGLINE,
    highlights: [
      { label: 'Market Focus', value: 'Singapore', detail: 'Launchpad for Southeast Asia & APAC growth' },
      { label: 'Time Sync', value: 'SGT (UTC+8)', detail: 'Strong daily overlap with our India HQ' },
      { label: 'Compliance', value: 'PDPA Aware', detail: 'Thoughtful data handling across web & AI' },
      { label: 'Full Stack', value: '4 Core Pillars', detail: 'AI Automation, Web, Marketing & Video' },
    ],
    services: buildCoreServices('Singapore & APAC'),
    industries: buildIndustries('APAC'),
    whyPoints: [
      {
        title: 'APAC-Ready Web & Marketing',
        text: 'Fast, SEO-friendly websites and targeted digital marketing built to reach decision-makers in Singapore and across Southeast Asia.',
      },
      {
        title: 'Operational Speed With AI Automation',
        text: 'Streamline lead qualification, onboarding, support, and internal reporting so lean regional teams do more with less.',
      },
      {
        title: 'Crisp Video & Brand Storytelling',
        text: 'Product explainers, executive thought-leadership clips, and campaign reels crafted to stand out on LinkedIn, YouTube, and web.',
      },
    ],
    faqs: [
      {
        q: 'Do you support regional campaigns run out of Singapore?',
        a: 'Yes. We help Singapore-based HQs run web, marketing, automation, and video initiatives targeting markets across APAC.',
      },
      {
        q: 'How is the time-zone overlap with Singapore?',
        a: 'Singapore (UTC+8) is just 2.5 hours ahead of our India HQ, enabling effortless same-day reviews and quick turnaround.',
      },
      {
        q: 'What types of videos do you produce?',
        a: 'We produce brand films, SaaS explainers, social media reels, ad creatives, and motion graphics designed to convert online audiences.',
      },
    ],
    ctaHeading: 'Growing your business from Singapore?',
    ctaText: 'Let’s pair AI Automation, modern web engineering, marketing, and video to scale across APAC.',
  },
  {
    slug: 'japan',
    path: '/locations/japan',
    name: 'Japan',
    shortName: 'Japan',
    city: 'Tokyo',
    region: 'East Asia',
    flag: '/pictures/flags-logo/japan-flag.svg',
    timezone: 'JST (UTC+9)',
    workingWindow: 'Smooth daily overlap with Tokyo, Osaka & Yokohama teams',
    badge: 'EAST ASIA HUB',
    title: 'AI Automation, Website Development, Digital Marketing & Video Production in Japan | Infotive Solutions',
    description:
      'High-quality AI Automation, Website Development, Digital Marketing, and Video Production for companies in Tokyo, Osaka, and across Japan.',
    heroHeading: 'Crafted AI, web, marketing & video for Japan’s innovators',
    heroLead:
      'Supporting companies across Tokyo, Osaka, and global Japanese brands, we specialize in AI Automation, Website Development, Digital Marketing, and Video Production focused on reliability, polish, and scale.',
    introEyebrow: 'Japan • Tokyo',
    introHeading: 'Attention to detail meets scalable digital growth',
    introText: CORE_SPECIALTIES_TAGLINE,
    highlights: [
      { label: 'Market Focus', value: 'Tokyo & Japan', detail: 'Supporting domestic & global-facing brands' },
      { label: 'Time Zone', value: 'JST (UTC+9)', detail: 'Consistent morning/afternoon overlap with India' },
      { label: 'Localization', value: 'JP / EN Ready', detail: 'Clean layouts tuned for Japanese & English' },
      { label: 'Quality', value: '4 Core Pillars', detail: 'AI Automation, Web, Marketing & Video' },
    ],
    services: buildCoreServices('Japanese'),
    industries: buildIndustries('Japanese'),
    whyPoints: [
      {
        title: 'Clean, Trust-Centered Web Craft',
        text: 'High-clarity layouts, crisp typography, mobile optimization, and fast load speeds engineered for discerning Japanese audiences.',
      },
      {
        title: 'Smart AI Operational Efficiency',
        text: 'Automate repetitive support, document handling, CRM updates, and internal workflows to help lean teams focus on higher-value work.',
      },
      {
        title: 'Visual Storytelling & Global Reach',
        text: 'Polished product videos and digital marketing campaigns that bridge Japanese excellence with international customers.',
      },
    ],
    faqs: [
      {
        q: 'Can you build bilingual Japanese and English websites?',
        a: 'Yes. We design clean, responsive interfaces tailored to support both Japanese and English typography and messaging.',
      },
      {
        q: 'Do you help Japanese companies market internationally?',
        a: 'Yes. Through Digital Marketing, Website Development, and Video Production, we help brands expand into North America, Europe, and APAC.',
      },
      {
        q: 'How do we collaborate smoothly across time zones?',
        a: 'JST (UTC+9) overlaps comfortably with our India HQ for scheduled syncs, backed by structured written updates and clear milestones.',
      },
    ],
    ctaHeading: 'Building your next growth chapter in Japan?',
    ctaText: 'Reach out to explore AI Automation, Website Development, Digital Marketing, and Video Production.',
  },
  {
    slug: 'uk',
    path: '/locations/uk',
    name: 'United Kingdom',
    shortName: 'UK',
    city: 'London',
    region: 'Europe',
    flag: '/pictures/flags-logo/UK.svg',
    timezone: 'GMT / BST',
    workingWindow: 'Direct overlap with London, Manchester & UK working hours',
    badge: 'UK HUB',
    title: 'AI Automation, Website Development, Digital Marketing & Video Production in UK | Infotive Solutions',
    description:
      'Helping businesses across London, Manchester, Birmingham & the UK streamline operations, build a strong online presence, and scale faster with AI Automation, Website Development, Digital Marketing, and Video Production.',
    heroHeading: 'Scale faster across the UK with AI, web, marketing & video',
    heroLead:
      'Partnering with ambitious businesses in London, Manchester, Edinburgh, and across the United Kingdom, we combine AI Automation, Website Development, Digital Marketing, and Video Production into one growth-focused engine.',
    introEyebrow: 'United Kingdom • London',
    introHeading: 'Practical innovation for competitive UK markets',
    introText: CORE_SPECIALTIES_TAGLINE,
    highlights: [
      { label: 'Market Focus', value: 'London & UK', detail: 'Serving England, Scotland, Wales & NI' },
      { label: 'Compliance', value: 'UK GDPR Ready', detail: 'Privacy-conscious tracking, web & AI setups' },
      { label: 'Time Zone', value: 'GMT / BST', detail: 'Consistent daily overlap with UK office hours' },
      { label: 'Growth Stack', value: '4 Core Pillars', detail: 'AI Automation, Web, Marketing & Video' },
    ],
    services: buildCoreServices('UK'),
    industries: buildIndustries('UK'),
    whyPoints: [
      {
        title: 'UK GDPR & Accessibility Aligned',
        text: 'Websites, marketing analytics, and AI workflows designed with UK GDPR expectations and WCAG accessibility best practices.',
      },
      {
        title: 'Full-Funnel Digital Growth',
        text: 'We connect your website directly to SEO, paid acquisition, video creatives, and automated follow-up sequences.',
      },
      {
        title: 'Responsive UK Collaboration',
        text: 'Easy afternoon/morning syncs, transparent sprint updates, and a dedicated focus on measurable commercial outcomes.',
      },
    ],
    faqs: [
      {
        q: 'Do you work with businesses outside London?',
        a: 'Yes. We collaborate with startups, SMEs, and enterprises across Manchester, Birmingham, Bristol, Leeds, Edinburgh, and beyond.',
      },
      {
        q: 'Can you help us replace manual admin with AI Automation?',
        a: 'Yes. We design custom AI workflows for lead capture, customer support, document processing, CRM syncing, and reporting.',
      },
      {
        q: 'How can we get a quote for our UK project?',
        a: 'Share your goals on our Contact Us page or email infotivesolutions@gmail.com for a tailored proposal.',
      },
    ],
    ctaHeading: 'Ready to grow your UK brand online?',
    ctaText: 'Let’s align AI Automation, Website Development, Digital Marketing, and Video Production for faster results.',
  },
  {
    slug: 'germany',
    path: '/locations/germany',
    name: 'Germany',
    shortName: 'Germany',
    city: 'Berlin',
    region: 'DACH, European Union',
    flag: '/pictures/flags-logo/germany-flag.svg',
    timezone: 'CET / CEST',
    workingWindow: 'Smooth overlap with Berlin, Munich, Hamburg & Frankfurt',
    badge: 'DACH REGION HUB',
    title: 'AI Automation, Website Development, Digital Marketing & Video Production in Germany | Infotive Solutions',
    description:
      'Infotive Solutions supports companies in Berlin, Munich, Hamburg & Frankfurt with AI Automation, Website Development, Digital Marketing, and Video Production.',
    heroHeading: 'Reliable AI, web, marketing & video for German businesses',
    heroLead:
      'Serving startups, Mittelstand companies, and enterprises across Berlin, Munich, Hamburg, and Frankfurt, we deliver AI Automation, Website Development, Digital Marketing, and Video Production engineered for efficiency and growth.',
    introEyebrow: 'Germany • Berlin',
    introHeading: 'Efficiency, clarity, and scalable growth for DACH',
    introText: CORE_SPECIALTIES_TAGLINE,
    highlights: [
      { label: 'Market Focus', value: 'Berlin & DACH', detail: 'Covering Munich, Hamburg, Frankfurt & Cologne' },
      { label: 'Compliance', value: 'GDPR / DSGVO', detail: 'Privacy-first web analytics, consent & AI flows' },
      { label: 'Multilingual', value: 'DE / EN Ready', detail: 'Bilingual websites, ads & video storytelling' },
      { label: 'Time Zone', value: 'CET / CEST', detail: 'Real-time sync during European office hours' },
    ],
    services: buildCoreServices('German'),
    industries: buildIndustries('German'),
    whyPoints: [
      {
        title: 'DSGVO / GDPR-Conscious Architecture',
        text: 'We build websites, marketing tracking, and AI workflows with strong respect for German data privacy expectations.',
      },
      {
        title: 'Operational Efficiency Through AI',
        text: 'Streamline lead qualification, onboarding, customer communication, and reporting so teams spend time on high-impact work.',
      },
      {
        title: 'Integrated Brand & Demand Generation',
        text: 'Unify fast web experiences, targeted SEO/paid marketing, and crisp video production to win DACH and global buyers.',
      },
    ],
    faqs: [
      {
        q: 'Do you build German and English bilingual websites?',
        a: 'Yes. We create scalable German/English sites and marketing funnels tailored for both domestic and international audiences.',
      },
      {
        q: 'Are your web and marketing setups mindful of DSGVO/GDPR?',
        a: 'Yes. We emphasize clean consent flows, minimal data collection, and privacy-respecting automation practices.',
      },
      {
        q: 'Which German industries do you support?',
        a: 'We work with SaaS, FinTech, Healthcare, EdTech, B2B services, and fast-growing digital brands across Germany.',
      },
    ],
    ctaHeading: 'Scaling operations and growth in Germany?',
    ctaText: 'Talk to us about AI Automation, Website Development, Digital Marketing, and Video Production.',
  },
  {
    slug: 'india',
    path: '/locations/india',
    name: 'India',
    shortName: 'India',
    city: 'Global HQ',
    region: 'South Asia',
    flag: '/pictures/flags-logo/india-flag.svg',
    timezone: 'IST (UTC+5:30)',
    workingWindow: 'Full-day IST hub supporting domestic & 12+ global markets',
    badge: 'GLOBAL HQ',
    title: 'AI Automation, Website Development, Digital Marketing & Video Production in India | Infotive Solutions',
    description:
      'Infotive Solutions HQ in India delivers AI Automation, Website Development, Digital Marketing, and Video Production—helping businesses streamline operations, build a strong online presence, and scale faster.',
    heroHeading: 'Our global HQ powering AI, web, marketing & video',
    heroLead:
      'Headquartered in India and trusted worldwide, Infotive Solutions specializes in AI Automation, Website Development, Digital Marketing, and Video Production—helping Indian and international businesses streamline operations, build a strong online presence, and scale faster.',
    introEyebrow: 'India • Global HQ',
    introHeading: 'Where engineering precision meets creative momentum',
    introText: CORE_SPECIALTIES_TAGLINE,
    highlights: [
      { label: 'Role', value: 'Global HQ', detail: 'Serving India & international client markets' },
      { label: 'Time Zone', value: 'IST (UTC+5:30)', detail: 'Flexible overlap across APAC, GCC, EU & US' },
      { label: 'Core Stack', value: '4 Core Pillars', detail: 'AI Automation, Web, Marketing & Video' },
      { label: 'Approach', value: 'ROI Focused', detail: 'Streamlined ops, strong presence & rapid scale' },
    ],
    services: buildCoreServices('Indian & global'),
    industries: buildIndustries('Indian'),
    whyPoints: [
      {
        title: 'Direct Access to Our Core Team',
        text: 'Work directly with the AI engineers, web developers, digital marketers, and video creators building your growth engine.',
      },
      {
        title: 'Unified Strategy Across All Four Pillars',
        text: 'Combine AI Automation, Website Development, Digital Marketing, and Video Production into one cohesive brand and revenue system.',
      },
      {
        title: 'Built for Local & Global Ambition',
        text: 'Whether you are scaling across India or expanding into the US, Europe, GCC, or APAC, our delivery adapts to your target market.',
      },
    ],
    faqs: [
      {
        q: 'What does Infotive Solutions specialize in?',
        a: 'We specialize in AI Automation, Website Development, Digital Marketing, and Video Production—helping businesses streamline operations, build a strong online presence, and scale faster.',
      },
      {
        q: 'Do you work with both Indian startups and international clients?',
        a: 'Yes. From our India HQ, we partner with ambitious startups, SMEs, and enterprises locally as well as across North America, Europe, the Middle East, and Asia-Pacific.',
      },
      {
        q: 'How do we get started?',
        a: 'Send us your project details through the Contact Us page or email infotivesolutions@gmail.com to book a discovery call.',
      },
    ],
    ctaHeading: 'Let’s build your growth engine from India to the world',
    ctaText: 'Connect with our HQ team to discuss AI Automation, Website Development, Digital Marketing, or Video Production.',
  },
];

export const COUNTRY_BY_SLUG = Object.fromEntries(COUNTRIES.map((c) => [c.slug, c]));
export const MAP_ID_TO_COUNTRY_PATH = {
  IN: '/locations/india',
  US: '/locations/united-states',
  GB: '/locations/uk',
  DE: '/locations/germany',
  CH: '/locations/switzerland',
  SA: '/locations/saudi-arabia',
  AE: '/locations/uae',
  JP: '/locations/japan',
  SG: '/locations/singapore',
  AU: '/locations/australia',
};
