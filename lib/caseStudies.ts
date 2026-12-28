export type CaseStudyMetric = {
  value: string;
  label: string;
  note?: string;
};

export type CaseStudyEvidenceRow = {
  label: string;
  value: string;
  detail: string;
  percent?: number;
  tone?: "danger" | "warning" | "neutral" | "positive";
};

export type CaseStudy = {
  slug: string;
  industry: string;
  tag: string;
  tagColor: string;
  accent?: "sapphire" | "crimson" | "teal";
  heroEyebrow?: string;
  title: string;
  description: string;
  outcomes: string[];
  facts: [string, string][];
  metrics?: CaseStudyMetric[];
  metricsCaption?: string;
  flow: { title: string; steps: string[] };
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  beforeAfter?: {
    heading: string;
    intro?: string;
    rows: { area: string; before: string; after: string }[];
  };
  evidence?: {
    heading: string;
    intro?: string;
    groups: {
      title: string;
      subtitle?: string;
      rows: CaseStudyEvidenceRow[];
    }[];
    callout?: { label: string; text: string };
  };
  scopeNote?: {
    heading: string;
    intro?: string;
    does: string[];
    doesNot: string[];
  };
  audience?: {
    heading: string;
    intro?: string;
    items: { title: string; detail: string }[];
  };
  offerSteps?: {
    heading: string;
    intro?: string;
    steps: {
      step: string;
      title: string;
      tag?: string;
      description: string;
      bullets?: string[];
    }[];
    footnote?: string;
  };
  faqs?: { question: string; answer: string }[];
  cta?: {
    heading: string;
    description: string;
    primaryLabel: string;
    primaryHref: string;
    whatsappMessage?: string;
    sidebarHeading?: string;
    sidebarText?: string;
  };
};

