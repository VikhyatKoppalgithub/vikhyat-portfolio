import type { Experience } from "./types";

/**
 * Professional experience, newest first.
 *
 * Bullets are written impact-first: what changed, not what the job description
 * said. `track` colours the timeline node so the analytics ↔ engineering
 * chapters of the career narrative are visible at a glance.
 *
 * Every line below tracks the resume in /public/resume. When the resume
 * changes, change this file in the same pass — the hero links straight to the
 * PDF, so a recruiter can read both within about ten seconds of each other.
 *
 * NOTE(vikhyat): the Dec 2026 resume dropped locations from the header line.
 * The ones kept here come from earlier versions and are still correct; First
 * Floor is blank because it has never appeared on a resume with a location.
 */

export const experience: Experience[] = [
  {
    company: "PartnerLinQ",
    role: "Data Analyst Intern",
    location: "Cranbury, NJ",
    period: "Jan 2026 – May 2026",
    track: "analytics",
    summary:
      "Enterprise-scale root cause analysis on Azure telemetry, delivered directly to client decision makers.",
    highlights: [
      {
        text: "Identified system errors across the entire 31-step EDI transaction pipeline by querying Azure telemetry with SQL in Databricks, then performed root cause analysis to surface recurring failure patterns.",
        metric: "65K+ errors · 31-step pipeline",
      },
      {
        text: "Assessed operational trends and bottlenecks, translating findings into recommendations to improve system performance.",
      },
      {
        text: "Built Excel models and SSRS reports ranking system issues by impact, guiding an AI predictive maintenance solution.",
      },
    ],
    stack: [
      "SQL",
      "Databricks",
      "Azure Telemetry",
      "Excel",
      "SSRS",
      "Root Cause Analysis",
    ],
  },

  {
    company: "Versa Networks",
    role: "Software Engineer – Analytics Platform",
    location: "Bangalore, India",
    period: "Jul 2023 – Jul 2025",
    track: "engineering",
    summary:
      "Two years building the analytics surface of an enterprise network platform — dashboards, KPI accuracy, and the data behind them.",
    highlights: [
      {
        text: "Developed interactive dashboards for Versa Director and Versa Analytics using Highcharts, Chart.js, and Apache ECharts, visualizing network traffic, bandwidth utilization, latency, and packet loss.",
        metric: "10,000+ clients served",
      },
      {
        text: "Validated dashboard data against source datasets, ensuring accurate KPI reporting and consistent network metric visualization.",
      },
      {
        text: "Translated stakeholder requirements into dashboards supporting SLA compliance, application performance, and monitoring.",
      },
      {
        text: "Aggregated thousands of daily telemetry records, calculating performance averages to support network trend analysis.",
      },
    ],
    stack: [
      "Highcharts",
      "Chart.js",
      "Apache ECharts",
      "JavaScript",
      "KPI Reporting",
      "Data Validation",
    ],
  },

  {
    company: "First Floor",
    role: "Business Analyst Intern",
    location: "",
    period: "Mar 2023 – Jun 2023",
    track: "analytics",
    summary:
      "Requirements and UAT on a live product — the business-analysis half of the job, before the analytics.",
    highlights: [
      {
        text: "Gathered requirements for Zameen Square workflows, documenting user stories, acceptance criteria, and functional specifications.",
        metric: "4 workflows",
      },
      {
        text: "Analyzed business processes, identified workflow gaps, and prepared ad hoc reports to support stakeholder decisions.",
      },
      {
        text: "Supported UAT, executed functional test cases, logged defects, and retested fixes through closure.",
      },
    ],
    stack: [
      "Requirements Gathering",
      "User Stories",
      "Acceptance Criteria",
      "UAT",
      "Defect Tracking",
    ],
  },

  {
    company: "Tequed Labs",
    role: "Data Analyst Intern",
    location: "Bangalore, India",
    period: "Sep 2022 – Dec 2022",
    track: "analytics",
    summary:
      "First analytics role — clustering, dashboards, and the data preparation underneath both.",
    highlights: [
      {
        text: "Segmented customers into behavioral groups using K-Means clustering in Python, informing targeted marketing strategies.",
        metric: "4 segments",
      },
      {
        text: "Designed Tableau dashboards tracking KPIs that improved stakeholder reporting efficiency.",
        metric: "3 dashboards · 25% efficiency gain",
      },
      {
        text: "Cleaned, transformed, and validated raw customer data in Python to prepare it for clustering and dashboard reporting.",
      },
    ],
    stack: ["Python", "pandas", "K-Means Clustering", "Tableau", "Data Cleaning"],
  },
];
