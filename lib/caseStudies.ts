export type CaseStudy = {
  slug: string;
  industry: string;
  tag: string;
  tagColor: string;
  title: string;
  description: string;
  outcomes: string[];
  facts: [string, string][];
  flow: { title: string; steps: string[] };
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
};

// Clients are named only with their written permission.
export const caseStudies: CaseStudy[] = [
  {
    slug: "garment-group-erp",
    industry: "Garment Manufacturing",
    tag: "Custom ERP",
    tagColor: "bg-teal-600/10 text-teal-700 border-teal-600/20",
    title: "Vashishtha Luxury Fashion Limited: one ERP for three companies",
    description:
      "A custom ERP for Vashishtha Luxury Fashion Limited that connects sales, sampling, production, purchasing and stock across three related companies, while keeping client details and prices private.",
    outcomes: ["Three companies on one system", "Approval steps before key status changes", "Client details and prices hidden from production users"],
    facts: [
      ["Client", "Vashishtha Luxury Fashion Limited"],
      ["Industry", "Garment manufacturing"],
      ["Solution", "Custom web-based ERP"],
      ["Technology", "React, Node.js, PostgreSQL"],
      ["Status", "Deployed online"],
    ],
    flow: { title: "How an order moves", steps: ["Sales order", "Style and costing", "Sampling or production", "Quality check", "Dispatch"] },
    sections: [
      {
        heading: "The need",
        paragraphs: [
          "Vashishtha Luxury Fashion Limited works with two related companies. The parent company deals with clients and pricing. The other two handle sampling and production.",
          "They needed to share orders and progress. At the same time, the sampling and production teams should not see who the client is or what the client pays.",
        ],
      },
      {
        heading: "One system, three separate views",
        paragraphs: [
          "All three companies use the same ERP, but each user sees only the work, stores and screens that belong to their company and role. The server applies these rules, so hiding a menu is not the only protection.",
        ],
        bullets: [
          "The parent company manages clients, prices, costing and dispatch",
          "The sampling company sees sample work orders",
          "The production company sees production work orders",
          "Client identity and selling prices are removed before order data reaches the sampling and production teams",
        ],
      },
      {
        heading: "What the system covers",
        paragraphs: ["The ERP was designed around how garments are sampled, made and shipped:"],
        bullets: [
          "Sales orders, styles, cost sheets and margins",
          "Sampling instructions, CAD instruction sheets and fabric swatches",
          "Purchase requests, purchase orders, goods receipts and supplier invoices",
          "Stock by store, stock movement and monthly stock valuation",
          "Quality checks, dispatch, labels and packing lists",
        ],
      },
      {
        heading: "Changes made after user testing",
        paragraphs: ["Feedback from testing led to practical changes:"],
        bullets: [
          "Each company received its own stores, with access given user by user",
          "Material sent to outside job workers is tracked until it is returned, and the system blocks returning more than was issued",
          "GST rules are set once and linked to items",
          "Purchase orders with a zero price are blocked",
          "A sample can be traced from material request to dispatch on one timeline",
        ],
      },
      {
        heading: "Built-in controls",
        paragraphs: ["Approval and access rules are part of the daily workflow:"],
        bullets: [
          "Sales orders, cost sheets and work orders need approval before key status changes",
          "Completed work orders are locked",
          "Important actions, including refused access, are recorded in an audit log",
          "Sign-in requires a second code from an authenticator app",
        ],
      },
      {
        heading: "Where it stands",
        paragraphs: ["The ERP is deployed online. We have not published time or cost savings, because they have not been measured yet."],
      },
    ],
  },
  {
    slug: "kavach-office-firewall-pilot",
    industry: "Garment Manufacturing",
    tag: "Kavach",
    tagColor: "bg-crimson-500/10 text-crimson-600 border-crimson-500/20",
    title: "Vashishtha Luxury Fashion Limited: a Kavach managed firewall pilot",
    description:
      "A live pilot of our Kavach managed firewall at the office of Vashishtha Luxury Fashion Limited, with web filtering, central logs and automated health alerts.",
    outcomes: ["Running in the client's office since October 2026", "40–50 users behind one managed firewall", "Device temperature cut from about 86°C to 63–65°C"],
    facts: [
      ["Client", "Vashishtha Luxury Fashion Limited"],
      ["Size", "40–50 users"],
      ["Solution", "Kavach managed firewall"],
      ["Status", "Live pilot since October 2026"],
    ],
    flow: { title: "Where Kavach sits", steps: ["Two internet lines", "Kavach firewall", "Office network"] },
    sections: [
      {
        heading: "The need",
        paragraphs: [
          "The office has computers, phones, printers and other devices sharing two internet connections. More than 100 devices were found on the network.",
          "The company needed control over what enters and leaves the network, and a way to see problems early.",
        ],
      },
      {
        heading: "What we set up",
        paragraphs: ["We installed a Kavach appliance between the office network and the internet, and we manage it remotely:"],
        bullets: [
          "Firewall and web filtering for the office",
          "Encrypted DNS lookups",
          "Fixed addresses for known devices, so they can be identified",
          "Logs sent to a central monitoring server",
        ],
      },
      {
        heading: "How we know when something is wrong",
        paragraphs: [
          "A small program on the appliance checks processor load, memory, storage, temperature and key services. If a service stops, it tries to restart it and sends an alert to our team.",
          "Separate alerts cover the internet lines and the router, so a line failure can be noticed even when the second line keeps the office online.",
        ],
      },
      {
        heading: "Problems we found and fixed",
        paragraphs: ["The first days showed why a firewall needs care after installation:"],
        bullets: [
          "The small fanless device reached about 86°C. After we corrected its power settings, it measured 63–65°C",
          "Office traffic was using only one of the two internet lines. We changed the router settings so both are used",
          "We unplugged the device to test a power cut, and it restarted correctly",
        ],
      },
      {
        heading: "Where it stands",
        paragraphs: [
          "This is a pilot, and we describe it as one. The firewall is in daily use, and we continue to refine it with the client.",
          "A firewall is one layer of protection. It does not replace backups, endpoint protection or staff awareness.",
        ],
      },
    ],
  },
];
