export type CaseStudy = {
  slug: string;
  industry: string;
  tag: string;
  tagColor: string;
  title: string;
  description: string;
  outcomes: string[];
  facts: [string, string][];
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
};

// Clients are named only with their written permission.
export const caseStudies: CaseStudy[] = [
  {
    slug: "garment-group-erp",
    industry: "Garment Manufacturing",
    tag: "Custom ERP",
    tagColor: "bg-teal-600/10 text-teal-700 border-teal-600/20",
    title: "One ERP for a three-company garment group",
    description:
      "A custom ERP that connects sales, sampling, production, purchasing and stock across three related companies, while keeping client details and prices private.",
    outcomes: ["Three companies on one system", "Approval steps before key status changes", "Client details and prices hidden from production users"],
    facts: [
      ["Client", "Garment group in India (name withheld)"],
      ["Industry", "Garment manufacturing"],
      ["Solution", "Custom web-based ERP"],
      ["Technology", "React, Node.js, PostgreSQL"],
      ["Status", "Deployed online"],
    ],
    sections: [
      {
        heading: "The need",
        paragraphs: [
          "The group works through three companies. The parent company deals with clients and pricing. The other two handle sampling and production.",
          "They needed to share orders and progress, but the sampling and production teams should not see client identities or selling prices.",
        ],
      },
      {
        heading: "What the system covers",
        paragraphs: ["The ERP follows an order from the client request to dispatch:"],
        bullets: [
          "Sales orders, styles and cost sheets",
          "Sampling and production work orders",
          "Purchasing, inventory and stock movement",
          "Quality checks and dispatch",
          "Reports and PDF documents",
        ],
      },
      {
        heading: "Built-in controls",
        paragraphs: ["Access and approval rules are part of the system, not left to habit:"],
        bullets: [
          "Users see only the work that belongs to their company and role",
          "Client details and prices are hidden from sampling and production users",
          "Sales orders, cost sheets and work orders need approval before key status changes",
          "Important actions are recorded in an audit log",
          "Sign-in uses two-factor authentication",
        ],
      },
    ],
  },
  {
    slug: "kavach-office-firewall-pilot",
    industry: "Garment Manufacturing",
    tag: "Kavach",
    tagColor: "bg-crimson-500/10 text-crimson-600 border-crimson-500/20",
    title: "Kavach pilot: a managed firewall for a 40–50 user office",
    description:
      "A live pilot of our Kavach managed firewall at a garment company's office, with web filtering, central logs and automated health alerts.",
    outcomes: ["Running in the client's office since October 2026", "40–50 users behind one managed firewall", "Automated health checks and alerts"],
    facts: [
      ["Client", "Garment company in India (name withheld)"],
      ["Size", "40–50 users"],
      ["Solution", "Kavach managed firewall"],
      ["Base", "OPNsense, open source"],
      ["Status", "Live pilot since October 2026"],
    ],
    sections: [
      {
        heading: "The need",
        paragraphs: [
          "The office has computers, phones, printers and other devices sharing two internet connections. It needed clear control over what enters and leaves the network, and a way to see problems early.",
        ],
      },
      {
        heading: "What we set up",
        paragraphs: ["We installed a Kavach appliance between the office network and the internet, and we manage it remotely:"],
        bullets: [
          "Firewall and web filtering for the whole office",
          "Encrypted DNS lookups",
          "Fixed addresses for known devices, so each one can be identified",
          "Logs sent to a central monitoring server",
          "Automated health checks that send alerts to our team",
          "A backup route for remote support",
        ],
      },
      {
        heading: "What we learned",
        paragraphs: [
          "Hardware and tuning matter as much as features. During the first days we corrected overheating on the small fanless device, and changed how traffic was shared between the two internet lines.",
          "We also turned off a second inspection engine that used memory and processor time without adding enough value on hardware of this size.",
        ],
      },
      {
        heading: "Where it stands",
        paragraphs: [
          "This is a pilot, and we describe it as one. The firewall is in daily use, and access rules for individual users are still being agreed with the client.",
        ],
      },
    ],
  },
];
