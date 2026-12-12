/**
 * Global site content: identity, links, SEO, and the hero copy.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * THIS IS THE FIRST FILE TO EDIT. Everything marked TODO is a placeholder.
 * ─────────────────────────────────────────────────────────────────────────
 *
 * POSITIONING (read before editing copy):
 * The target roles are Data Analyst and Business Analyst — treated as one
 * combined identity, not two. Software engineering and AI are framed as
 * *differentiators* that give more technical depth than a typical analyst
 * candidate, never as the headline career direction. Keep that balance when
 * you rewrite anything here.
 */

export const site = {
  name: "Vikhyat Yashvanth Koppal",
  shortName: "Vikhyat Koppal",
  initials: "VK",

  /** Used in <title>, OG tags, and the JSON-LD Person schema. */
  role: "Data Analyst & Business Analyst",

  hero: {
    eyebrow: "Data Analyst | Business Analyst",
    headline: "Turning data, business requirements, and technology into",
    headlineAccent: "actionable decisions.",
    valueProp:
      "I work out what messy operational data actually supports — root cause analysis across a 31-step transaction pipeline, causal inference on promotion spend, delay propagation across 33.7M flight records — and then report it straight, including when the honest answer kills the headline number. Two years building production software before my analytics master's means I understand the systems the data comes from.",

    /** Skill strip under the headline — makes the target unmistakable in ~5 seconds. */
    skills: [
      "SQL",
      "Python",
      "Excel",
      "Tableau",
      "Power BI",
      "Business Analysis",
      "Agile",
      "AI",
    ],

    /** Shown under the hero portrait. Kept conservative and unambiguous. */
    experience: {
      value: "2+ Years",
      label: "Professional Experience",
    },

    /**
     * Availability badge on the portrait. The full sentence is used from lg up,
     * where the photo is 378px+ wide; below that the card is too narrow for it
     * to wrap without eating the fold, so the short form is shown instead.
     */
    availabilityBadge: "Open to Data Analyst & Business Analyst Roles",

    /** Credibility chips. Facts only. */
    chips: [
      "U.S. Citizen · No Sponsorship Required",
      "M.S. Business Analytics and Information Management — Purdue",
      "CAPM® · Azure AI-900 Certified",
    ],

    /**
     * Shorter forms for the horizontal mobile card, where the information
     * column is only ~190px wide. Same facts, fewer characters.
     */
    chipsCompact: [
      "M.S. Business Analytics — Purdue",
      "CAPM® · Azure AI-900",
      "U.S. Citizen · No Sponsorship Required",
    ],
  },

  /**
   * Headshot shown in the hero. Drop the file in /public and point here.
   * Set to "" to hide the portrait card and return to a single-column hero.
   */
  portrait: "/vikhyat-koppal.jpeg",

  location: "West Lafayette, IN, USA",
  email: "vykoppal@gmail.com",
  phone: "+1 (765) 479-9966",
  workAuthorization: "U.S. Citizen — authorized to work in the United States",

  links: {
    linkedin: "https://www.linkedin.com/in/vikhyat-yashvanth-koppal-843303220",
    github: "https://github.com/VikhyatKoppalgithub",
  },

  /**
   * Files live in /public/resume/. One entry renders a plain download button;
   * add a second and the hero automatically becomes a dropdown again.
   */
  resumes: [
    {
      label: "Resume",
      file: "/resume/Vikhyat_Koppal_Resume.pdf",
    },
  ],

  /** Shown in the hero and contact section. Set to "" to hide it entirely. */
  availability:
    "MS-BAIM graduate — available now for Data Analyst and Business Analyst roles",

  /**
   * Live production URL. Feeds og:url, the JSON-LD Person schema, sitemap.xml
   * and robots.txt. If you later add a custom domain in Vercel, change this
   * line and push — everything SEO-facing follows from it.
   */
  url: "https://vikhyat-koppal-portfolio.vercel.app",

  seo: {
    title: "Vikhyat Yashvanth Koppal — Data Analyst & Business Analyst",
    description:
      "Data Analyst and Business Analyst with a software engineering foundation. SQL root cause analysis, KPI reporting, Tableau and Power BI dashboards, requirements elicitation, and stakeholder communication. Master of Science in Business Analytics and Information Management, Purdue University.",
    keywords: [
      "Data Analyst",
      "Business Analyst",
      "Business Operations",
      "Analytics",
      "SQL",
      "Python",
      "Tableau",
      "Power BI",
      "Requirements Elicitation",
      "Root Cause Analysis",
      "Agile",
      "Purdue Business Analytics",
    ],
  },
} as const;

/**
 * The four numbers a recruiter should absorb in the first four seconds.
 * Deliberately weighted toward analyst work: two from data analysis, one from
 * business impact, one that establishes the technical differentiator.
 */
export const impactStats = [
  {
    value: "65K+",
    label: "system errors mapped to recurring causes",
    note: "31-step EDI pipeline · SQL in Databricks · PartnerLinQ",
  },
  {
    value: "33.7M",
    label: "flight records analyzed in SQL",
    note: "DuckDB star schema · delay propagation",
  },
  {
    value: "$39.20",
    label: "per-household-week of reported lift shown to be non-incremental",
    note: "Stacked difference-in-differences · dunnhumby",
  },
  {
    value: "2 yrs",
    label: "shipping production software before analytics",
    note: "Technical depth most analyst candidates don't have",
  },
] as const;

/** About section. Narrative, not a resume restatement. */
export const about = {
  paragraphs: [
    "I analyze operational data to find the expensive problems hiding inside it, then turn what I find into requirements, dashboards, and recommendations that a business can actually act on. Most recently that meant root cause analysis at PartnerLinQ, where querying Azure telemetry with SQL in Databricks surfaced 65,000+ system errors across a 31-step EDI transaction pipeline and resolved them into recurring failure patterns, then ranked those patterns by business impact in Excel and SSRS so the client knew what to fix first.",
    "I got here from the other side. I spent two years at Versa Networks building the analytics surface of an enterprise network platform — dashboards for traffic, bandwidth, latency and packet loss across 10,000+ clients, and the unglamorous work of validating every figure against its source so the KPIs could be trusted. That taught me how systems fail, how developers estimate, and why requirements go wrong. I then went to Purdue's Daniels School of Business for a Master of Science in Business Analytics and Information Management to learn the business half properly.",
    "The combination is the point. I can sit in a stakeholder review and a sprint planning session and be useful in both, because I have done both jobs. And when a problem needs more than a dashboard, I can build the thing myself, whether that is an optimization model, an AI system, or automated analysis, rather than writing a ticket and waiting.",
  ],
  interests: [
    "Root cause analysis on messy operational data",
    "Turning an ambiguous business question into a measurable one",
    "Making findings self-serve so they outlive the analysis",
    "Translating between engineering and business in both directions",
  ],
} as const;