// Clients are named only with their written permission.
export const caseStudies: CaseStudy[] = [
  {
    slug: "garment-group-erp",
    industry: "Garment Manufacturing",
    tag: "Custom ERP",
    tagColor: "bg-teal-600/10 text-teal-700 border-teal-600/20",
    accent: "teal",
    heroEyebrow: "Case Study · Custom ERP · Vashishtha Luxury Fashion Limited",
    title: "One ERP for Three Companies — Without Exposing Clients or Prices",
    description:
      "A custom web-based ERP for Vashishtha Luxury Fashion Limited connecting sales, sampling, production, purchasing and stock across three related companies, with server-enforced privacy rules.",
    outcomes: [
      "Three related companies operating on one connected system",
      "Client identity and selling prices stripped before reaching sampling/production",
      "Approval gates, audit logs and authenticator-app 2FA built in",
    ],
    facts: [
      ["Client", "Vashishtha Luxury Fashion Limited"],
      ["Industry", "Garment manufacturing"],
      ["Solution", "Custom web-based ERP"],
      ["Technology", "React, Node.js, PostgreSQL"],
      ["Security", "Server-side isolation, audit log, 2FA"],
      ["Status", "Deployed online"],
    ],
    metrics: [
      { value: "3", label: "Companies on one ERP", note: "Parent, sampling & production" },
      { value: "5", label: "Core order stages tracked", note: "Order to dispatch on one timeline" },
      { value: "Server-side", label: "Price & client isolation", note: "Data stripped before leaving API" },
      { value: "2FA", label: "Authenticator sign-in", note: "Plus action & access audit log" },
    ],
    metricsCaption:
      "Structural facts from the deployed application. We have not published time or cost savings, because they have not been measured yet.",
    flow: {
      title: "How an order moves",
      steps: ["Sales order", "Style and costing", "Sampling or production", "Quality check", "Dispatch"],
    },
    sections: [
      {
        heading: "The business need",
        paragraphs: [
          "Vashishtha Luxury Fashion Limited works closely with two related companies. The parent company manages buyers, pricing and margins, while the other two handle sampling and production.",
          "They needed one shared workflow for orders, material and dispatch status — without allowing sampling or production teams to see who the buyer is or what the buyer pays.",
        ],
      },
      {
        heading: "One system, three separate views",
        paragraphs: [
          "All three companies sign into the same ERP, but every user sees only the work, stores and screens tied to their company and role. These rules are enforced on the server — so hiding a menu button is never the only protection.",
        ],
        bullets: [
          "The parent company manages clients, prices, costing, margins and dispatch",
          "The sampling company sees sample work orders and instructions",
          "The production company sees production work orders and progress",
          "Client identity and selling prices are removed before order data reaches sampling and production teams",
        ],
      },
      {
        heading: "Full operational coverage",
        paragraphs: ["Built around how garments are actually sampled, purchased, made and shipped:"],
        bullets: [
          "Sales orders, styles, cost sheets and margins",
          "Sampling instructions, CAD instruction sheets and fabric swatches",
          "Purchase requests, purchase orders, goods receipts and supplier invoices",
          "Stock by store, stock movement and monthly stock valuation",
          "Quality checks, dispatch, labels and packing lists",
        ],
      },
      {
        heading: "Practical changes made after user testing",
        paragraphs: ["Real feedback from the floor shaped the details that matter daily:"],
        bullets: [
          "Each company received its own stores, with access granted user by user",
          "Material issued to outside job workers is tracked until returned, and the system blocks returning more than was issued",
          "GST rules are configured once and linked directly to items",
          "Purchase orders with a zero price are blocked automatically",
          "Every sample can be traced from material request to dispatch on one timeline",
        ],
      },
      {
        heading: "Built-in controls & accountability",
        paragraphs: ["Approvals and audit trails sit inside the daily workflow instead of living in separate spreadsheets:"],
        bullets: [
          "Sales orders, cost sheets and work orders require approval before key status changes",
          "Completed work orders are locked against accidental or silent edits",
          "Important actions — including refused access attempts — are recorded in an audit log",
          "Sign-in requires a second code from an authenticator app (2FA)",
        ],
      },
    ],
    beforeAfter: {
      heading: "What changes with server-enforced isolation",
      intro: "How the multi-company workflow handles confidentiality and control.",
      rows: [
        {
          area: "Client & pricing privacy",
          before: "Risk of buyer names or selling prices leaking through shared sheets or forwarded order copies.",
          after: "Buyer identity and selling prices are stripped at the server before data reaches sampling or production users.",
        },
        {
          area: "Store & stock access",
          before: "Hard to separate stock ownership and access rights across three related companies.",
          after: "Each company owns its stores with user-by-user access, movement tracking and monthly stock valuation.",
        },
        {
          area: "Job-worker material",
          before: "Outside vendor material tracking easy to lose sight of or mis-reconcile.",
          after: "Issued material tracked until return, with automatic blocking if returns exceed issued quantities.",
        },
        {
          area: "Purchasing hygiene",
          before: "Manual entry mistakes such as zero-price POs or inconsistent GST treatment.",
          after: "Zero-price purchase orders blocked; GST rules configured once and linked to items.",
        },
        {
          area: "Approvals & auditability",
          before: "Key status changes approved informally without a single locked trail.",
          after: "Approval gates before key changes, completed work orders locked, and key/refused actions logged.",
        },
      ],
    },
    scopeNote: {
      heading: "Where the project stands today",
      intro: "We describe live systems accurately — no inflated ROI percentages.",
      does: [
        "Connects parent, sampling and production companies inside one web-based ERP",
        "Enforces company, store and field-level price/client isolation on the server",
        "Tracks sales, sampling, purchasing, job-work material, stock, QC and dispatch",
        "Protects sign-in with authenticator-app 2FA and logs key and refused actions",
      ],
      doesNot: [
        "Publish unmeasured time or cost savings — we will report numbers only once measured",
        "Rely on hidden UI menus alone for privacy or role separation",
        "Ship as a rigid off-the-shelf template — workflows were adapted after user testing",
      ],
    },
    audience: {
      heading: "Who this approach fits",
      intro: "Best for owner-led operations where off-the-shelf software exposes too much or misses real floor workflows.",
      items: [
        {
          title: "Multi-entity manufacturers",
          detail: "Groups where one company owns buyers and pricing while sister units run sampling, production or job work.",
        },
        {
          title: "Exporters & buying houses",
          detail: "Teams that need to coordinate styles, swatches, costing, QC and dispatch without leaking buyer lists.",
        },
        {
          title: "Job-work heavy businesses",
          detail: "Operations sending raw material to outside processors who need tight issue-vs-return control.",
        },
        {
          title: "Growing SMEs outgrowing spreadsheets",
          detail: "Companies ready for approval gates, clean GST rules, locked work orders and audit logs.",
        },
      ],
    },
    offerSteps: {
      heading: "How we scope a custom ERP or internal system",
      intro: "Built around your actual rules, roles and approvals — starting small before writing code.",
      steps: [
        {
          step: "Step 01",
          tag: "Free · 20 min",
          title: "Discovery call",
          description: "Walk us through your entities, departments and what must stay private between teams. We tell you honestly if off-the-shelf software is better.",
        },
        {
          step: "Step 02",
          tag: "Scoping",
          title: "Workflow & permission map",
          description: "We document every role, approval step, store boundary and document flow before quoting fixed phases.",
        },
        {
          step: "Step 03",
          tag: "Phased build",
          title: "Build, floor-test & refine",
          description: "Staff test real workflows early, and we tighten edge cases (like job-work limits, GST linking and zero-price blocks) before go-live.",
        },
      ],
    },
    faqs: [
      {
        question: "If a production user opens browser developer tools, can they still see client prices?",
        answer:
          "No. Client identity and selling prices are removed on the server before the data is sent to sampling or production accounts — hiding a column in the UI is never the only safeguard.",
      },
      {
        question: "Can we adapt an existing workflow without shutting down operations?",
        answer:
          "Yes. We map real workflows first, roll out in stages, and fold user-testing feedback directly into permissions, validations and forms.",
      },
      {
        question: "Why don't you list a percentage saved in hours or revenue?",
        answer:
          "Because those savings have not been measured yet. We publish verified capabilities and architectural facts rather than estimated ROI claims.",
      },
      {
        question: "What technology stack was used?",
        answer:
          "A standard, maintainable web stack: React on the frontend, Node.js on the backend, and PostgreSQL for relational data, deployed online with authenticator-app 2FA.",
      },
    ],
    cta: {
      heading: "Need one system across teams without exposing sensitive data?",
      description:
        "Book a free 20-minute call. Tell us how your companies or departments share work, and we will map a practical way forward.",
      primaryLabel: "Book a Free 20-Minute Call →",
      primaryHref: "/contact?interest=consulting",
      whatsappMessage:
        "Hi Cognexa, I read the Vashishtha Luxury Fashion ERP case study and would like to discuss a custom ERP or workflow system.",
      sidebarHeading: "Running multiple units or teams?",
      sidebarText:
        "Talk through role-based isolation, approvals and job-work tracking for your business — no obligation.",
    },
  },
  {
    slug: "kavach-office-firewall-pilot",
    industry: "Garment Manufacturing",
    tag: "Kavach",
    tagColor: "bg-crimson-500/10 text-crimson-600 border-crimson-500/20",
    accent: "crimson",
    heroEyebrow: "Case Study · Managed Firewall Pilot · Vashishtha Luxury Fashion Limited",
    title: "How Kavach Brought Security & Bandwidth Control to a 40–50 User Office",
    description:
      "Live pilot at Vashishtha Luxury Fashion Limited: 9.1M network flows inspected, 107,541 unwanted or high-risk requests blocked, and 69+ GB of non-work video streaming uncovered competing with ERP and office work.",
    outcomes: [
      "9.1M flows inspected & 107,541 unwanted or high-risk requests blocked",
      "100+ devices mapped across 40–50 users (incl. 55+ personal phones)",
      "69+ GB of social and video streaming uncovered competing with office traffic",
    ],
    facts: [
      ["Client", "Vashishtha Luxury Fashion Limited"],
      ["Office Size", "40–50 users · 100+ devices"],
      ["Connectivity", "Two broadband internet lines"],
      ["Solution", "Kavach managed firewall"],
      ["Log Retention", "60–180 days compressed archive"],
      ["Status", "Live pilot since October 2026"],
    ],
    metrics: [
      { value: "9.1M", label: "Network flows inspected", note: "Oct 2026 audit window" },
      { value: "107,541", label: "Unwanted & high-risk requests blocked", note: "Ads, trackers, explicit & 233 malware/phishing" },
      { value: "11,135/day", label: "Unsolicited inbound probes dropped", note: "Automated port scans & WAN noise" },
      { value: "69.3 GB", label: "Social & video streaming spotted", note: "Facebook Reels & YouTube alone" },
    ],
    metricsCaption:
      "Measured from the October 2026 live audit window (1,278+ GB total traffic, 11 days 22 hours continuous appliance uptime). Every office differs — we report actual logs, not estimates.",
    flow: {
      title: "Where Kavach sits in the office",
      steps: [
        "Two internet lines",
        "Kavach firewall & web filtering",
        "Encrypted DNS & central logs",
        "Office PCs, Wi-Fi & printers",
      ],
    },
    sections: [
      {
        heading: "The business problem",
        paragraphs: [
          "Like most growing 20–100 user offices, Vashishtha Luxury Fashion Limited ran workstations, phones, printers and other equipment across two broadband connections without a single view of what was actually on the network.",
          "More than 100 devices were discovered — including over 55 personal smartphones sharing the same internet pipe as ERP, banking portals, email and design workstations. Only one of the two internet lines was actively carrying office traffic, and there was no perimeter log to investigate slowdowns or suspicious connections.",
        ],
      },
      {
        heading: "What we deployed",
        paragraphs: [
          "We placed a hardened Kavach appliance between the office network and the internet lines, tuned to keep business-critical apps stable while filtering unwanted traffic and keeping logs for review:",
        ],
        bullets: [
          "Managed firewall with inbound probe blocking and application-level web filtering",
          "Encrypted DNS lookups (DNS-over-TLS) to reduce ISP-level tampering and eavesdropping",
          "Both internet lines active with session pinning, so banking, GST and ERP logins do not drop mid-session",
          "Fixed addresses assigned to known office workstations so usage and issues can be traced to the right desk",
          "RAM-based active logging with nightly compressed archives retained for 60–180 days (~1.8 MB/day), protecting the appliance storage from wear",
          "Automated health checks for CPU load, memory, storage, temperature, key services and both internet lines — sending alerts to our engineering team if anything needs attention",
        ],
      },
      {
        heading: "What broke early — and why ongoing care matters",
        paragraphs: [
          "Anyone can drop a box in an office and walk away. The first weeks of a real deployment show why a firewall has to be watched and tuned after installation:",
        ],
        bullets: [
          "Thermal throttling risk caught early: the compact fanless appliance reached about 86°C under inspection load. After adjusting power settings, operating temperature dropped to 63–65°C (rated maximum: 105°C).",
          "Paid backup line sitting idle: office traffic was flowing over only one of the two broadband connections. We reconfigured routing so both lines carry traffic and fail over cleanly.",
          "Power-cut recovery verified: we physically unplugged the appliance to simulate an office power cut and confirmed it restarted and resumed protecting traffic automatically.",
          "Device inventory cleanup: mapping static desks separated legitimate office workstations from unmanaged personal phones so department policies can be applied without blocking daily work.",
        ],
      },
      {
        heading: "Department-friendly policy next steps",
        paragraphs: [
          "Good security does not mean slowing down teams that need the internet to do their job. Using the live inventory, we prepared an approval sheet so management — not guesswork — decides who gets what:",
        ],
        bullets: [
          "Keep Pinterest and creative references open for the design team while curbing recreational video streaming in accounts, purchasing and production",
          "Apply fair-use bandwidth limits to personal mobile phones so background video never starves ERP or cloud tools",
          "Block office printers and shared peripherals from initiating unnecessary outbound connections to external servers",
          "Optionally sync compressed audit logs off-site for disaster recovery and insurer or client reviews",
        ],
      },
    ],
    beforeAfter: {
      heading: "Before vs. after Kavach",
      intro: "The practical difference an owner or operations head feels day to day.",
      rows: [
        {
          area: "Internet lines",
          before: "Traffic stuck on one line while the second broadband connection sat idle.",
          after: "Both lines used with session pinning to keep banking, GST and ERP logins stable.",
        },
        {
          area: "Network visibility",
          before: "Unknown count of PCs, phones and printers sharing the same connection.",
          after: "100+ devices identified; office workstations assigned fixed addresses for clear tracking.",
        },
        {
          area: "Threats & junk traffic",
          before: "Ads, trackers, explicit domains and unsolicited probes reached the office unchecked.",
          after: "107,541 unwanted/high-risk requests blocked and ~11,135 inbound probes/day dropped in the audit window.",
        },
        {
          area: "Bandwidth drain",
          before: "No way to tell whether a slow office meant an ISP problem or staff streaming video.",
          after: "Clear per-app and per-device evidence showing 69+ GB of Facebook Reels & YouTube competing with work.",
        },
        {
          area: "Failure awareness",
          before: "Outages noticed only when staff complained the internet was down.",
          after: "Automated alerts on service stops, hardware health and individual ISP line drops.",
        },
        {
          area: "Audit history",
          before: "No retained record of perimeter events or blocked connections.",
          after: "Nightly compressed archive engineered to retain 60–180 days of logs on-box.",
        },
      ],
    },
    evidence: {
      heading: "Inside the October 2026 live audit",
      intro:
        "Actual anonymized telemetry captured from the pilot gateway — no employee names, device IDs or IP addresses published. We separate tracker noise from real malware blocks instead of inflating the threat count.",
      groups: [
        {
          title: "Perimeter blocks & drops",
          subtitle: "107,541 outbound/domain requests blocked across 9.1M inspected flows",
          rows: [
            {
              label: "Ad networks & tracking scripts",
              value: "105,093",
              detail: "Blocked before reaching endpoints, cutting unnecessary page weight and tracking overhead.",
              percent: 98,
              tone: "warning",
            },
            {
              label: "Explicit & inappropriate domains",
              value: "2,215",
              detail: "Workplace policy enforcement; also removes common malware-staging destinations.",
              percent: 24,
              tone: "neutral",
            },
            {
              label: "Known malware, phishing & C2 callbacks",
              value: "233",
              detail: "High-risk credential-harvesting and botnet callback attempts stopped at the gateway.",
              percent: 12,
              tone: "danger",
            },
            {
              label: "Inbound firewall drops (per day)",
              value: "11,135/day",
              detail: "Unsolicited port probes and automated internet scans dropped at the WAN edge.",
              percent: 62,
              tone: "danger",
            },
          ],
        },
        {
          title: "Where office bandwidth actually went",
          subtitle: "Sample across 1,059,000 application connection flows",
          rows: [
            {
              label: "Facebook CDN / Reels",
              value: "35.6 GB",
              detail: "5,407 sessions — recreational video competing directly with cloud apps and ERP.",
              percent: 100,
              tone: "danger",
            },
            {
              label: "YouTube streaming",
              value: "33.7 GB",
              detail: "29,009 sessions — heavy streaming candidate for department-level policy.",
              percent: 95,
              tone: "danger",
            },
            {
              label: "WhatsApp media & messaging",
              value: "24.4 GB",
              detail: "22,974 sessions — mixed business and personal use; fair-use caps recommended.",
              percent: 69,
              tone: "warning",
            },
            {
              label: "Windows & OS updates",
              value: "23.9 GB",
              detail: "26,440 sessions — essential security patching kept permitted.",
              percent: 67,
              tone: "neutral",
            },
            {
              label: "Google Workspace & cloud apps",
              value: "15.7 GB",
              detail: "48,630 sessions — core business traffic prioritised for smooth daily work.",
              percent: 44,
              tone: "positive",
            },
            {
              label: "Pinterest (design reference)",
              value: "7.6 GB",
              detail: "3,221 sessions — kept allowed specifically for the design team.",
              percent: 21,
              tone: "positive",
            },
          ],
        },
      ],
      callout: {
        label: "The hidden bandwidth drain most owners miss",
        text: "During the same audit window, a single personal smartphone consumed 122.8 GB of office bandwidth — more than 7× a typical purchasing workstation (16.4 GB). Before paying your ISP for a more expensive leased line, it pays to see what is already using the one you have.",
      },
    },
    scopeNote: {
      heading: "Honest scope: what Kavach handles — and what it does not",
      intro:
        "This engagement is a live pilot running since October 2026, and we describe it as one. We prefer being clear upfront over selling a magic box.",
      does: [
        "Monitors and filters internet traffic entering and leaving the office network",
        "Drops unsolicited inbound scans and blocks known malicious, phishing and unwanted domains",
        "Encrypts DNS lookups and pins banking/ERP sessions across dual broadband lines",
        "Tracks appliance health, disk wear and line availability with automated alerts",
        "Produces 60–180 days of compressed logs and actionable bandwidth reports",
      ],
      doesNot: [
        "Replace endpoint protection (antivirus/EDR), operating system updates or staff phishing awareness",
        "Protect laptops once they leave the office network without a separate VPN or endpoint tool",
        "Replace tested offline backups or multi-factor login (MFA) on email and accounting tools",
        "Provide CERT-In empanelled audit certificates — we are not CERT-In empanelled",
        "Guarantee zero security incidents — no single control or vendor can honestly promise that",
      ],
    },
    audience: {
      heading: "Who this setup is built for",
      intro: "Designed for growing Indian offices with 20–100 users and no full-time security team.",
      items: [
        {
          title: "CA firms & financial advisors",
          detail: "Protect client tax records, GST/banking sessions and sensitive spreadsheets on shared office Wi-Fi.",
        },
        {
          title: "Manufacturers & exporters",
          detail: "Keep proprietary designs, CAD files, ERP access and vendor correspondence off uncontrolled personal devices.",
        },
        {
          title: "Multi-department SME offices",
          detail: "Give design, sales or ops what they actually need while stopping video streaming from slowing down critical work.",
        },
        {
          title: "Offices with two broadband lines",
          detail: "Turn a sitting-idle backup connection into active capacity with clean failover and early drop alerts.",
        },
      ],
    },
    offerSteps: {
      heading: "How to see this on your own office network",
      intro: "No big upfront commitment. Start with clarity, then decide if managed protection makes sense.",
      steps: [
        {
          step: "Step 01",
          tag: "Free",
          title: "20-minute discovery call",
          description: "Tell us how many staff, devices and internet lines you have. We tell you honestly whether Kavach fits — or if backups or email security should come first.",
        },
        {
          step: "Step 02",
          tag: "1 week",
          title: "Office Security Check",
          description: "A structured, practical review of your office setup with a short prioritised report and a one-hour walkthrough.",
          bullets: [
            "Firewall, Wi-Fi and remote access review",
            "User accounts, backups, email settings and update hygiene",
            "Top risks ranked in plain business language — fee credited if you start Kavach Managed within 30 days",
          ],
        },
        {
          step: "Step 03",
          tag: "Ongoing",
          title: "Kavach Managed",
          description: "Managed office firewall, department web filtering, secure remote access, updates, health alerts and a monthly plain-English summary.",
        },
      ],
      footnote:
        "Hardware, installation and support hours are confirmed in writing after the discovery call. Written quotes exclude GST.",
    },
    faqs: [
      {
        question: "Will putting a firewall in place break our banking, GST or ERP logins?",
        answer:
          "No when configured properly. On dual-internet offices we use session pinning so a banking or ERP login stays locked to one ISP line instead of randomly switching mid-session and logging staff out.",
      },
      {
        question: "Do we need to replace our internet provider or buy expensive enterprise hardware?",
        answer:
          "Not usually. Kavach runs on compact, power-efficient multi-gigabit hardware using the OPNsense open-source firewall core and works with standard business broadband lines. Hardware and setup are quoted separately based on office size.",
      },
      {
        question: "We have 20–100 staff and no dedicated IT security team. Is this too complex for us?",
        answer:
          "That is exactly who Kavach is built for. We handle configuration, health monitoring, updates and monthly reporting, and walk you through decisions in plain language instead of dumping raw firewall logs in your inbox.",
      },
      {
        question: "Does Kavach replace antivirus, backups or email security?",
        answer:
          "No. A firewall protects the office perimeter — it is one layer. Good protection also needs tested backups, MFA on email and financial apps, updated endpoints and staff awareness. Our one-week Office Security Check looks across all of these.",
      },
      {
        question: "Are the numbers on this page real client data?",
        answer:
          "Yes. All figures come from the October 2026 live audit window at Vashishtha Luxury Fashion Limited (published with client permission). We have removed IP addresses, device names and personal identifiers, and separated ad/tracker blocks from actual malware/phishing blocks.",
      },
      {
        question: "What does it cost to get started?",
        answer:
          "The 20-minute discovery call is free with no obligation. After understanding your office size, number of internet lines and current setup, we send a written quote for the Office Security Check and Kavach Managed.",
      },
    ],
    cta: {
      heading: "Want to see what is running on your office network?",
      description:
        "Book a free 20-minute call. We will walk through your current setup, share what a one-week Office Security Check covers, and suggest sensible next steps — no pressure.",
      primaryLabel: "Book a Free 20-Minute Call →",
      primaryHref: "/contact?interest=cybersecurity",
      whatsappMessage:
        "Hi Cognexa, I read the Kavach office firewall case study and would like to talk about our office network.",
      sidebarHeading: "Have a 20–100 user office?",
      sidebarText:
        "Find out what devices, threats and bandwidth drains are sitting on your network before upgrading your internet line.",
    },
  },
];
