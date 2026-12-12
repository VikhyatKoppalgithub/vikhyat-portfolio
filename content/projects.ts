import type { Project } from "./types";

/**
 * Featured projects — the strongest section of the site.
 *
 * ── HOW TO ADD A PROJECT ────────────────────────────────────────────────
 * Append an object to the array below. Nothing else needs to change: the
 * grid, the expansion behaviour, the metric tiles and the anchor links are
 * all generated from this data.
 *
 * `kind` decides the group: "Professional" cards render in the first block,
 * "Personal" and "Academic" in the second. Set `diagram` only if you also add
 * a matching component in components/projects/diagrams/ and register it in
 * DiagramSwitch.tsx.
 * ─────────────────────────────────────────────────────────────────────────
 *
 * SOURCES. The incrementality, flight-delay and three AI projects are described
 * from their own repository READMEs — every metric below appears there. The PartnerLinQ and Tequed Labs
 * entries come from the resume bullets. Where a sentence explains *how* a named
 * technique works, it is describing the technique, not adding new claims.
 */

export const projects: Project[] = [
  {
    slug: "cloud-telemetry-rca",
    title: "Azure Telemetry Root Cause Analysis",
    tagline:
      "225M+ log entries a day, and the ops team only learned about failures after they had cascaded. I turned an undifferentiated error count into named causes, ranked by what to fix first.",
    context: "PartnerLinQ · Data Analyst Intern",
    period: "Jan 2026 – May 2026",
    category: "Data Analysis · Root Cause Analysis",
    kind: "Professional",
    headlineMetrics: [
      { value: "225M+", label: "daily log entries analyzed" },
      { value: "65K+", label: "system errors mapped to causes" },
      { value: "31", label: "pipeline steps covered end to end" },
    ],
    problem:
      "A B2B integration platform ran EDI transaction pipelines for logistics partners on Azure — Cosmos DB, Service Bus, and Azure Functions behind a 31-step pipeline. Failures didn't surface immediately, they compounded: a throughput throttle became a timeout, a timeout became a stuck transaction, and a stuck transaction became a 2am support ticket. The tooling was reactive by design, alerting when transactions failed rather than when the conditions for failure were forming. The problem was never a shortage of data — it was that 225M+ daily log entries contained no usable signal ahead of the noise.",
    dataset:
      "Production Azure telemetry across the EDI transaction pipeline — 225M+ daily log entries covering transaction volume, step-level latencies, and failure records, queried with SQL in Databricks.",
    approach: [
      "Queried raw Azure telemetry with SQL in Databricks to pull 65,000+ system errors out of the noise across the entire 31-step pipeline, then ran root cause analysis to resolve them into recurring failure patterns.",
      "Mapped failure patterns and process bottlenecks across the 31-step pipeline, grouping an undifferentiated error count into recurring, nameable causes tied to specific steps and partners.",
      "Built Excel models and SSRS reports ranking system issues by operational impact, so engineering effort went to the largest contributors first rather than to whichever alert fired most recently.",
      "Translated the operational findings into functional requirements for the AI-driven predictive maintenance system the practicum team went on to build — defining what the detection layer needed to watch, which conditions justified escalation, and what a recommendation had to cite to be actionable.",
      "Presented to client decision makers through structured stakeholder reviews, framing analytical findings against business priorities rather than as a metrics dump.",
    ],
    stack: [
      "SQL",
      "Databricks",
      "Azure (Cosmos DB, Service Bus, Functions)",
      "Excel",
      "SSRS",
      "Root Cause Analysis",
      "Requirements Elicitation",
      "Stakeholder Reporting",
    ],
    results: [
      { value: "65K+", label: "system errors mapped", note: "grouped into recurring failure patterns" },
      { value: "31 steps", label: "pipeline covered end to end", note: "errors tied to specific steps and partners" },
      { value: "On schedule", label: "predictive maintenance solution", note: "requirements delivered to spec" },
    ],
    businessImpact:
      "Gave the client something they did not have: 65,000+ errors that had been treated as background noise, resolved into named, recurring causes tied to specific pipeline steps and partners, and then ordered by operational impact so there was a defensible answer to \"what do we fix first?\". The analysis became the requirements baseline for the AI predictive maintenance system the practicum team went on to build, so the findings didn't stop at a slide deck. My contribution was the analysis and the requirements; the detection and agent system itself was built by my practicum partner.",
    diagram: "rca",
    links: {},
  },

  {
    slug: "promo-incrementality",
    title: "Promotion Incrementality Analysis",
    tagline:
      "A grocery chain's coupon programme reported a $37.91 weekly lift. Measured properly the effect was zero \u2014 and the one campaign that still looked like a winner was the one whose effect couldn't be established.",
    context: "Personal project \u00b7 22.8M rows, dunnhumby Complete Journey",
    period: "2026",
    category: "Causal Analysis \u00b7 Marketing Analytics",
    kind: "Personal",
    headlineMetrics: [
      { value: "$37.91", label: "reported weekly lift" },
      { value: "\u2212$1.28", label: "actual incremental lift" },
      { value: "4 of 5", label: "campaigns with a valid counterfactual" },
    ],
    problem:
      "The retailer measured its coupon campaigns by comparing targeted households against untargeted ones, which showed a 4.39x difference in weekly spend. The same two groups already differed 5.67x before any campaign was mailed \u2014 the retailer targets its best customers, so the measurement was crediting campaigns with a gap that predated them. Every decision about which campaigns to repeat was being made on that number.",
    dataset:
      "dunnhumby The Complete Journey: 2,469 households of a US grocery retailer over 2017 \u2014 1.47M transaction lines, 20.9M product-store-week promotion records, 27 campaigns, 6,589 sends and 2,102 redemptions. 22.8M rows modelled into a DuckDB star schema.",
    approach: [
      "Recovered the operating timezone from the data before trusting any join: source timestamps are UTC while the retailer's week boundary is local midnight, so a naive date cast misassigns 1.16M of 1.47M transactions across campaign windows. Converting to America/New_York reproduces the source week for all 1,469,307 rows exactly.",
      "Rejected never-targeted households as a control group \u2014 their median pre-period spend was $5.99 against $154.99 for targeted households, a gap no matching can repair \u2014 and used not-yet-treated households instead, drawn from the same targeted population by the same selection process.",
      "Stacked the campaigns rather than pooling them, avoiding the known bias in two-way fixed effects under staggered rollout, with household and stack-week fixed effects and standard errors clustered on household.",
      "Replaced the parallel-trends check after finding the first one was a multiple-comparisons trap: screening on whether any single pre-period coefficient is significant rejects a valid design roughly 30% of the time at seven pre-periods. A joint Wald test on the full covariance matrix reversed three campaigns \u2014 admitting two that had been wrongly excluded and rejecting the programme's apparent best performer.",
      "Falsified every estimate on fake launch dates inside the pre-period, where the true effect is zero by construction. The main design passed; the baseline-quintile heterogeneity analysis failed and was withdrawn from the findings rather than published with a caveat.",
      "Packaged it as a BA deliverable set \u2014 business case, BRD with user stories and acceptance criteria, KPI dictionary separating descriptive from causal metrics, methodology, findings, recommendations, data dictionary and an assumptions register \u2014 plus a live Excel scenario model, documented Power BI extracts, and an interactive explorer that lets a reader switch the measurement and validation rules and watch the verdict move.",
    ],
    stack: [
      "SQL",
      "DuckDB",
      "Python",
      "Difference-in-Differences",
      "statsmodels",
      "Power BI",
      "Excel",
      "pytest",
    ],
    results: [
      {
        value: "$39.20",
        label: "overstatement per household-week",
        note: "in the metric the business was acting on",
      },
      {
        value: "\u2212$10,129",
        label: "margin destroyed",
        note: "across campaigns that could be measured",
      },
      {
        value: "26",
        label: "tests",
        note: "including estimator verification against the dummy-variable model",
      },
    ],
    businessImpact:
      "The finding that makes this worth discussing is the one that cost me the good headline. Campaign 13 was the programme's only positive, significant result \u2014 +$8.04 per household-week, p=0.003, worth $14,539 in modelled margin. It has zero individually significant pre-treatment coefficients, so every week-by-week check passes and the standard eyeball of an event-study plot would have cleared it. Only the joint test, using the covariance between those coefficients rather than reading them one at a time, catches the drift. Reporting it would have handed the retailer a campaign to scale on evidence that doesn't hold. The recommendation is therefore not \u201cstop couponing\u201d \u2014 it is that a programme spending on 6,589 sends with a 12% redemption rate should reserve a randomised holdout, which turns a contested statistical reconstruction into a subtraction, and re-run campaign 13 properly rather than discard it. Failing a parallel-trends test is evidence that the data cannot tell, not evidence of no effect.",
    diagram: "incrementality",
    links: {
      github:
        "https://github.com/VikhyatKoppalgithub/Trade-promotion-incrementality",
      demo: "https://vikhyatkoppalgithub.github.io/Trade-promotion-incrementality/",
    },
  },

  {
    slug: "flight-delay-propagation",
    title: "Flight Delay Propagation Analysis",
    tagline:
      "38.8% of delay in US aviation isn't caused by the flight reporting it — it arrived on the aircraft. Finding that changes where you'd intervene.",
    context: "Personal project · 33.7M flights, BTS open data",
    period: "2026",
    category: "Data Analysis · SQL & Warehousing",
    kind: "Personal",
    headlineMetrics: [
      { value: "33.7M", label: "flights analyzed" },
      { value: "38.8%", label: "of delay is inherited, not caused" },
      { value: "$459M", label: "annual opportunity identified" },
    ],
    problem:
      "Airlines measure delay against the flight that reports it, which quietly assumes each flight is responsible for its own lateness. If a large share of delay is actually inherited from the aircraft's previous leg, then every operational decision built on that measure — where to add buffer, which delays to prioritize — is being made against the wrong cause.",
    dataset:
      "Five years of US Bureau of Transportation Statistics on-time data, 2021–2025: 33.7 million domestic flights, 60 monthly extracts, ~1.7 GB raw compressed to 0.76 GB of typed parquet feeding a DuckDB star schema.",
    approach: [
      "Reconstructed every aircraft rotation by chaining flights on tail number into the sequence each airframe actually flew, which is what makes 'delay that arrived here' a measurable quantity rather than an assumption.",
      "Modelled each turn as inherited = max(0, inbound delay − slack), where slack is the scheduled turn minus the fastest turn that operator has ever achieved at that station — so delay only propagates when the ground time genuinely cannot absorb it.",
      "Validated against an independent source rather than asserting the model: airlines separately report late-aircraft minutes to BTS, so the same quantity exists in the feed computed a completely different way. Across 5.4M turns receiving an aircraft 15+ minutes late, the model predicted 23.3 minutes passed on against 21.2 reported, correlating at 0.784.",
      "Simulated the obvious fix — more morning ground time — and found it doesn't pay: buffer only earns where late aircraft actually are, and by the afternoon amplification has already fallen from 2.44x to 1.34x. No hour reaches break-even.",
      "Reported the places the data doesn't behave: the dose-response between slack and on-time departure isn't strictly monotonic, a composition effect from those turns skewing Southwest and mid-cascade. Controlling for cascade position narrows it without removing it, so it's documented rather than smoothed away.",
      "Packaged the analysis as a BA deliverable set — business case, KPI definitions, findings, recommendations, data dictionary, and an assumptions-and-limitations register — with every figure in the docs regenerated from the warehouse rather than typed, so no number in the write-up can drift from the data behind it.",
      "Built two front ends over the same warehouse: a self-contained dashboard that opens as a single HTML file with no server, and a Streamlit explorer that re-queries all 33.7M rows live against whatever carrier, airport and date range you pick — DuckDB returns a filtered aggregate in under a tenth of a second, so nothing is pre-computed.",
      "Added a rotation inspector that draws one airframe's scheduled day against the day it actually flew, so a cascade can be watched leg by leg instead of read as a statistic. It surfaces what the aggregates hide: on a bad day several legs are not continuations at all — the aircraft was booked out before its inbound was due in, a tail-chain break from an aircraft swap or a maintenance leg missing from the feed.",
    ],
    stack: [
      "SQL",
      "DuckDB",
      "Python",
      "Star Schema Modeling",
      "pandas",
      "Streamlit",
      "Plotly",
      "pytest",
      "Streamlit",
      "Power BI / Tableau extracts",
    ],
    results: [
      { value: "0.784", label: "correlation vs. independent source", note: "5.4M turns, validated not asserted" },
      { value: "13x", label: "more damage from an 08:00 delay", note: "0.75 flights delayed vs 0.06 at 21:00" },
      { value: "28", label: "data quality tests", note: "every figure regenerated from the warehouse" },
    ],
    businessImpact:
      "The recommendation runs against intuition, which is what makes it worth having. Protecting the morning bank with schedule buffer looks obviously right and simulates as close to worthless, because aircraft turning at 06:00 slept at the station and aren't late yet — slack has nothing to absorb. What does pay is preventing carrier-controllable delay in that morning bank, worth roughly $459M a year in direct operating cost at a 20% reduction — costed at the Airlines for America 2025 rate of $98.41 per block minute, and scoped with a pilot design rather than proposed as a blanket change. The December 2022 Southwest collapse is the same thesis at full scale: every carrier flew into the same storm, the control group had recovered by the 26th, and Southwest peaked at 77.5% cancellations. The weather stopped; the cascade did not.",
    diagram: "propagation",
    links: {
      github: "https://github.com/VikhyatKoppalgithub/Flight-Delay-Analytics",
      demo: "https://vikhyatkoppalgithub.github.io/Flight-Delay-Analytics/dashboards/",
    },
  },

  {
    slug: "customer-churn-analysis",
    title: "OTT Churn Analysis & Customer Intelligence",
    tagline:
      "Who churns, why, and when they enter the danger zone — with the model honest about how little data it had.",
    context: "Personal project \u00b7 SQLite + Python",
    period: "2026",
    category: "Churn Analytics \u00b7 Retention",
    kind: "Personal",
    headlineMetrics: [
      { value: "28.6%", label: "overall churn rate" },
      { value: "6.7x", label: "monthly vs. annual contract churn" },
      { value: "$2,047", label: "CLTV erosion quantified" },
    ],
    problem:
      "In a crowded streaming market, keeping subscribers matters more than acquiring them. Knowing the headline churn rate is not actionable on its own \u2014 the business needs to know which segment is leaving, what precedes the decision, and how much warning there is, so retention effort lands before the cancellation rather than after it.",
    dataset:
      "An OTT subscription database in SQLite with three tables joined on customer id: customer demographics, subscription records (contract type, renewal and cancellation dates, monthly charges, CLTV, churn score), and support history (complaints, escalations, CSAT). The dataset holds only 21 customers, which is the central limitation of the whole analysis and is treated as such rather than hidden.",
    approach: [
      "Load the source Excel into SQLite and query it into pandas, so the analysis runs against a database rather than a spreadsheet.",
      "Engineer the fields the raw tables do not carry: tenure, churn flag, customer age, and the per-customer rates the KPIs are built from.",
      "Cut churn by plan, contract, state and month, and pair it with support history \u2014 which is where the actionable signal turned out to be.",
      "Build a logistic regression that predicts churn from information known BEFORE cancellation. Cancellation date and reason, tenure-to-cancellation and CLTV are excluded as leakage; the dataset's own churn_score is held out as a benchmark rather than used as a feature.",
      "Validate with leave-one-out cross-validation, because 21 rows cannot support a holdout split \u2014 and report the result as a demonstration of method, not as a production-ready score.",
    ],
    stack: [
      "Python",
      "pandas",
      "NumPy",
      "SQL",
      "SQLite",
      "scikit-learn",
      "Matplotlib",
      "Seaborn",
    ],
    results: [
      { value: "28.6%", label: "churn rate", note: "71.4% retention \u00b7 ~18% of revenue" },
      { value: "55.6%", label: "monthly-contract churn", note: "vs. 8.3% on annual \u2014 6.7x higher" },
      { value: "0 \u2013 39 days", label: "complaint-to-cancellation window", note: "every churner complained first" },
    ],
    businessImpact:
      "The useful finding is not the churn rate, it is the lead time: every churner complained between 0 and 39 days before cancelling, which turns a support ticket into a retention trigger. Contract type is the other lever \u2014 monthly subscribers churn 6.7x more than annual ones, so migration offers have a measurable target. The honest caveat is stated in the project itself: with 21 customers the model's scores are optimistic, and it stands as a demonstration of leakage-controlled method until it runs on a larger dataset.",
    links: {
      github: "https://github.com/VikhyatKoppalgithub/Customer_Churn_Analysis",
    },
  },

  {
    slug: "supply-chain-risk-analytics",
    title: "Supply Chain Risk Analytics",
    tagline:
      "Where deliveries fail, what it costs, and which orders to flag before they go late.",
    context: "Personal project \u00b7 DataCo supply chain data",
    period: "2026",
    category: "Operations Analytics \u00b7 Risk",
    kind: "Personal",
    headlineMetrics: [
      { value: "180K+", label: "supply chain records examined" },
      { value: "54.71%", label: "late delivery rate" },
      { value: "$2.1M", label: "profit identified as at risk" },
    ],
    problem:
      "A late delivery is only expensive if you know which ones will be late while there is still time to act. Reporting the delay rate after the fact tells an operations team nothing it can use; the question is where the delay concentrates and whether an order can be flagged as high-risk at the point it is placed.",
    dataset:
      "The DataCo Smart Supply Chain dataset \u2014 180,000+ order records (~91 MB) covering delivery performance, profitability, region, segment, shipping mode, order status, payment type and department, with a companion file describing every column.",
    approach: [
      "Engineer the features the raw order table does not carry: processing time, realised delay, a profitability flag, and order time features for month, weekday and hour.",
      "Locate the bottleneck rather than the average: cut delay and profitability by region, segment, shipping mode, order status, payment type and department, then explore the regions that stand out.",
      "Analyse delay by time of month, weekday and hour, so the pattern separates systemic capacity problems from scheduling ones.",
      "Predict late delivery with a Random Forest, grouping the train/test split by order id so rows from the same order cannot leak across the split, with frequency encoding for high-cardinality fields and SMOTE for class imbalance.",
    ],
    stack: [
      "Python",
      "pandas",
      "NumPy",
      "scikit-learn",
      "imbalanced-learn (SMOTE)",
      "Matplotlib",
      "Seaborn",
    ],
    results: [
      { value: "54.71%", label: "delay rate", note: "with the bottlenecks located by segment" },
      { value: "$2.1M", label: "profit at risk", note: "attached to the delayed orders" },
      { value: "74% / 78%", label: "accuracy / precision", note: "Random Forest, order-grouped split" },
    ],
    businessImpact:
      "Turns a delay statistic into an operational control. Attaching $2.1M of at-risk profit to the delay rate gives the problem a size a business can weigh against the cost of fixing it, and the bottleneck breakdown says where to spend first. The model's value is the 78% precision specifically \u2014 when a flag costs intervention effort, precision is what decides whether anyone trusts the flag, and grouping the split by order id means that number is not inflated by rows of the same order sitting on both sides.",
    links: {
      github: "https://github.com/VikhyatKoppalgithub/Supply-Chain-Risk-Analytics-",
    },
  },

  {
    slug: "customer-shopping-behavior",
    title: "Customer Shopping Behavior Analysis",
    tagline:
      "Retail loyalty and revenue drivers in SQL and Power BI \u2014 including the confound that makes one headline finding unusable.",
    context: "Personal project \u00b7 PostgreSQL + Power BI",
    period: "2026",
    category: "Retail Analytics \u00b7 BI",
    kind: "Personal",
    headlineMetrics: [
      { value: "3,900", label: "transactions analyzed in PostgreSQL" },
      { value: "80%", label: "of customers are loyal repeat buyers" },
      { value: "10", label: "business questions answered in SQL" },
    ],
    problem:
      "How can a retailer use consumer shopping data to identify trends, improve engagement, and target marketing and product strategy? The practical difficulty is that the obvious cuts of this data \u2014 revenue by gender, effect of discounts \u2014 are entangled with each other, so the analysis has to establish which findings can actually carry a decision.",
    dataset:
      "customer_shopping_behavior.csv \u2014 3,900 rows by 18 columns, covering demographics (age, gender, location), purchase details (item, category, amount, size, colour, season) and behaviour (review rating, subscription, shipping type, discount, previous purchases, payment method, purchase frequency).",
    approach: [
      "Clean and prepare in Python: fill 37 missing review ratings with each category's median, standardise column names, and engineer age_group from age quartiles plus purchase_frequency_days.",
      "Drop promo_code_used after confirming it always matches discount_applied \u2014 a duplicate column that would otherwise double-count the same effect.",
      "Load the cleaned table into PostgreSQL and answer 10 business questions with CTEs, window functions and conditional aggregation rather than in the notebook, so the logic is reproducible in the database.",
      "Build an interactive Power BI dashboard with Power Query and DAX, and write up findings and recommendations for stakeholders.",
    ],
    stack: [
      "Python",
      "pandas",
      "SQLAlchemy",
      "PostgreSQL",
      "SQL (CTEs, Window Functions)",
      "Power BI",
      "Power Query",
      "DAX",
    ],
    results: [
      { value: "80 / 18 / 2", label: "loyal / returning / new (%)", note: "loyalty is the dominant segment" },
      { value: "$59.49", label: "subscriber spend per purchase", note: "vs. $59.87 for non-subscribers \u2014 no uplift" },
      { value: "68%", label: "of revenue from male customers", note: "$157.9K vs. $75.2K \u2014 but see the caveat" },
    ],
    businessImpact:
      "The subscription finding is the one that changes a decision: subscribers spend essentially the same per purchase as everyone else ($59.49 vs. $59.87), so the programme cannot be justified on basket size and needs a different rationale. The gender split is deliberately reported with its caveat attached \u2014 every discounted purchase in this dataset was made by a male customer, so discount effect and gender effect cannot be separated, and any targeting decision drawn from that cut would be unsound. Saying so is the analysis; reporting the 68% alone would have been the mistake.",
    links: {
      github:
        "https://github.com/VikhyatKoppalgithub/customer-trends-data-analysis-SQL-Python-PowerBI",
    },
  },

  {
    slug: "customer-segmentation",
    title: "Customer Segmentation & Targeted Marketing",
    tagline:
      "Broke a single undifferentiated customer base into 4+ behavioral segments, then made the findings self-serve.",
    context: "Tequed Labs · Data Analyst Intern",
    period: "Sep 2022 – Dec 2022",
    category: "Customer Analytics · BI Reporting",
    kind: "Professional",
    headlineMetrics: [
      { value: "4+", label: "behavioral segments identified" },
      { value: "25%", label: "reporting efficiency gain" },
      { value: "3", label: "Tableau dashboards shipped" },
    ],
    problem:
      "Marketing was addressing the customer base as if it were one audience, which meant every campaign was tuned to an average customer who didn't exist. Stakeholders also had no self-serve view of performance — every question required an analyst.",
    dataset: "Customer behavioral and transaction data.",
    approach: [
      "Applied K-means clustering to customer behavioral data to identify natural groupings rather than imposing predetermined demographic buckets.",
      "Profiled the resulting 4+ segments into descriptions a marketing stakeholder could act on.",
      "Built 3 Tableau dashboards so recurring questions could be answered without an analyst in the loop.",
      "Documented the analytical findings and translated them into targeted marketing recommendations.",
    ],
    stack: ["Python", "K-Means Clustering", "Tableau", "Segmentation Analysis", "Data Storytelling"],
    results: [
      { value: "4+", label: "behavioral segments", note: "each with actionable profiles" },
      { value: "25%", label: "reporting efficiency improvement", note: "via self-serve dashboards" },
      { value: "3", label: "dashboards delivered", note: "adopted by business stakeholders" },
    ],
    businessImpact:
      "Moved marketing from one-size-fits-all to segment-specific targeting, and moved reporting from request-driven to self-serve. The second change compounds: every hour not spent rebuilding the same report is an hour available for the next analysis.",
    diagram: "segmentation",
    links: {},
  },

  {
    slug: "hr-rag-assistant",
    title: "Northwind HR Assistant — RAG with an Evaluation Harness",
    tagline:
      "Five retrieval strategies, scored on 31 questions — and a result that overturned the choice I would otherwise have shipped.",
    context: "Personal project · no framework dependencies",
    period: "2026",
    category: "Knowledge Retrieval · AI",
    kind: "Personal",
    headlineMetrics: [
      { value: "1.000", label: "Hit@5 with two-stage rerank" },
      { value: "5", label: "strategies benchmarked" },
      { value: "~60", label: "lines of BM25, from scratch" },
    ],
    problem:
      "Most RAG projects ship a pipeline and assert that it works. Without measurement there's no way to tell whether a change helped or just felt better — and the intuitive architecture choice is not always the right one. The harder question isn't 'can I build retrieval', it's 'can I prove which retrieval is better on my data'.",
    dataset:
      "An employee handbook indexed into 51 chunks, evaluated against 28 questions with known correct answers plus 3 deliberately unanswerable ones — so the system is scored on knowing when to decline, not only on recall.",
    approach: [
      "Built without LangChain, LlamaIndex, or a vector database — BM25 is implemented from scratch in roughly 60 lines so the ranking formula is visible and inspectable rather than hidden behind an abstraction.",
      "Benchmarked five strategies on the same question set: BM25, dense embeddings, hybrid fusion, and two-stage variants that retrieve 20 candidates then reorder them with a cross-encoder.",
      "Scored every strategy on Hit@5, MRR, and Recall@5, so ranking quality is separated from raw retrieval — a strategy can find the right passage and still bury it.",
      "Diagnosed the failures rather than just tallying them: BM25 missed every paraphrase ('I'm having a baby soon' never says 'parental'), while dense retrieval missed a question where three near-identical stipend sections sat almost on top of each other in vector space.",
    ],
    stack: [
      "Python",
      "BM25 (from scratch)",
      "Dense Embeddings",
      "Cross-Encoder Reranking",
      "Hybrid Retrieval",
      "Evaluation Harness",
    ],
    results: [
      { value: "1.000", label: "Hit@5 and Recall@5", note: "dense + rerank, perfect on the set" },
      { value: "0.964", label: "MRR", note: "vs. 0.911 dense, 0.846 hybrid" },
      { value: "31", label: "graded questions", note: "28 answerable + 3 that shouldn't be" },
    ],
    businessImpact:
      "The headline finding is a negative one, and that's the useful part: hybrid retrieval — the conventional default — scored worse on MRR than plain dense retrieval, because fusing in BM25's weaker ranking pushed correct passages down. Two-stage reranking then recovered an answer that no single-stage strategy could find at all. Without the eval harness, hybrid would have shipped and been reported as the better system. That is the argument for measuring retrieval instead of assuming it.",
    diagram: "rag",
    links: {
      github: "https://github.com/VikhyatKoppalgithub/HR_Chatbot_Assistant",
      // Static GitHub Pages build: the retrieval engine was ported to
      // JavaScript and runs client-side, so there is no server to sleep,
      // time out, or bill. Never idles like a hosted app demo would.
      demo: "https://vikhyatkoppalgithub.github.io/HR_Chatbot_Assistant/",
    },
  },
];

/**
 * The section renders two groups. Paid client and industry work leads;
 * self-directed and coursework projects follow. Order inside each group is
 * simply the order of this array.
 */
export const professionalProjects = projects.filter((p) => p.kind === "Professional");
export const personalProjects = projects.filter((p) => p.kind !== "Professional");
