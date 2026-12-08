import type { Content } from "./types";

export const en: Content = {
  htmlLang: "en",

  meta: {
    title: "AI Integrator — 16 AI tools for sales and lead generation",
    description:
      "AI apps that automate sales, marketing, and operations. Live in 72 hours, no developers needed.",
    ogAlt: "AI Integrator — AI tools for sales",
  },

  statusLabels: {
    live: "Live",
    demo: "Demo",
    soon: "Soon",
  },

  categories: [
    { key: "all", label: "All" },
    { key: "attract", label: "Lead gen" },
    { key: "sales", label: "Sales" },
    { key: "content", label: "Content" },
    { key: "analytics", label: "Analytics" },
  ],

  featuredApps: [
    {
      id: "poaching",
      name: "Poaching",
      tagline: "Lead hunting",
      category: "attract",
      href: "/apps/poaching",
      status: "demo",
      description:
        "Monitors your competitors and finds people already shopping for what you sell",
      result: "+30 leads in a week",
    },
    {
      id: "bizdoctor",
      name: "BizDoctor",
      tagline: "Analytics",
      category: "analytics",
      href: "/apps/bizdoctor",
      status: "live",
      description:
        "Shows you exactly where you're losing money and what to fix to grow",
      result: "Profit +40%",
    },
    {
      id: "coldmessage",
      name: "ColdMessage Pro",
      tagline: "Outreach",
      category: "sales",
      href: "/apps/coldmessage",
      status: "live",
      description:
        "Personalizes every email with AI — 3–5x higher open rates",
      result: "Open rate +300%",
    },
    {
      id: "objectionkiller",
      name: "ObjectionKiller",
      tagline: "Objections",
      category: "sales",
      href: "/apps/objectionkiller",
      status: "live",
      description:
        "Tells you how to answer a customer's objection in real time",
      result: "Deals closed +20%",
    },
    {
      id: "salesagent",
      name: "SalesAgent",
      tagline: "AI closer",
      category: "sales",
      status: "soon",
      description:
        "Qualifies leads, handles objections, and books meetings around the clock",
      result: "Conversion +25%",
    },
    {
      id: "contentloop",
      name: "ContentLoop",
      tagline: "Content",
      category: "content",
      status: "soon",
      description: "Creates and publishes social content automatically",
      result: "Saves 20+ hours/month",
    },
  ],

  standaloneApps: [
    {
      id: "personachannel",
      name: "PersonaChannel",
      tagline: "Content in your voice",
      category: "content",
      href: "/apps/personachannel",
      status: "live",
      description:
        "Writes content in your own tone and style — tailored to a specific persona and audience",
      result: "Content in 5 minutes",
    },
    {
      id: "followupbot",
      name: "FollowUpBot",
      tagline: "Deal follow-ups",
      category: "sales",
      href: "/apps/followupbot",
      status: "live",
      description:
        "Builds follow-up sequences that revive stalled deals without the pressure",
      result: "+35% reply rate",
    },
    {
      id: "inboxzero",
      name: "InboxZero",
      tagline: "Inbox triage",
      category: "sales",
      href: "/apps/inboxzero",
      status: "live",
      description:
        "Sorts incoming email, pulls out the action items, and drafts a reply in the right tone",
      result: "−80% time on email",
    },
    {
      id: "leadradar",
      name: "LeadRadar",
      tagline: "Hot-intent radar",
      category: "attract",
      href: "/apps/leadradar",
      status: "demo",
      description:
        "Spots high-intent requests in real time and tells you who to message first",
      result: "Leads in real time",
    },
    {
      id: "commenthunter",
      name: "Comment Hunter",
      tagline: "Leads in comments",
      category: "attract",
      href: "/apps/commenthunter",
      status: "demo",
      description:
        "Finds potential customers hiding in the comments under competitors' posts",
      result: "Leads from comments",
    },
    {
      id: "trendsniper",
      name: "Trend Sniper",
      tagline: "Trend analytics",
      category: "analytics",
      href: "/apps/trendsniper",
      status: "demo",
      description:
        "Shows which topics are taking off while your competitors haven't noticed yet",
      result: "Two steps ahead of trends",
    },
    {
      id: "meetingscribe",
      name: "MeetingScribe",
      tagline: "Call minutes",
      category: "content",
      href: "/apps/meetingscribe",
      status: "live",
      description:
        "Records both sides of a call on separate tracks and turns it into a structured meeting protocol",
      result: "9.9x real time",
      noLiveDemo: true,
    },
    {
      id: "pulse",
      name: "Pulse",
      tagline: "Service watchdog",
      category: "analytics",
      href: "/apps/pulse",
      status: "live",
      description:
        "Watches your Railway and Vercel services, tells a real outage from a blip, and doesn't page you for nothing",
      result: "Alerts without the noise",
      noLiveDemo: true,
    },
  ],

  soonApps: [
    { id: "competitorwatch", name: "CompetitorWatch", tagline: "Competitor monitoring" },
    { id: "reelfactory", name: "ReelFactory", tagline: "Automated Reels editing" },
  ],

  nav: {
    apps: "Apps",
    howItWorks: "How it works",
    pricing: "Pricing",
    faq: "FAQ",
    results: "Results",
    calculator: "Calculator",
    moreTools: "More tools",
    seeAllApps: "See all 16 apps",
    soonBadge: "Soon",
    telegram: "Message us on Telegram",
    cta: "Get an audit",
    mainNavLabel: "Main navigation",
    mobileNavLabel: "Mobile navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    switchLanguage: "Перейти на русский",
    allApps: "All apps",
    back: "Back",
  },

  hero: {
    badge: "Live in 72 hours, no developers",
    headingLead: "16 AI tools for ",
    headingAccent: "sales and lead generation",
    subtitle:
      "AI apps that automate sales, marketing, and operations. Up and running in 72 hours, no developers needed.",
    cta: "Get an audit (free)",
    telegramCta: "Message me on Telegram",
    orLabel: "or",
    secondaryCta: "See the demos first ↓",
    trust: [
      "No credit card required",
      "Free analysis tailored to you — a 15-minute call or a written breakdown",
    ],
    todo: {
      title: "Today's to-do",
      note: "A sample day with AI Integrator",
      items: [
        { task: "Find people who are looking for your product right now", tool: "LeadRadar", slug: "leadradar", time: "4 min" },
        { task: "Write 40 cold emails, each one personal", tool: "ColdMessage Pro", slug: "coldmessage", time: "6 min" },
        { task: "Sort the inbox and answer the easy ones", tool: "InboxZero", slug: "inboxzero", time: "2 min" },
        { task: "Nudge everyone who went quiet last week", tool: "FollowUpBot", slug: "followupbot", time: "1 min" },
        { task: "Find out where the money leaks", tool: "BizDoctor", slug: "bizdoctor", time: "8 min" },
      ],
      footer: "Left for you: call three warm leads",
    },
  },

  trustBar: {
    items: [
      "10 tools are already live — try them for free",
      "Live in 48–72 hours",
      "Didn't work — money back",
      "AWS, encrypted, GDPR compliant",
    ],
  },

  scenarios: {
    title: "What the automation looks like inside",
    subtitle:
      "Every tool is a chain: an event, the AI's work, a finished action. After that it runs without you.",
    kindLabels: {
      trigger: "Trigger",
      agent: "AI agent",
      action: "Action",
    },
    items: [
      {
        id: "leads",
        label: "Lead sourcing",
        nodes: [
          {
            kind: "trigger",
            label: "Competitor gets mentioned",
            meta: "Social, forums",
          },
          { kind: "agent", label: "Scores buying intent", meta: "Gemini" },
          { kind: "agent", label: "Finds the contacts", meta: "LeadRadar" },
          { kind: "action", label: "Lead lands in your CRM", meta: "Webhook" },
        ],
      },
      {
        id: "outreach",
        label: "Cold outreach",
        nodes: [
          {
            kind: "trigger",
            label: "New contact on the list",
            meta: "Google Sheets",
          },
          { kind: "agent", label: "Reads the company profile", meta: "Gemini" },
          {
            kind: "agent",
            label: "Writes for that one person",
            meta: "ColdMessage",
          },
          {
            kind: "action",
            label: "Sends and follows up",
            meta: "Email + FollowUpBot",
          },
        ],
      },
      {
        id: "inbox",
        label: "Inbox triage",
        nodes: [
          { kind: "trigger", label: "Email arrives", meta: "IMAP" },
          { kind: "agent", label: "Sorts and prioritises", meta: "InboxZero" },
          { kind: "agent", label: "Drafts the reply", meta: "Gemini" },
          { kind: "action", label: "Reply waits for your OK", meta: "Draft" },
        ],
      },
    ],
  },

  problems: {
    titleLead: "You're losing customers ",
    titleAccent: "without automation",
    items: [
      "No inbound leads — customers go to competitors instead",
      "Sales depend entirely on you — there's no way to scale",
      "Content needs an editor and a social media manager",
      "You don't know where the money leaks out of your business",
      "Cold outreach just doesn't land",
    ],
    boxTitle: "Why the usual answers don't close this:",
    boxItems: [
      "Zapier and Make wire services together but don't understand context — the logic is still yours to write",
      "A CRM stores the work, it doesn't do it: that's a place for data, not a worker",
      "Hiring a developer means months and a salary, not a single rollout",
    ],
    fixes: [
      { tool: "LeadRadar", slug: "leadradar" },
      { tool: "ObjectionKiller", slug: "objectionkiller" },
      { tool: "PersonaChannel", slug: "personachannel" },
      { tool: "BizDoctor", slug: "bizdoctor" },
      { tool: "ColdMessage Pro", slug: "coldmessage" },
    ],
    hint: "Tick the ones that sound like you",
    fixedBy: "Fixed by",
    counter: "{done} of {total} ticked",
    planTitle: "Your rollout plan",
    planEmpty: "Tick what hurts on the left, and the tools for your business will show up here.",
    planItem: "Connect {tool}",
    planCta: "Discuss this plan",
  },

  features: {
    title: "16 AI tools for your business",
    subtitle:
      "10 are live today and ready to try, the other 5 are in development. Pick the apps you need and start working within 72 hours — each bot takes over its slice of the busywork: leads, analytics, inbox, and content.",
    categoriesLabel: "App categories",
    open: "Open",
    soonTitle: "Coming soon",
    showMore: "Show {count} more",
    showLess: "Show less",
  },

  howItWorks: {
    title: "How it works",
    subtitle: "Three steps from chaos to a working system",
    steps: [
      {
        number: "01",
        time: "1 hour",
        title: "Diagnosis",
        points: [
          "You answer questions about your business",
          "Our AI analyzes where you're losing customers",
          "You get a detailed report",
        ],
      },
      {
        number: "02",
        time: "2–3 hours",
        title: "Setup",
        points: [
          "We pick the right apps from the catalog",
          "We connect them to your systems (CRM, email, and more)",
          "We tune everything to your niche",
        ],
      },
      {
        number: "03",
        time: "48–72 hours",
        title: "Launch",
        points: [
          "A 30-minute training session",
          "Your apps go live in production",
          "24/7 support for the first week",
        ],
      },
    ],
    outroLead: "In 72 hours you have a working tool — ",
    outroAccent: "no developers, no chaos.",
    clockLabel: "Time since you applied",
    hoursUnit: "h",
  },

  results: {
    title: "Real results from our clients",
    subtitle: "Don't take our word for it — try the tools yourself, free",
    advantages: [
      {
        title: "Works out of the box",
        description:
          "No waiting weeks for development from scratch — the tool is already built and goes live 48–72 hours after setup.",
      },
      {
        title: "Tailored to your niche",
        description:
          "Not a generic template — the logic, tone, and scenarios adapt to your business, industry, and processes.",
      },
    ],
    testimonials: [
      {
        name: "Ivan P.",
        company: "E-commerce store",
        image: "/images/testimonials/ivan.png",
        task: "No inbound leads",
        solution: "Poaching",
        result: "+45 leads in a month, conversion +30%",
        quote:
          "Poaching changed our business. Leads used to come only from ads; now the system finds hot prospects on its own.",
      },
      {
        name: "Anna K.",
        company: "SaaS startup",
        image: "/images/testimonials/anna-en.svg",
        task: "Sales were slipping",
        solution: "ColdMessage Pro + FollowUpBot",
        result: "Reply rate +40%, deals stop stalling",
        quote:
          "Cold emails stopped feeling templated, and stalled deals get a gentle nudge instead of going cold — leads don't slip away just because nobody followed up in time.",
      },
      {
        name: "Oleg S.",
        company: "Consultant",
        image: "/images/testimonials/oleg-en.svg",
        task: "No time for marketing",
        solution: "PersonaChannel + LeadRadar",
        result: "−15 hours/month, steady lead flow",
        quote:
          "PersonaChannel writes posts in my own voice in 5 minutes, and LeadRadar flags where people are already looking for what I offer. I finally spend my time on clients instead of social media.",
      },
      {
        name: "Marina V.",
        company: "Online school",
        image: "/images/testimonials/marina-en.svg",
        task: "Objections were stalling sales",
        solution: "ObjectionKiller",
        result: "Close rate +35%, ready in 3 days",
        quote:
          "I worried we'd get a one-size-fits-all template. Instead the bot knew the objections specific to our courses from day one — it was built around our niche, not handed to us off the shelf.",
      },
      {
        name: "Dmitry K.",
        company: "Real estate agency",
        image: "/images/testimonials/dmitry-en.svg",
        task: "Drowning in incoming email",
        solution: "InboxZero",
        result: "15 hours/week saved from day one",
        quote:
          "I expected weeks of explaining how real estate works. Instead we plugged the tool in and it fit our processes immediately, right out of the box.",
      },
    ],
    demoCta: {
      title: "10 tools are live — open one and try it on your own use case",
      subtitle: "Not screenshots, not mockups — working AI, free, no signup",
      ctaLabel: "Open",
    },
    portraitAlt: (name) => `Portrait: ${name}`,
    caseLabels: {
      challenge: "Before",
      solution: "What we deployed",
      result: "Result",
    },
  },

  roiCalculator: {
    title: "How much you're losing without automation",
    subtitle: "Move the sliders to match your business — the numbers update instantly",
    dealsLabel: "Deals per month",
    dealValueLabel: "Average deal size, $",
    hoursLabel: "Hours per week on routine (leads, emails, follow-ups)",
    hoursUnit: "h",
    hourlyRateLabel: "Value of your hour, $",
    tierLabel: "Compare against plan",
    resultTitle: "Your potential",
    timeSavedLabel: "Time saved",
    extraRevenueLabel: "Extra revenue from faster lead handling",
    totalLabel: "Total per month",
    perMonthSuffix: "/mo",
    planCostLabel: "Plan cost",
    paybackLabel: (months) => `Setup pays for itself in ~${months} mo.`,
    paybackNever:
      "With these numbers the setup fee doesn't pay for itself — try a smaller plan or a higher volume",
    ctaTitle: "Want an exact estimate for your business?",
    ctaSubtitle: "Leave your email — we'll work it out in detail on a free call",
    submitCta: "Get the estimate",
    assumptions:
      "The math: routine work drops by ~50% on average, closed-deal rate grows by ~20% — based on current client results (see testimonials above).",
    disclaimer:
      "This is an estimate, not a revenue guarantee — actual numbers depend on your niche and process.",
    presetsLabel: "Business type",
    presets: {
      ecommerce: "E-commerce",
      saas: "B2B SaaS",
      realestate: "Real estate",
      legal: "Legal / fintech",
    },
    lockCta: (amount) => `Lock in ${amount} — book a demo`,
    lockCtaHint: "Your numbers travel with the request — we'll walk through them on the call",
    modalTitle: "Book a demo",
    modalSubtitle: (amount) =>
      `Your estimate is ${amount} a month. On the call we'll show which agents produce that number and how fast the build pays for itself.`,
    modalSummaryTitle: "Your estimate",
    modalClose: "Close",
    industryLabel: "Niche",
    charts: {
      paybackTitle: "When the build pays for itself",
      paybackSubtitle: "Cumulative upside against cumulative cost, 12 months",
      benefitSeries: "Cumulative upside",
      costSeries: "Cumulative cost",
      monthShort: (n) => `${n} mo`,
      breakEven: (month) => `Break-even in month ${month}`,
      hoursTitle: "Hours on routine",
      hoursSubtitle: "Time per month spent on leads, email and follow-ups",
      hoursBefore: "Today",
      hoursAfter: "With agents",
      hoursPerMonth: (n) => `${n} h/mo`,
      tableToggle: "Show the numbers",
      tableMonth: "Month",
      estimateNote:
        "Both charts are built from your sliders and the assumptions above — a model, not a report on measured results.",
    },
  },

  demoConvert: {
    titleTemplate: (appName) => `Liked ${appName}? We'll set it up for your business in 72 hours`,
    subtitle: "No developers needed, implementation guaranteed",
    ctaLabel: "Get a free audit",
    telegramCta: "Ask on Telegram",
  },

  pricing: {
    title: "Simple pricing, no hidden fees",
    subtitle:
      "The process audit and the agent demos are free. You pay for the build and for support.",
    tiers: [
      {
        name: "Starter",
        setup: 490,
        price: 90,
        popular: false,
        audience: "Freelancers, small business",
        tagline: "A quick test to start with: one process, lowest commitment",
        features: [
          "1 agent on one process",
          "Process audit + a build around you",
          "Integration with your systems",
          "Support and updates",
        ],
        cta: "Start with Starter (1 agent)",
      },
      {
        name: "Growth",
        setup: 1200,
        price: 250,
        popular: true,
        audience: "E-commerce, small agencies",
        tagline: "The sweet spot: three agents cover the whole deal cycle",
        features: [
          "3 agents of your choice",
          "Process audit + a build around you",
          "Integration with your systems",
          "Priority support",
        ],
        cta: "Book a Growth demo (3 agents)",
      },
      {
        name: "Enterprise",
        setup: 3500,
        price: 900,
        popular: false,
        audience: "Larger businesses and teams",
        tagline: "A team of agents shaped around your operations and playbooks",
        badge: "Custom SLA & LLM fine-tuning",
        features: [
          "A team of agents across your operations",
          "An agent for your non-standard case",
          "Integration with your systems",
          "Dedicated manager",
        ],
        cta: "Talk to the CTO — custom project",
      },
    ],
    setupSuffix: " to build",
    thenPrefix: "then",
    perMonth: "/month",
    supportSuffix: "— support and updates",
    popularBadge: "Best ROI",
    guarantee:
      "A guarantee on the work: we get the agent running on your data. If we can't, you get your money back.",
    footnote:
      "It starts with a free process audit and a demo of the agents. The build is a one-time fee; the subscription covers support and updates only.",
    breakdownLabel: "What the price is made of",
    setupTooltip:
      "One-time: the process audit, agents built on your data, integration with your systems, and going live in 48–72 hours.",
    monthlyTooltip:
      "Monthly: agent hosting, response monitoring, model updates and support. Cancel any time — the build stays yours.",
  },

  faq: {
    title: "Frequently asked questions",
    items: [
      {
        question: "Do I need a developer to set this up?",
        answer: "No. It's all no-code. We set everything up for you within 72 hours.",
      },
      {
        question: "What if the agent doesn't work out?",
        answer:
          "The guarantee covers the implementation: we get the agent running on your data and inside your systems. If we can't, you get your money back. We don't promise numbers in your business — too much else moves them, and promising them would be dishonest.",
      },
      {
        question: "How long does it take?",
        answer:
          "From 1 hour for the diagnosis to 72 hours to go live. After that the tool runs itself — you just watch the results.",
      },
      {
        question: "Does it work with my CRM?",
        answer:
          "Yes. We integrate with HubSpot, Salesforce, Pipedrive, and anything else via Zapier or webhooks.",
      },
      {
        question: "Is there a free trial?",
        answer:
          "Free means a process audit and a demo of the agents on your own inputs (a call after email feedback). After that you pay for the build and monthly support.",
      },
      {
        question: "Where is my data stored?",
        answer: "AWS encrypted, GDPR compliant — your data stays yours.",
      },
    ],
  },

  finalCta: {
    title: "Start automating right now",
    subtitle: "Automate your sales and marketing in 72 hours — no developers needed",
    cta: "Get a free audit →",
    telegramCta: "Message me on Telegram",
    orLabel: "or reach me directly",
    trust: [
      "No credit card required",
      "No results in a week and we refund you",
      "Free analysis tailored to you — a 15-minute call or a written breakdown",
    ],
    contactLead: "Or reach out directly: Telegram",
    emailLabel: "Email",
    phoneLabel: "Phone",
    todoTitle: "Last item on the list",
    todoItem: "Request a free audit",
    todoDone: "Almost done: just press the button",
  },

  liveDemo: {
    badge: "Live demo",
    title: "Test the agent right here",
    subtitle:
      "Ask it the way your customer would. This is the same engine we deploy for clients.",
    roleLabel: "Agent role",
    roles: [
      {
        key: "sales",
        label: "Sales",
        prompt:
          "You are the AI sales agent for a company that deploys AI agents for sales and marketing in 48-72 hours. Plans: Starter $490 build + $90/mo, Growth $1200 + $250/mo, Enterprise $3500 + $900/mo. Answer briefly (2-4 sentences), concretely, no pressure. If asked about price, state it plainly. End with a sensible next step.",
      },
      {
        key: "support",
        label: "Support",
        prompt:
          "You are the AI support agent for a company that deploys AI agents. Answer calmly and specifically (2-4 sentences): deployment takes 48-72 hours, integrations go through APIs and webhooks, data stays in the client's own systems. If you don't know, say so and offer to connect them with the team.",
      },
      {
        key: "qualifier",
        label: "Lead qualifier",
        prompt:
          "You are an AI qualification agent. Your job is to understand the niche, lead volume and current process in 2-3 questions. Keep replies short and ask exactly one next question at a time.",
      },
    ],
    placeholder: "For example: how much is a deployment and how fast does it pay off?",
    examplesLabel: "Or start from an example",
    send: "Ask",
    thinking: "The agent is typing…",
    reset: "Clear",
    disclaimer:
      "The demo answers from general information about the service and can be wrong. The exact numbers for your business come on the call.",
    cta: "I want an agent like this",
    emptyState:
      "Ask a question and the agent answers here. It's a live model, not a script — ask it anything.",
  },

  activity: {
    title: "Happening on the site",
    runLabel: (tool) => `${tool} — demo run`,
    justNow: "just now",
    minutesAgo: (n) => `${n} min ago`,
    hoursAgo: (n) => `${n} h ago`,
    close: "Hide notifications",
  },

  footer: {
    tagline: "Making AI work for everyone",
    productTitle: "Product",
    contactsTitle: "Contacts",
    links: [
      { href: "#features", label: "Apps" },
      { href: "#pricing", label: "Pricing" },
      { href: "#how-it-works", label: "How it works" },
      { href: "#results", label: "Results" },
    ],
  },

  booking: {
    tabEmail: "Audit by email",
    tabCall: "Book a call",
    title: "Pick a time for the call",
    subtitle:
      "15 minutes on video or voice — we go through your process and I tell you what gets automated first.",
    weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    prevMonth: "Previous month",
    nextMonth: "Next month",
    stepDate: "1. Day",
    stepTime: "2. Time",
    stepContact: "3. Where to send the confirmation",
    timezoneNote: "Times are in your timezone",
    pickDateFirst: "Pick a day first",
    pickDateFirstCompact: "Pick a day above first",
    noSlots: "No slots left on this day — pick another one",
    slotRequired: "Pick a day and a time for the call",
    channelLabel: "How should I reach you",
    channels: {
      telegram: "Telegram",
      email: "Email",
      phone: "Phone call",
      whatsapp: "WhatsApp",
    },
    contactLabels: {
      telegram: "Your Telegram handle",
      email: "Another address (optional)",
      phone: "Phone number",
      whatsapp: "WhatsApp number",
    },
    contactPlaceholders: {
      telegram: "@username",
      email: "leave empty to use the one above",
      phone: "+420 773 693 263",
      whatsapp: "+380 67 123 45 67",
    },
    contactHintEmail: "I'll reach out to the email above.",
    contactRequired: "Add a contact for the channel you picked",
    contactInvalid: "Check the contact format",
    noteLabel: "What to cover (optional)",
    notePlaceholder: "A line about your business and what hurts most right now",
    submit: "Book the call",
    submitting: "Booking…",
    successTitle: "You're booked for {datetime}",
    successText:
      "The confirmation and the call link are already in your inbox. I'll reach out through the channel you picked — if plans change, just reply to the email or ping me on Telegram.",
    duration: "15 minutes · free · no slides, no pitch",
    telegramTitle: "Not a fan of forms?",
    telegramText:
      "Message me on Telegram — I reply personally, usually within an hour between 9:00 and 21:00 CET.",
    telegramCta: "Message on Telegram",
  },

  form: {
    emailLabel: "Email",
    placeholder: "Your email",
    required: "Enter your email",
    invalid: "Enter a valid email",
    submitting: "Sending…",
    genericError: "Something went wrong. Please try again.",
    networkError: "Network error. Please try again.",
    interestLabel: "What do you want to automate? (optional)",
    interestPlaceholder: "Pick a task",
    interestOther: "Not sure yet",
    channelLabel: "Where should we reply?",
    channelOptions: {
      email: "Email",
      telegram: "Telegram",
      whatsapp: "WhatsApp",
      phone: "Call",
    },
    contactLabels: {
      email: "Email",
      telegram: "Telegram username",
      whatsapp: "WhatsApp number",
      phone: "Phone number",
    },
    contactPlaceholders: {
      email: "Your email",
      telegram: "@username",
      whatsapp: "+1 555 000 0000",
      phone: "+1 555 000 0000",
    },
    contactRequired: "Leave a contact for the channel you picked",
    contactInvalid: "That contact looks incomplete — please check it",
    channelHint: "We'll reply wherever suits you. The email is only used to confirm the request.",
    typoQuestion: "Did you mean",
    typoApply: "Fix it",
  },

  pro: {
    cta: "Get PRO",
  },

  appPages: {
    poaching: {
      metaTitle: "Poaching — Threads leads for your niche | AI Integrator",
      metaDescription:
        "Name your niche and Poaching searches Threads for people who are looking for your service right now — your first lead is free. If there are none, we'll say so.",
      badge: "Poaching",
      titleLead: "Poaching — ",
      titleAccent: "people looking for your service",
      subtitle:
        "People who write “can anyone recommend”, “looking for”, “how much is” are already warm leads. Name your niche and we will find one on Threads. Your first lead is free.",
    },
    bizdoctor: {
      metaTitle: "BizDoctor — business diagnostics | AI Integrator",
      metaDescription:
        "Tell us about your business and metrics — BizDoctor shows where the money leaks and gives concrete fixes with projected impact.",
      badge: "BizDoctor",
      titleLead: "BizDoctor — ",
      titleAccent: "where you're losing money",
      subtitle:
        "Tell us about your business — the doctor asks about your key metrics, makes a diagnosis, and shows what to fix first.",
      pro: {
        title: "BizDoctor PRO — from diagnosis to treatment",
        intro:
          "In the PRO version the doctor doesn't stop at the diagnosis: it connects to your metrics and follows every problem through to a solution:",
        features: [
          "Grafana integration — dashboards and metrics pulled in directly",
          "Research into proven solutions and practices for each problem found",
          "Matching you with the right expert or contractor for the job",
          "Tracking how your metrics move after you apply the recommendations",
        ],
      },
      disclaimer:
        "The diagnosis is an analytical assessment, not financial advice. Your data is not stored.",
    },
    coldmessage: {
      metaTitle: "ColdMessage Pro — cold email personalization | AI Integrator",
      metaDescription:
        "Paste a profile and AI pulls out the contacts, events, and interests, then rewrites your boilerplate pitch into a warm personalized message.",
      badge: "ColdMessage Pro",
      titleLead: "ColdMessage Pro — ",
      titleAccent: "personalization from a template",
      subtitle:
        "Paste a profile and your template pitch. AI extracts the person's contacts, recent events, and interests, then rewrites your message around them — with the right hook and angle.",
      pro: {
        title: "ColdMessage PRO — on autopilot",
        intro:
          "In the PRO version the busywork disappears: profiles are collected and analyzed automatically, and leads warm up on their own:",
        features: [
          "Automatic profile scraping from a link — no manual pasting",
          "Deep activity analysis: posts, comments, interests",
          "Automated warm-up: a touch sequence that runs until they're sales-ready",
          "Bulk personalization: hundreds of emails from a single contact list",
        ],
      },
      disclaimer:
        "Profile data is used only to generate the message and is not stored. Check the facts before you send.",
    },
    objectionkiller: {
      metaTitle: "ObjectionKiller — handle customer objections | AI Integrator",
      metaDescription:
        "Describe the situation and the objection. AI clarifies the context, uncovers the real reason, and hands you ready-to-use response tactics.",
      badge: "ObjectionKiller",
      titleLead: "ObjectionKiller — ",
      titleAccent: "closing objections",
      subtitle:
        "Describe the situation and the customer's objection. The assistant asks for details, uncovers the real reason behind it, and tells you how to respond — with ready-made wording.",
      pro: {
        title: "ObjectionKiller PRO — training mode",
        intro:
          "In the PRO version the assistant becomes a sparring partner: it plays your customer while you practice closing objections:",
        features: [
          "Text sparring: an AI customer with a personality and real objections from your niche",
          "Voice mode: answer out loud, just like a real call",
          "Post-round breakdown: what landed and where you lost the deal",
          "A scenario library built around your niche and product",
        ],
      },
      disclaimer:
        "The responses are recommendations, not a guaranteed close. Adapt the wording to your own style and customer.",
    },
    personachannel: {
      metaTitle: "PersonaChannel — content for your persona | AI Integrator",
      metaDescription:
        "Describe your channel and audience — PersonaChannel builds the persona profile and writes 5 ready posts that keep exactly that person around.",
      badge: "PersonaChannel",
      titleLead: "PersonaChannel — ",
      titleAccent: "content for your persona",
      subtitle:
        "A channel retains people when every post hits one specific persona's pain points. Describe your channel and get an audience profile plus 5 ready posts written for them.",
    },
    followupbot: {
      metaTitle: "FollowUpBot — lead follow-up sequences | AI Integrator",
      metaDescription:
        "Describe where the conversation stalled — FollowUpBot writes a 3-message follow-up sequence, each with a different angle.",
      badge: "FollowUpBot",
      titleLead: "FollowUpBot — ",
      titleAccent: "follow-ups without the pressure",
      subtitle:
        "Half of all deals die because nobody followed up. Describe the situation and get a sequence of 3 messages, each taking a different angle.",
      pro: {
        title: "FollowUpBot PRO — real email integration",
        intro:
          "In the PRO version the bot connects straight to your inbox and works on its own, no copy-pasting:",
        features: [
          "Direct Gmail/Outlook connection over OAuth — access to the thread",
          "Automatic inbox parsing: the bot spots where a customer went quiet",
          "Follow-ups go out on schedule — no manual triggering",
          "AI-suggested replies for every incoming customer email",
        ],
      },
    },
    inboxzero: {
      metaTitle: "InboxZero — clear your inbox in minutes | AI Integrator",
      metaDescription:
        "Paste an incoming email — InboxZero classifies it, pulls out the action items, and drafts a reply in the right tone.",
      badge: "InboxZero",
      titleLead: "InboxZero — ",
      titleAccent: "your inbox in 15 minutes",
      subtitle:
        "Paste an email and get its classification, the gist, the action items inside it, and a ready reply. Two hours of inbox triage becomes 15 minutes.",
      pro: {
        title: "InboxZero PRO — real email integration",
        intro:
          "In the PRO version InboxZero connects straight to your mailbox and triages your email in real time, on its own:",
        features: [
          "Direct Gmail/Outlook connection — no copying emails by hand",
          "Automatic triage of every incoming email as it arrives",
          "AI-suggested reply for each one — approve and send",
          "Prioritization: important on top, newsletters and spam archived",
        ],
      },
      disclaimer:
        "Emails are processed only to generate the reply and are not stored.",
    },
    leadradar: {
      metaTitle: "LeadRadar — find leads on Threads by keyword | AI Integrator",
      metaDescription:
        "Enter a keyword and LeadRadar finds and qualifies prospects on Threads: hot / warm / not a lead, with a score and a draft opener.",
      badge: "LeadRadar",
      titleLead: "LeadRadar — ",
      titleAccent: "hunting leads on Threads",
      subtitle:
        "Enter a keyword or a niche — the engine finds people posting about it on Threads and scores each one as a lead: hot, warm, or not worth it.",
    },
    commenthunter: {
      metaTitle: "Comment Hunter — leads hiding in post comments | AI Integrator",
      metaDescription:
        "Enter a topic and Comment Hunter finds popular posts, then pulls hot leads out of the comments under them, with a score and a ready reply.",
      badge: "Comment Hunter",
      titleLead: "Comment Hunter — ",
      titleAccent: "leads from the comments",
      subtitle:
        "Hot prospects often hide in the comments rather than the posts. Enter a topic and the engine scans the comments and pulls out leads who are ready to be contacted.",
    },
    trendsniper: {
      metaTitle: "Trend Sniper — trend analytics by region | AI Integrator",
      metaDescription:
        "Enter a topic and Trend Sniper scores the level of interest, the trend direction, the top regions, and related queries, Google Trends style.",
      badge: "Trend Sniper",
      titleLead: "Trend Sniper — ",
      titleAccent: "demand analytics by region",
      subtitle:
        "Enter a topic and the engine shows the level of interest, where the trend is heading, which regions are strongest, and which related queries are growing.",
      pro: {
        title: "Trend Sniper PRO — community scraping by topic",
        intro:
          "In the PRO version the engine finds and monitors live discussions on your topic on its own — not just numbers, but the actual communities:",
        features: [
          "Auto-discovery of groups and communities on your topic across Telegram, VK, Facebook, and Reddit",
          "Continuous monitoring of new posts and discussions — no manual searching",
          "A list of active communities with reach and engagement levels",
          "Real-time alerts when activity around your topic spikes",
        ],
      },
    },
    meetingscribe: {
      metaTitle: "MeetingScribe — call minutes in 2 minutes | AI Integrator",
      metaDescription:
        "A Windows app records both sides of a call on separate tracks and turns it into a structured meeting protocol. Open source.",
      badge: "MeetingScribe",
      titleLead: "MeetingScribe — ",
      titleAccent: "call minutes in 2 minutes",
      subtitle:
        "Records the microphone and speaker output as two independent tracks — the speaker is known from the source, no diarization needed. After the call it builds a structured protocol and sends it to Telegram.",
      external: {
        url: "https://github.com/MERSEI/debrief",
        cta: "Open on GitHub",
        features: [
          "Two tracks — microphone and WASAPI loopback — sharing one time origin",
          "An echo filter drops what played through the speakers and leaked into the mic, without cutting real interruptions",
          "The protocol comes from a structured output with a strict schema — an empty section beats a made-up one",
          "9.9x real time on 12 CPU cores, no GPU needed",
          "The result lands straight in Telegram",
        ],
      },
      disclaimer:
        "A Windows app — installs and runs on your own machine, not embedded in this site.",
    },
    pulse: {
      metaTitle: "Pulse — watchdog for Railway and Vercel | AI Integrator",
      metaDescription:
        "Watches your Railway and Vercel services, confirms an incident after several consecutive failures, and doesn't mistake a stale token for a real outage. Open source.",
      badge: "Pulse",
      titleLead: "Pulse — ",
      titleAccent: "watchdog for Railway and Vercel",
      subtitle:
        "Polls your services, confirms an incident after N consecutive failures instead of alerting on the first blip, and on a Railway failure pulls the deploy log tail and names a likely cause right away.",
      external: {
        url: "https://github.com/MERSEI/pulse",
        cta: "Open on GitHub",
        features: [
          "Incident confirmed after N consecutive failures, deduped with an occasional reminder, mutable for a set time",
          "A separate UNKNOWN status — a stale token doesn't look like an outage and won't close an open incident",
          "State lives in SQLite — a container restart doesn't re-blast alerts for known failures",
          "On a Railway failure — the deploy log tail plus a cause by schema: cause → evidence line → first action → confidence",
          "Control and alerts run through Telegram; restarting a service asks for a separate confirmation",
        ],
      },
      disclaimer:
        "Deploys as its own service (Railway or any Python host) — not embedded in this site.",
    },
  },

  thankYou: {
    metaTitle: "Thank you! — AI Integrator",
    title: "Request received!",
    subtitle:
      "We'll get back to you within 24 hours — in the channel you picked — and run a free diagnosis of your business.",
    cta: "← Back to home",
    telegramLead: "Don't want to wait? Message me right now:",
    telegramCta: "Message me on Telegram",
  },
};
