// Single source of portfolio content. Pure data: no JSX and no React imports.
// Brand SVGs resolve through string keys in logos.js. Lucide icons resolve
// through the icon-key map in About.jsx.
//
// github.json (scripts/sync-github.mjs) and logos.js stay separate.
//
// Accuracy:
// - profile is the 2026-10-11 LinkedIn "Save to PDF" export, plus DP-600
//   (owner-verified 2026-11-18; not in that export). Do not invent issuers or dates.
// - pipelines restates only the Curi role in profile.experience. Do not add
//   platforms, tools, or metrics that are not listed there.
// - projects array order is display order. Featured is capped at four.
//   Each project has description plus verified highlights. No em dashes.
//   Martian Dynamics (id 9) restates the owner-submitted Founders Inc
//   Frontier I application. No Mars Warehouse #88 copy. No invented
//   production traction, revenue, or churn-model score. The 653 orders
//   are a 90-day demo window. No github URL (companion repo names only).
// - learning years come from each repo's GitHub creation date. Dated
//   certifications are appended at render time.
// - aiStats values come from the Cursor profile read on cursor.asOf. A null
//   stat stays hidden.
// - The unverified "30% efficiency / 25% query performance" About pull quote
//   was removed on purpose. Do not add it back or invent replacement metrics.

export const portfolioData = {
  "profile": {
    "linkedinUrl": "https://www.linkedin.com/in/rithvikpanchumarthi/",
    "asOf": "2026-10-11",
    "headline": "Senior Data Engineer | SQL, Azure, Databricks, Snowflake, Python, GCP, BI",
    "location": "Greater Minneapolis-St. Paul Area",
    "experience": [
      {
        "role": "Senior Data Engineer",
        "company": "Curi",
        "start": "Oct 2025",
        "end": null,
        "location": "Greater Minneapolis-St. Paul Area",
        "highlights": [
          "Ran SQL-based ETL validation across Databricks and AWS pipelines (Spark, Airflow, Delta Lake) for Investment Management, Medical, and Insurance domains.",
          "Mapped source columns to target schemas and checked foreign keys, primary-key uniqueness, NOT NULL, orphan records, duplicates, and row counts across bronze, silver, silver_stage, and gold.",
          "Engineered 10+ SQL conversion notebooks with DDL and INSERT pipelines that populate silver-layer Delta tables (entity, address, phone, claim, policy, risk, coverage).",
          "Used anti-joins and ROW_NUMBER() partitioning to enforce one-primary-per-entity rules on high-volume insurance data.",
          "Maintained GitHub CI/CD workflows and pull-request reviews for Databricks notebooks and schema migrations."
        ]
      },
      {
        "role": "Data Consultant",
        "company": "On-Demand Group",
        "start": "Oct 2025",
        "end": "Jun 2026",
        "location": null,
        "highlights": [
          "Represented On-Demand Group as a data consultant on modern data platforms for Curi.",
          "Developed SQL and Databricks expertise and implemented CI/CD deployments to streamline project workflows."
        ]
      },
      {
        "role": "Software Engineer",
        "company": "Cloud IT Tec Inc",
        "start": "Sep 2025",
        "end": "Oct 2025",
        "location": null,
        "highlights": []
      },
      {
        "role": "Data Engineer",
        "company": "Midtown Consulting Group",
        "start": "Jan 2025",
        "end": "Jun 2025",
        "location": null,
        "highlights": [
          "Validated ingestion, curation, and provisioning workflows with Azure Data Factory, Azure Data Lake Storage, and Azure Synapse Analytics (client: University of Central Florida).",
          "Applied SQL and Spark transformations and Azure DevOps CI/CD for automated pipeline releases.",
          "Supported Power BI reporting from SQL managed instances and Synapse serverless SQL pools."
        ]
      },
      {
        "role": "Data Analyst",
        "company": "Midtown Consulting Group",
        "start": "Nov 2023",
        "end": "Dec 2024",
        "location": "Orlando, Florida, United States",
        "highlights": [
          "Built Power BI dashboards and Azure Analysis Services models for leadership KPI tracking.",
          "Added data validation rules and Azure Purview governance to catch data discrepancies.",
          "Automated SQL and Power BI reporting for student-feedback turnaround (University of Central Florida)."
        ]
      },
      {
        "role": "Graduate Research Assistant",
        "company": "St. Cloud State University",
        "start": "Jan 2022",
        "end": "Dec 2022",
        "location": "St Cloud, Minnesota, United States",
        "highlights": [
          "Built SQL Server stored procedures and Python data workflows for course-evaluation reporting.",
          "Built Tableau dashboards for faculty course-evaluation reporting."
        ]
      },
      {
        "role": "Data Analyst",
        "company": "Aarleo technologies",
        "start": "Mar 2019",
        "end": "Jul 2021",
        "location": null,
        "highlights": [
          "Built Spark-based ETL/ELT pipelines and Python validation routines for production and inventory analytics.",
          "Redesigned SQL Server schemas and tuned Snowflake and Redshift queries.",
          "Orchestrated AWS workflows with Glue, S3, Redshift, Airflow, Lambda, and Step Functions.",
          "Published Power BI and Tableau dashboards for operational and campaign reporting."
        ]
      }
    ],
    "education": [
      {
        "school": "St. Cloud State University",
        "degree": "Master's degree, Computer and Information Systems Security/Information Assurance",
        "start": "Aug 2021",
        "end": "May 2023"
      },
      {
        "school": "Jawaharlal Nehru Technological University",
        "degree": "Bachelor of Technology (BTech), Computer Science",
        "start": "2016",
        "end": "2020"
      }
    ],
    "certifications": [
      {
        "name": "Microsoft Azure DP-203",
        "issuer": "Microsoft",
        "date": null,
        "featured": true
      },
      {
        "name": "Microsoft Azure DP-900",
        "issuer": "Microsoft",
        "date": null,
        "featured": true
      },
      {
        "name": "Microsoft DP-600",
        "issuer": "Microsoft",
        "date": null,
        "featured": true
      },
      {
        "name": "DataOps with Apache Iceberg using Spark, Nessie, and Dremio",
        "issuer": null,
        "date": null
      },
      {
        "name": "Data Analytics and Visualization Virtual Experience",
        "issuer": null,
        "date": null
      },
      {
        "name": "Microsoft Excel Skills Virtual Experience Program",
        "issuer": null,
        "date": null
      },
      {
        "name": "Google Analytics Beginner",
        "issuer": null,
        "date": null,
        "hidden": true
      },
      {
        "name": "30-Minute Resume Refresh",
        "issuer": null,
        "date": null,
        "hidden": true
      }
    ]
  },
  "projects": [
    {
      "id": 9,
      "title": "Martian Dynamics: Multi-Agent Data Team",
      "description": "Git-backed 8-agent AI data team (Master/Orchestrator, Architect, Engineer, QA, Analyst, BI Developer, Data Scientist, and ML Engineer). Agents work from JSON task envelopes on stacked PRs under bot/<slug>/<workflow> branches, with automated lane_check, QA validation reports that include failed_layer, and a human-in-the-loop merge gate (a human merges PRs). Bronze and Silver run on PostgreSQL 17 / Supabase; Gold is a DuckDB / MotherDuck star schema that powers BI marts, a KPI semantic layer, and demand forecasting and churn models. Current domain is FSB / Jade Kitchen, with companion storefront FSB-User (19 merged PRs) and Data-Software (177 PRs, 164 merged). On 653 demo orders over 90 days, 46/46 product and QA checks passed (a demo window, not production traction).",
      "highlights": [
        "Orchestrator coordinates Architect, Engineer, QA, Analyst, BI Developer, Data Scientist, and ML Engineer from JSON task envelopes on stacked PRs.",
        "Bronze and Silver on PostgreSQL 17 / Supabase; Gold is a DuckDB / MotherDuck star schema for BI marts, a KPI semantic layer, and forecasting models.",
        "FSB / Jade Kitchen domain, with companion FSB-User (19 merged PRs) and Data-Software (177 PRs, 164 merged).",
        "46/46 product and QA checks passed on 653 demo orders over 90 days (demo window, not production traction)."
      ],
      "technologies": [
        "PostgreSQL 17",
        "Supabase",
        "DuckDB",
        "MotherDuck",
        "Medallion Architecture",
        "Star Schema",
        "Multi-Agent Orchestration",
        "Git",
        "Forecasting"
      ],
      "architecture": {
        "flow": [
          {
            "label": "Orchestrator",
            "note": "Master/Orchestrator plus Architect, Engineer, QA, Analyst, BI Developer, Data Scientist, and ML Engineer"
          },
          {
            "label": "BRONZE",
            "note": "Bronze layer on PostgreSQL 17 / Supabase"
          },
          {
            "label": "SILVER",
            "note": "Silver layer on PostgreSQL 17 / Supabase"
          },
          {
            "label": "GOLD",
            "note": "DuckDB / MotherDuck star schema: BI marts, KPI semantic layer, demand forecasting and churn models"
          }
        ],
        "controls": [
          {
            "label": "Governance",
            "note": "JSON task envelopes, stacked PRs on bot/<slug>/<workflow>, automated lane_check, QA reports with failed_layer, human merge gate"
          },
          {
            "label": "Domain",
            "note": "FSB / Jade Kitchen; companion FSB-User (19 merged PRs) and Data-Software (177 PRs, 164 merged)"
          },
          {
            "label": "QA window",
            "note": "46/46 product and QA checks passed on 653 demo orders over 90 days (demo orders, not production traction)"
          }
        ]
      },
      "featured": true
    },
    {
      "id": 7,
      "title": "Snowflake Cloud Data Warehouse & Governance",
      "description": "Tasty Bytes warehouse on Snowflake: raw, harmonized, and analytics schemas loaded from S3 stages, with RBAC, dynamic masking, and financial governance SQL in the public Snowflake repo.",
      "highlights": [
        "Loaded POS and customer files from S3 stages into raw tables, then joined orders, menu, location, and loyalty into harmonized and analytics views.",
        "Designed RBAC roles (admin, data engineer, data scientist, BI, dev) with current and future object grants.",
        "Applied dynamic data masking with tag-based PII classification.",
        "Implemented resource monitors, auto-suspend/resume, statement timeouts, and on-demand warehouse scaling (Financial_Governance.sql)."
      ],
      "technologies": [
        "Snowflake",
        "Data Warehousing",
        "RBAC",
        "Data Masking",
        "Resource Monitors",
        "Cost Governance",
        "SQL",
        "Cloud Architecture"
      ],
      "github": "https://github.com/RithvikPanchumarthi/Snowflake",
      "logos": [
        "snowflake"
      ],
      "architecture": {
        "flow": [
          {
            "label": "S3 stages",
            "note": "Raw POS and customer files"
          },
          {
            "label": "RAW",
            "note": "Landed tables"
          },
          {
            "label": "HARMONIZED",
            "note": "Orders, menu, location and loyalty joined"
          },
          {
            "label": "ANALYTICS",
            "note": "Analytics views"
          }
        ],
        "controls": [
          {
            "label": "RBAC",
            "note": "Admin, data engineer, data scientist, BI and dev roles with current and future grants"
          },
          {
            "label": "Data masking",
            "note": "Dynamic masking policies with tag-based PII classification"
          },
          {
            "label": "Cost governance",
            "note": "Resource monitors with tiered credit alerts, auto-suspend/resume, timeouts and on-demand scaling"
          }
        ]
      },
      "featured": true
    },
    {
      "id": 4,
      "title": "Marketing Campaign Analytics Platform",
      "description": "Tableau Public dashboards plus ETL on an Airbnb dataset, published from the Tableau repo (KPI workbook and geographic views).",
      "highlights": [
        "Cleaned and transformed an Airbnb dataset for dashboard use.",
        "Published Tableau dashboards on Tableau Public (KPI metrics workbook and geographic analysis with filters)."
      ],
      "technologies": [
        "Tableau",
        "ETL Pipelines",
        "Data Cleaning",
        "Business Intelligence",
        "Campaign Analytics",
        "Visualization"
      ],
      "github": "https://public.tableau.com/app/profile/rithvik.sai.panchumarthi",
      "demo": "https://public.tableau.com/app/profile/rithvik.sai.panchumarthi",
      "image": "/data-portfolio/TABLEAU.jpg",
      "imageSize": {
        "width": 2695,
        "height": 1414
      },
      "featured": true
    },
    {
      "id": 2,
      "title": "Advanced SQL Data Processing",
      "description": "SQL Server cleaning and transformation on the Nashville Housing dataset in WorkwithSQL/SQL2.ipynb.",
      "highlights": [
        "Profiled and cleaned Nashville Housing records in SQL Server (SQL2.ipynb).",
        "Wrote transformation and validation queries for analytical workloads.",
        "Published the notebook in the public WorkwithSQL repository."
      ],
      "technologies": [
        "SQL Server",
        "Data Profiling",
        "ETL",
        "Data Validation",
        "Performance Optimization"
      ],
      "github": "https://github.com/RithvikPanchumarthi/WorkwithSQL/blob/main/SQL2.ipynb",
      "image": "/data-portfolio/Data_Cleaning.png",
      "imageSize": {
        "width": 838,
        "height": 456
      },
      "featured": true
    },
    {
      "id": 8,
      "title": "WorkVibe: Talent Matching SaaS",
      "description": "DataExpert.io Vibe Coding Challenge: a Next.js 15 SaaS that scores job fit with a weighted Vibe Match instead of keyword search.",
      "highlights": [
        "5-10-5 skill hierarchy (high confidence, moderate, aware) weighted at 100%, 60%, and 20%.",
        "Supabase auth with GitHub OAuth; Stripe webhooks for premium accounts.",
        "Premium listings sorted with PostgreSQL indexing; structured-output skill extraction from PDF resumes."
      ],
      "technologies": [
        "Next.js",
        "TypeScript",
        "Supabase",
        "PostgreSQL",
        "Prisma",
        "Stripe",
        "Tailwind CSS"
      ],
      "github": "https://github.com/RithvikPanchumarthi/Vibing-with-ZACH-LI",
      "demo": "https://vibing-with-zach-li-guvx.vercel.app/",
      "logos": [
        "nextjs",
        "typescript",
        "supabase",
        "postgresql"
      ],
      "featured": false
    },
    {
      "id": 6,
      "title": "Sales Performance Analytics Dashboard",
      "description": "Power BI dashboards and Excel models from the Visualization_with_PowerBI repo (survey dashboard, store-expense views, DAX and Power Query workbooks).",
      "highlights": [
        "Built Power BI reports with DAX, Power Query, relationships, drill-down, bins, and conditional formatting.",
        "Modeled Excel source workbooks used by those .pbix files.",
        "Published a data-professionals survey dashboard alongside store-expense and scenario workbooks."
      ],
      "technologies": [
        "Power BI",
        "Excel",
        "DAX",
        "Data Modeling",
        "KPI Dashboards",
        "Financial Analysis",
        "Visualization"
      ],
      "github": "https://github.com/RithvikPanchumarthi/Visualization_with_PowerBI",
      "image": "/data-portfolio/Power_BI.jpg",
      "imageSize": {
        "width": 474,
        "height": 266
      },
      "featured": false
    },
    {
      "id": 5,
      "title": "COVID-19 Data Intelligence System",
      "description": "SQL analysis of COVID-19 deaths and vaccinations in WorkwithSQL/SQL.ipynb, using the repo's CovidDeaths.csv and CovidVaccinations.csv files.",
      "highlights": [
        "Queried COVID-19 death and vaccination tables in SQL.ipynb.",
        "Joined and filtered regional spread and vaccination trends for reporting.",
        "Kept the public notebook and CSV sources in the WorkwithSQL repository."
      ],
      "technologies": [
        "SQL",
        "Data Analysis",
        "Statistical Analysis"
      ],
      "github": "https://github.com/RithvikPanchumarthi/WorkwithSQL/blob/main/SQL.ipynb",
      "image": "/data-portfolio/Data-Exploration.jpg",
      "imageSize": {
        "width": 556,
        "height": 419
      },
      "featured": false
    },
    {
      "id": 1,
      "title": "Python Data Engineering Suite",
      "description": "Python notebooks in the public python repo: analytics, pandas/NumPy, sqlite3, Spark, and an Amazon product-price scraper.",
      "highlights": [
        "Scraped an Amazon product page with BeautifulSoup and requests, writing title, price, and date to CSV.",
        "Practiced pandas, NumPy, sqlite3, and Spark in dedicated Jupyter notebooks.",
        "Included file-sorting and CSV-ingest notebooks in the same repository."
      ],
      "technologies": [
        "Python",
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Seaborn",
        "Web Scraping",
        "API Integration"
      ],
      "github": "https://github.com/RithvikPanchumarthi/python",
      "image": "/data-portfolio/Python.png",
      "imageSize": {
        "width": 1031,
        "height": 496
      },
      "featured": false
    },
    {
      "id": 3,
      "title": "Enterprise Excel Analytics Solutions",
      "description": "Excel workbooks in WorkwithExcel covering pivot tables, formulas, XLOOKUP, conditional formatting, charts, macros, data cleaning, and dashboards.",
      "highlights": [
        "Built worksheets with pivot tables, formulas, XLOOKUP, and conditional formatting.",
        "Created charts, macros, and dashboard files in themed folders.",
        "Documented the cleaning-to-dashboard approach in the repository README."
      ],
      "technologies": [
        "Microsoft Excel",
        "Financial Modeling",
        "Business Intelligence",
        "Automated Reporting"
      ],
      "github": "https://github.com/RithvikPanchumarthi/WorkwithExcel",
      "image": "/data-portfolio/Excel.png",
      "imageSize": {
        "width": 618,
        "height": 348
      },
      "featured": false
    }
  ],

  "pipelines": {
    "context": {
      "role": "Senior Data Engineer, Curi",
      "summary": "Analytical platform on Databricks / AWS for investment management, medical and insurance datasets, built with Apache Spark and orchestrated with Airflow."
    },
    "stages": [
      {
        "key": "sources",
        "name": "Sources",
        "tone": "neutral",
        "summary": "Investment management, medical and insurance datasets.",
        "points": [
          "Source systems feeding the Databricks / AWS analytical platform."
        ],
        "tech": [
          "AWS",
          "Databricks"
        ]
      },
      {
        "key": "bronze",
        "name": "Bronze",
        "tone": "bronze",
        "summary": "Data landed as ingested.",
        "points": [
          "The raw layer that silver tables are rebuilt from, processed with Apache Spark."
        ],
        "tech": [
          "Apache Spark",
          "Delta Lake"
        ]
      },
      {
        "key": "silver",
        "name": "Silver",
        "tone": "silver",
        "summary": "Cleaned, conformed entity tables.",
        "entities": [
          "entity",
          "address",
          "phone",
          "claim",
          "policy",
          "risk",
          "coverage"
        ],
        "points": [
          "10+ SQL conversion notebooks with DDL and INSERT pipelines populate silver Delta tables: entity, address, phone, claim, policy, risk and coverage.",
          "Anti-joins and ROW_NUMBER() partitioning prevent fan-out and duplicates in high-volume insurance transformations."
        ],
        "tech": [
          "Spark SQL",
          "Delta Lake"
        ]
      },
      {
        "key": "quality",
        "name": "Quality gate",
        "tone": "neutral",
        "summary": "Checks before anything moves to gold.",
        "points": [
          "Primary-key uniqueness, NOT NULL, and duplicate-detection checks.",
          "Foreign-key orphan checks and row-count reconciliation keep migrations into gold-layer pipelines reliable."
        ],
        "tech": [
          "Data Quality",
          "SQL"
        ]
      },
      {
        "key": "gold",
        "name": "Gold",
        "tone": "gold",
        "summary": "Analytics-ready layer.",
        "points": [
          "Gold-layer pipelines fed only by data that passed the silver checks."
        ],
        "tech": [
          "Delta Lake",
          "Analytics"
        ]
      }
    ],
    "rails": [
      {
        "label": "Orchestration",
        "value": "Apache Airflow"
      },
      {
        "label": "Compute",
        "value": "Apache Spark on Databricks / AWS"
      },
      {
        "label": "CI/CD",
        "value": "Git + GitHub schema migrations, PR reviews in Agile sprints"
      }
    ],
    "defaultStageKey": "silver"
  },
  "workbench": {
    "ddlDisclaimer": "Conceptual DDL: only verified table names plus labeled primary keys and SCD/medallion audit columns. No row counts. Remaining source columns are not enumerated.",
    "entities": [
      {
        "key": "entity",
        "name": "entity",
        "table": "silver.entity",
        "comment": "Silver-layer Delta table populated by SQL conversion notebooks with DDL and INSERT pipelines.",
        "columns": [
          { "name": "entity_id", "type": "STRING", "constraint": "NOT NULL", "note": "Conceptual primary key" },
          { "name": "_ingested_at", "type": "TIMESTAMP", "constraint": "", "note": "Medallion ingest audit" },
          { "name": "is_current", "type": "BOOLEAN", "constraint": "", "note": "SCD current-row flag" }
        ]
      },
      {
        "key": "address",
        "name": "address",
        "table": "silver.address",
        "comment": "Silver-layer Delta table in the Curi Databricks medallion (entity family).",
        "columns": [
          { "name": "address_id", "type": "STRING", "constraint": "NOT NULL", "note": "Conceptual primary key" },
          { "name": "entity_id", "type": "STRING", "constraint": "", "note": "Conceptual foreign key used by orphan-record checks" },
          { "name": "_ingested_at", "type": "TIMESTAMP", "constraint": "", "note": "Medallion ingest audit" },
          { "name": "is_current", "type": "BOOLEAN", "constraint": "", "note": "SCD current-row flag" }
        ]
      },
      {
        "key": "phone",
        "name": "phone",
        "table": "silver.phone",
        "comment": "Silver-layer Delta table in the Curi Databricks medallion (entity family).",
        "columns": [
          { "name": "phone_id", "type": "STRING", "constraint": "NOT NULL", "note": "Conceptual primary key" },
          { "name": "entity_id", "type": "STRING", "constraint": "", "note": "Conceptual foreign key used by orphan-record checks" },
          { "name": "_ingested_at", "type": "TIMESTAMP", "constraint": "", "note": "Medallion ingest audit" },
          { "name": "is_current", "type": "BOOLEAN", "constraint": "", "note": "SCD current-row flag" }
        ]
      },
      {
        "key": "claim",
        "name": "claim",
        "table": "silver.claim",
        "comment": "Silver-layer Delta table for insurance claim records, populated by SQL conversion notebooks.",
        "columns": [
          { "name": "claim_id", "type": "STRING", "constraint": "NOT NULL", "note": "Conceptual primary key" },
          { "name": "_ingested_at", "type": "TIMESTAMP", "constraint": "", "note": "Medallion ingest audit" },
          { "name": "is_current", "type": "BOOLEAN", "constraint": "", "note": "SCD current-row flag" }
        ]
      },
      {
        "key": "policy",
        "name": "policy",
        "table": "silver.policy",
        "comment": "Silver-layer Delta table for insurance policy records, populated by SQL conversion notebooks.",
        "columns": [
          { "name": "policy_id", "type": "STRING", "constraint": "NOT NULL", "note": "Conceptual primary key" },
          { "name": "_ingested_at", "type": "TIMESTAMP", "constraint": "", "note": "Medallion ingest audit" },
          { "name": "is_current", "type": "BOOLEAN", "constraint": "", "note": "SCD current-row flag" }
        ]
      },
      {
        "key": "risk",
        "name": "risk",
        "table": "silver.risk",
        "comment": "Silver-layer Delta table for risk records, populated by SQL conversion notebooks.",
        "columns": [
          { "name": "risk_id", "type": "STRING", "constraint": "NOT NULL", "note": "Conceptual primary key" },
          { "name": "_ingested_at", "type": "TIMESTAMP", "constraint": "", "note": "Medallion ingest audit" },
          { "name": "is_current", "type": "BOOLEAN", "constraint": "", "note": "SCD current-row flag" }
        ]
      },
      {
        "key": "coverage",
        "name": "coverage",
        "table": "silver.coverage",
        "comment": "Silver-layer Delta table for coverage records, populated by SQL conversion notebooks.",
        "columns": [
          { "name": "coverage_id", "type": "STRING", "constraint": "NOT NULL", "note": "Conceptual primary key" },
          { "name": "_ingested_at", "type": "TIMESTAMP", "constraint": "", "note": "Medallion ingest audit" },
          { "name": "is_current", "type": "BOOLEAN", "constraint": "", "note": "SCD current-row flag" }
        ]
      }
    ],
    "qualityGates": [
      {
        "key": "pk",
        "name": "Primary-key uniqueness",
        "layers": ["silver", "quality", "gold"],
        "description": "Primary-key uniqueness checks on silver Delta tables before gold-layer pipelines."
      },
      {
        "key": "not_null",
        "name": "NOT NULL constraints",
        "layers": ["silver", "quality", "gold"],
        "description": "NOT NULL checks on required keys as part of silver-to-gold migration reliability."
      },
      {
        "key": "orphan",
        "name": "Foreign-key orphan checks",
        "layers": ["quality", "gold"],
        "description": "Orphan-record checks so related silver rows are not promoted with missing parents."
      },
      {
        "key": "rowcount",
        "name": "Row-count reconciliation",
        "layers": ["quality", "gold"],
        "description": "Row-count reconciliation to keep migrations into gold-layer pipelines reliable."
      },
      {
        "key": "duplicates",
        "name": "Duplicate detection",
        "layers": ["silver", "quality", "gold"],
        "description": "Duplicate-detection checks after SQL DDL and INSERT processing, before gold-layer promotion."
      }
    ]
  },
  "learning": [
    {
      "year": 2023,
      "title": "Analytics foundations",
      "kind": "repo",
      "summary": "SQL on COVID-19 and Nashville Housing data, Python data cleaning and analysis, Excel modeling, and dashboards in Tableau and Power BI.",
      "repos": [
        "WorkwithSQL",
        "python",
        "WorkwithExcel",
        "Tableau",
        "Visualization_with_PowerBI",
        "Storytelling"
      ]
    },
    {
      "year": 2023,
      "title": "Cloud warehousing with Snowflake",
      "kind": "repo",
      "summary": "Tasty Bytes warehouse: raw, harmonized and analytics schemas, RBAC, masking policies and resource monitors.",
      "repos": [
        "Snowflake"
      ]
    },
    {
      "year": 2023,
      "title": "Distributed processing with Spark",
      "kind": "repo",
      "summary": "Spark notebooks and Python sources for data engineering workloads.",
      "repos": [
        "Spark"
      ]
    },
    {
      "year": 2025,
      "title": "Data modeling: cumulative table design",
      "kind": "course",
      "summary": "Studied cumulative table patterns for tracking entity history efficiently.",
      "repos": [
        "cumulative-table-design"
      ]
    },
    {
      "year": 2025,
      "title": "Python for data engineering and LM engineering",
      "kind": "course",
      "summary": "Python data engineering coursework and probability-distribution notebooks for language-model engineering.",
      "repos": [
        "python-for-data-engineering",
        "LM_Engineering"
      ]
    },
    {
      "year": 2026,
      "title": "DataExpert.io Vibe Coding Challenge",
      "kind": "repo",
      "summary": "Shipped WorkVibe, a full-stack Next.js 15 SaaS with weighted skill matching, Supabase auth and Stripe payments.",
      "repos": [
        "Vibing-with-ZACH-LI"
      ]
    },
    {
      "year": 2026,
      "title": "Data Engineering Handbook",
      "kind": "course",
      "summary": "A curated collection of data engineering learning resources.",
      "repos": [
        "data-expert-rithvik"
      ]
    }
  ],
  "aiStats": {
    "cursor": {
      "profileUrl": "https://cursor.com/@rithvikbuilds4u",
      "asOf": "2026-10-11",
      "tokens": 95500000,
      "agents": 5,
      "longestRunningAgent": "7.5h",
      "models": [
        "Grok 4.6",
        "Claude Opus 5.5"
      ]
    },
    "workflow": [
      {
        "tool": "Cursor",
        "text": "Project rules and skills in .cursor/ guide agent work on this repo."
      },
      {
        "tool": "Claude Code",
        "text": "Reads the same skills through .claude/skills symlinks, with CLAUDE.md pointing at the shared project docs."
      },
      {
        "tool": "Shared memory",
        "text": "Both tools read and log to one project memory file, so either developer can pick up where the other left off."
      }
    ]
  },
  "site": {
    "links": {
      "email": "rithvikpanchumarthi@gmail.com",
      "mailto": "mailto:rithvikpanchumarthi@gmail.com",
      "github": "https://github.com/RithvikPanchumarthi",
      "linkedin": "https://www.linkedin.com/in/rithvikpanchumarthi/",
      "linktree": "https://linktr.ee/rithvikpanchumarthi",
      "tableau": "https://public.tableau.com/app/profile/rithvik.sai.panchumarthi"
    },
    "header": {
      "name": "Rithvik Panchumarthi",
      "identity": "Rithvik Panchumarthi | Senior Data Engineer",
      "role": "Senior Data Engineer",
      "quote": "Data is the new oil, but unlike oil, data is reusable and grows more valuable with use.",
      "navLabel": "Primary",
      "menuOpen": "Menu",
      "menuClose": "Close",
      "nav": [
        { "label": "Workbench", "href": "#workbench" },
        { "label": "Martian", "href": "#martian" },
        { "label": "Experience", "href": "#experience" },
        { "label": "Projects", "href": "#projects" },
        { "label": "Contact", "href": "#contact" }
      ],
      "socialLinks": [
        {
          "href": "https://github.com/RithvikPanchumarthi",
          "label": "GitHub",
          "external": true
        },
        {
          "href": "https://www.linkedin.com/in/rithvikpanchumarthi/",
          "label": "LinkedIn",
          "external": true
        },
        {
          "href": "mailto:rithvikpanchumarthi@gmail.com",
          "label": "Email",
          "external": false
        }
      ]
    },
    "hero": {
      "location": "Minneapolis, MN, USA (Open to Relocation)",
      "resume": {
        "href": "https://linktr.ee/rithvikpanchumarthi",
        "label": "Resume & Links"
      }
    },
    "views": {
      "groupLabel": "Portfolio view",
      "workbench": "Workbench",
      "editorial": "Editorial",
      "loadingWorkbench": "Loading workbench view"
    },
    "editions": {
      "navLabel": "Company Editions",
      "navShort": "Editions",
      "directoryKicker": "Recruiter showcases",
      "directoryTitle": "Company Editions",
      "directoryLead": "Custom, unofficial recruiter layouts mapped to Rithvik's verified data engineering work. These pages are not affiliated with the named companies, and Rithvik has not been employed by them.",
      "searchLabel": "Search editions",
      "searchPlaceholder": "Search by company, HQ, or industry",
      "industryLabel": "Industry",
      "industryAll": "All industries",
      "mnHqLabel": "Twin Cities / MN HQ",
      "copyLink": "Copy Recruiter Link",
      "copyNote": "Copy Outreach Note",
      "copied": "Copied",
      "sharePack": "Share Pack",
      "sharePackTitle": "Recruiter Share Pack",
      "sharePackLead": "Offline QR and outreach copy from verified portfolio facts: Curi Databricks, 5+ yrs ETL/ELT, DP-203/DP-600/DP-900, Minneapolis MN. Unofficial recruiter homage.",
      "shareTabLink": "Direct Link",
      "shareTabLinkedin": "LinkedIn DM",
      "shareTabEmail": "Recruiter Email",
      "shareCopyTab": "Copy",
      "shareDownloadQr": "Download QR SVG",
      "shareQrLabel": "QR code for this recruiter edition",
      "shareClose": "Close share pack",
      "exportCsv": "Export CSV (60)",
      "editionDocumentTitle": "Rithvik Panchumarthi × {company}: Custom Recruiter Edition",
      "directoryDocumentTitle": "Rithvik Panchumarthi: Company Editions Directory ({count})",
      "editionMetaDescription": "Unofficial custom recruiter edition for {company}. Rithvik Panchumarthi, Senior Data Engineer at Curi (Databricks), 5+ yrs ETL/ELT, DP-203/DP-600/DP-900, Minneapolis MN. Design homage, not an affiliation.",
      "directoryMetaDescription": "Directory of {count} unofficial company recruiter editions of Rithvik Panchumarthi's data engineering portfolio. Verified Curi Databricks, certs, and Minneapolis MN facts only.",
      "shareLinkedin": "Hi. Custom unofficial recruiter page for {company}: {url}\n\nCuri Databricks, 5+ yrs ETL/ELT, {certs}, Minneapolis MN. Homage, not affiliation. Rithvik",
      "shareEmailSubject": "Unofficial recruiter edition: Rithvik Panchumarthi × {company}",
      "shareEmailBody": "Hi,\n\nSharing an unofficial custom recruiter edition of my data engineering work for {company}:\n{url}\n\nVerified facts only: Senior Data Engineer at Curi (Databricks medallion), 5+ yrs ETL/ELT (on record since Mar 2019), {certs}, Minneapolis MN. Design homage, not an affiliation or employment claim.\n\nHappy to walk through the Curi Databricks work if useful.\n\nRithvik Panchumarthi",
      "openEdition": "Open Edition",
      "printLabel": "Print / Save PDF",
      "printBanner": "Recruiter dossier · Rithvik Panchumarthi × {company}",
      "backDefault": "Default portfolio",
      "switchLabel": "Switch edition",
      "directoryLink": "All editions",
      "disclaimer": "Custom Recruiter Edition · Rithvik Panchumarthi × {company}",
      "unofficial": "Unofficial design homage. Not affiliated with, endorsed by, or employed by {company}.",
      "loading": "Loading recruiter edition",
      "unknown": "No edition matches that link. Pick one below.",
      "contactCta": "Get in touch",
      "empty": "No editions match those filters.",
      "verifiedLabel": "Verified from portfolio data",
      "previewCta": "Preview",
      "liveUrl": "https://rithvikpanchumarthi.github.io/data-portfolio/",
      "outreachNote": "Hi, I put together an unofficial custom showcase of my data engineering work for {company}: {url}\n\nI am {role} at {employer} in {location} ({certs}). The page restyles verified portfolio facts only. It is a design homage, not an affiliation or employment claim.\n\nHappy to walk through the Curi Databricks medallion work, Snowflake, or Martian Dynamics if useful.\nRithvik Panchumarthi"
    },
    "eliasHero": {
      "brand": { "name": "Rithvik Panchumarthi", "href": "#top" },
      "name": { "first": "Rithvik", "last": "Panchumarthi" },
      "nameScale": { "first": 0.68, "last": 0.5 },
      "navLinks": {
        "left": [
          { "label": "About", "href": "#about" },
          { "label": "Experience", "href": "#experience" },
          { "label": "Pipelines", "href": "#pipelines" }
        ],
        "right": [
          { "label": "Projects", "href": "#projects" },
          { "label": "Contact", "href": "#contact" }
        ]
      },
      "navCtaLabel": "Resume",
      "navStatus": { "label": "Now", "detail": "Senior Data Engineer, Curi" },
      "intro": {
        "roles": ["Senior Data Engineer", "Curi"],
        "headline": ["Databricks medallion platforms,", "silver insurance entities,", "gold after the checks."]
      },
      "books": [
        { "projectId": 9, "coverLines": ["Mar-", "tian", "Dy-", "namics"], "art": "path", "colors": { "cover": "#e2daf0", "type": "#171412", "spine": "#b4a6d8" } },
        { "projectId": 7, "coverLines": ["Snow-", "flake", "ware-", "house"], "art": "days", "colors": { "cover": "#d3e6f1", "type": "#171412", "spine": "#a3c8de" } },
        { "projectId": 4, "coverLines": ["Cam-", "paign", "ana-", "lytics"], "art": "sunrise", "colors": { "cover": "#f8dccb", "type": "#171412", "spine": "#ff9f80" } },
        { "projectId": 2, "coverLines": ["Advan-", "ced", "SQL"], "art": "lamp", "colors": { "cover": "#d3e3d2", "type": "#171412", "spine": "#8fb59a" } }
      ],
      "bookLabel": "Featured project",
      "bookChapter": "Built with",
      "bookCard": { "href": "#projects", "open": "Open", "close": "Close and show the next project", "folio": "1" },
      "portrait": null
    },
    "a11y": {
      "skipToContent": "Skip to content",
      "skipLabel": "Skip to content",
      "target": "#main-content"
    },
    "workbench": {
      "kicker": "Curi · Databricks / AWS",
      "title": "ENGINEERING WORKBENCH",
      "readOnly": "Read-only console",
      "pipelinesAlias": "Medallion pipelines",
      "tablistLabel": "Medallion pipeline layers",
      "dagLabel": "Medallion DAG",
      "schemaLabel": "Silver schema / SQL DDL",
      "qualityLabel": "Quality gates",
      "qualityHint": "Gates that apply at the {layer} layer",
      "entityTablistLabel": "Silver entities",
      "techLabel": "Technologies",
      "gateActive": "Applies",
      "gateIdle": "Other layer",
      "gateLive": "{count} gates apply at this layer",
      "gateNone": "No quality gates apply at this layer",
      "mobilePanesLabel": "Workbench panes",
      "mobilePanes": [
        { "key": "dag", "label": "DAG" },
        { "key": "schema", "label": "Schema" },
        { "key": "quality", "label": "Quality" }
      ]
    },
    "martian": {
      "kicker": "Flagship · 8-agent medallion",
      "privateNote": "The 653 orders are a 90-day demo window, not production traction. No public Martian Dynamics repository URL.",
      "tablistLabel": "Martian Dynamics pipeline stages",
      "stepLabel": "Stage",
      "controlsLabel": "Controls and outputs",
      "techLabel": "Technologies"
    },
    "github": {
      "label": "Public work",
      "title": "GitHub activity",
      "subtitle": "Synced from public repositories, most recently pushed first.",
      "expandLabel": "Show repositories",
      "collapseLabel": "Hide repositories",
      "filterLabel": "Filter repositories by language",
      "filterAria": "Filter repositories by language",
      "allLabel": "All",
      "allLanguages": "All",
      "noLanguage": "No primary language",
      "pushedLabel": "last pushed",
      "emptyReadme": "No README yet.",
      "viewGithub": "View on GitHub",
      "liveSite": "Live site",
      "detailsLabel": "Details",
      "repoLabel": "Repo ↗",
      "showAll": "Show all {count} repositories",
      "showFewer": "Show fewer",
      "syncedLabel": "Synced",
      "syncedFrom": "from"
    },
    "chat": {
      "dialogLabel": "Ask about Rithvik",
      "title": "Ask about Rithvik",
      "subtitle": "Answers come from this site's content",
      "closeLabel": "Close chat",
      "close": "Close",
      "closeShort": "Close",
      "openLabel": "Ask about Rithvik",
      "open": "Ask about me",
      "openShort": "Ask about me",
      "thinking": "Thinking…",
      "inputLabel": "Your question",
      "questionLabel": "Your question",
      "placeholder": "Ask anything about Rithvik...",
      "sendLabel": "Send",
      "edition": {
        "openLabel": "Ask about Rithvik × {company}",
        "openShort": "Ask × {short}",
        "title": "Ask about Rithvik × {company}",
        "subtitle": "Verified facts only. Independent recruiter showcase for {company} ({industry}).",
        "placeholder": "Ask how verified work maps to {company}...",
        "greeting": "Hi. This is the unofficial {company} recruiter edition ({industry}, {hq}). I can map Rithvik's verified Databricks, medallion, ETL, certification, and Martian Dynamics work to this page. He is not an employee or contractor of {company}.",
        "chipFit": "Why is Rithvik a fit for {company}?",
        "chipIndustry": "How does his Databricks medallion work relate to {industry}?",
        "chipHealth": "How do Curi Databricks medallion pipelines map to {company}?",
        "chipRetail": "Which Snowflake and analytics projects map to {company}?",
        "chipAuto": "How do quality gates and telemetry pipelines apply at {company}?",
        "chipLakehouse": "What Databricks and lakehouse work is verified for {company}?",
        "chipAgents": "How does the Martian Dynamics 8-agent team relate to {company}?",
        "chipFinance": "Which SQL, Snowflake, and cert facts map to {company}?",
        "chipIndustrial": "How do ETL and medallion quality gates apply at {company}?",
        "chipHighlight": "What verified work backs this {company} highlight: {highlight}?",
        "chipCerts": "Which DP-203, DP-600, and DP-900 facts map to {company}?",
        "fitLead": "This unofficial {company} page frames verified portfolio work for {industry} teams ({hq}). It is a design homage, not a claim that Rithvik works at {company}.",
        "fitTagline": "Edition tagline: {tagline}",
        "highlightsLabel": "Edition highlights (framing verified work, not employment at the company):",
        "evidenceLabel": "Matching verified entries from this site:",
        "curiLine": "Verified current role: {role} at {employer} (since {start}). {highlight}",
        "certsLine": "Featured certifications: {certs}.",
        "footerHighlights": "This {company} edition highlights: {highlights}.",
        "noEmployment": "No invented metrics, and no employment, contract, or affiliation with {company}."
      }
    },
    "modal": {
      "closeLabel": "Close details",
      "close": "Close",
      "architectureLabel": "Architecture"
    },
    "about": {
      "label": "About",
      "paragraphs": [
        "I'm a Senior Data Engineer with expertise in designing scalable data solutions and transforming complex datasets into actionable business insights.",
        "With hands-on experience across the full data lifecycle, I specialize in building robust ETL/ELT pipelines, optimizing cloud architectures, and creating analytics-ready datasets that drive strategic decision-making. My technical foundation spans cloud platforms including Azure, Snowflake, and GCP, combined with strong analytical skills in SQL, Python, and visualization tools."
      ],
      "current": "Today I'm a Senior Data Engineer at Curi, building an analytical platform on Databricks and AWS with Apache Spark and Airflow: silver-layer Delta tables in a medallion architecture, guarded by uniqueness, orphan and row-count reconciliation checks before data reaches gold. Earlier roles spanned Azure pipelines, Snowflake and Redshift warehousing, and Power BI and Tableau reporting.",
      "focus": [
        {
          "title": "Data & Analytics Engineering",
          "text": "End-to-end data solutions from pipeline engineering to analytical insights."
        },
        {
          "title": "Cloud Architecture Expertise",
          "text": "Azure certified with hands-on experience in Snowflake, GCP, and multi-cloud solutions."
        }
      ],
      "location": "Minneapolis, MN, USA (Open to Relocation)",
      "skillsLabel": "Expertise",
      "skillsTitle": "SKILLS",
      "skills": [
        {
          "name": "Azure (Data Factory, Synapse, Databricks)",
          "logos": [
            "azure",
            "databricks"
          ]
        },
        {
          "name": "Snowflake",
          "logos": [
            "snowflake"
          ]
        },
        {
          "name": "GCP (BigQuery, Cloud Storage)",
          "logos": [
            "gcp"
          ]
        },
        {
          "name": "AWS S3",
          "logos": [
            "aws"
          ]
        },
        {
          "name": "ETL/ELT Pipelines",
          "icon": "Workflow"
        },
        {
          "name": "Apache Spark",
          "logos": [
            "spark"
          ]
        },
        {
          "name": "Data Modeling",
          "icon": "Boxes"
        },
        {
          "name": "Apache Airflow",
          "logos": [
            "airflow"
          ]
        },
        {
          "name": "dbt",
          "icon": "GitMerge",
          "color": "#FF694B"
        },
        {
          "name": "SQL (Advanced)",
          "icon": "Database"
        },
        {
          "name": "Python",
          "logos": [
            "python"
          ]
        },
        {
          "name": "Statistical Analysis",
          "icon": "Sigma"
        },
        {
          "name": "Data Validation",
          "icon": "ShieldCheck"
        },
        {
          "name": "Power BI",
          "logos": [
            "powerbi"
          ]
        },
        {
          "name": "Tableau",
          "logos": [
            "tableau"
          ]
        },
        {
          "name": "Excel (Advanced)",
          "logos": [
            "excel"
          ]
        },
        {
          "name": "Jupyter Notebooks",
          "logos": [
            "jupyter"
          ]
        }
      ]
    },
    "experience": {
      "label": "Career",
      "title": [
        "WORK",
        "EXPERIENCE"
      ],
      "subtitle": "Roles, education and certifications, from my LinkedIn profile.",
      "presentLabel": "Present",
      "rangeSeparator": " – ",
      "certifiedJoiner": ",",
      "educationLabel": "Background",
      "educationTitle": "EDUCATION",
      "certificationsLabel": "Credentials",
      "certificationsTitle": "CERTIFICATIONS",
      "certifiedPrefix": "Certified",
      "featuredCertLabel": "Microsoft exam",
      "linkedinCta": "Full profile on LinkedIn"
    },
    "pipelines": {
      "label": "How I build",
      "title": [
        "MEDALLION",
        "PIPELINES"
      ],
      "selectHint": "select a layer",
      "tablistLabel": "Medallion pipeline layers",
      "layerLabel": "Layer",
      "techAria": "Technologies",
      "caseLabel": "Curi case",
      "entitiesLabel": "Silver-layer entities",
      "entitiesHint": "Seven verified Delta tables from the Curi medallion platform."
    },
    "projects": {
      "label": "Selected work",
      "title": "PROJECTS",
      "subtitle": "Platform and warehousing work first; analysis and scraping projects stay in the full list.",
      "featuredLabel": "Featured",
      "detailsLabel": "Details",
      "viewCodeLabel": "View Code",
      "liveDemoLabel": "Live Demo",
      "morePrompt": "Interested in seeing more of my work or discussing a collaboration?",
      "githubCta": "View All on GitHub",
      "resultsLabel": "Showing {count} of {total} projects",
      "emptyLabel": "No projects match this filter yet.",
      "newTabLabel": "(opens in a new tab)",
      "filterAria": "Filter projects",
      "techAria": "Technologies",
      "highlightsAria": "Verified highlights",
      "filters": [
        {
          "key": "all",
          "label": "All Projects"
        },
        {
          "key": "featured",
          "label": "Featured"
        },
        {
          "key": "pipelines",
          "label": "Pipelines & Warehousing",
          "pattern": "etl|warehous|snowflake|pipeline|data validation"
        },
        {
          "key": "sql",
          "label": "SQL",
          "pattern": "sql"
        },
        {
          "key": "python",
          "label": "Python",
          "pattern": "python"
        },
        {
          "key": "visualization",
          "label": "Visualization",
          "pattern": "visualization"
        }
      ]
    },
    "learning": {
      "label": "Timeline",
      "title": "LEARNING",
      "subtitle": "What I have studied and built along the way, newest first.",
      "kinds": {
        "repo": "Built",
        "course": "Studied",
        "cert": "Certified"
      }
    },
    "builder": {
      "label": "Building with AI",
      "intro": "How I pair AI agents with data engineering fundamentals to ship faster.",
      "tiles": [
        {
          "key": "tokens",
          "label": "Cursor tokens"
        },
        {
          "key": "agents",
          "label": "Cursor agents run"
        },
        {
          "key": "longestRunningAgent",
          "label": "Longest-running agent"
        },
        {
          "key": "publicRepos",
          "label": "Public GitHub repos"
        }
      ],
      "modelsLabel": "Models I build with",
      "asOfLabel": "Cursor stats as of",
      "profileLinkLabel": "Cursor profile"
    },
    "contact": {
      "formspreeUrl": "https://formspree.io/f/xgvlranb",
      "label": "Contact",
      "heading": "Get in touch",
      "promptLines": [
        "INTERESTED IN COLLABORATING",
        "OR DISCUSSING DATA",
        "ENGINEERING OPPORTUNITIES?"
      ],
      "promptNote": "Fill out the form and I'll get back to you as soon as possible.",
      "fields": {
        "name": {
          "label": "Name *",
          "placeholder": "Your full name",
          "error": "Enter your name."
        },
        "email": {
          "label": "Email *",
          "placeholder": "your.email@example.com",
          "error": "Enter an email address in the format you@example.com."
        },
        "subject": {
          "label": "Subject *",
          "placeholder": "What's this about?",
          "error": "Enter a subject."
        },
        "message": {
          "label": "Message *",
          "placeholder": "Tell me about your project or opportunity...",
          "error": "Enter a message."
        }
      },
      "requiredNote": "Fields marked * are required.",
      "newTabLabel": "(opens in a new tab)",
      "submitLabel": "Send Message",
      "sendingLabel": "Sending…",
      "successMessage": "Thank you! Your message has been sent successfully. I'll get back to you soon!",
      "errorMessage": "Sorry, there was an error sending your message. Please try again or contact me directly.",
      "analytics": {
        "event": "form_submit",
        "category": "Contact",
        "label": "Portfolio Contact Form"
      },
      "rows": [
        {
          "label": "Email",
          "value": "rithvikpanchumarthi@gmail.com",
          "href": "mailto:rithvikpanchumarthi@gmail.com"
        },
        {
          "label": "Location",
          "value": "Minneapolis, MN, USA",
          "href": null
        },
        {
          "label": "LinkedIn",
          "value": "Connect with me",
          "href": "https://www.linkedin.com/in/rithvikpanchumarthi/"
        },
        {
          "label": "GitHub",
          "value": "View my repositories",
          "href": "https://github.com/RithvikPanchumarthi"
        },
        {
          "label": "Training & Certifications",
          "value": "Linktree",
          "href": "https://linktr.ee/rithvikpanchumarthi"
        },
        {
          "label": "Tableau Public",
          "value": "Profile",
          "href": "https://public.tableau.com/app/profile/rithvik.sai.panchumarthi"
        }
      ],
      "directLabel": "Or reach me directly",
      "directLinks": [
        {
          "href": "mailto:rithvikpanchumarthi@gmail.com",
          "label": "rithvikpanchumarthi@gmail.com",
          "external": false
        },
        {
          "href": "https://www.linkedin.com/in/rithvikpanchumarthi/",
          "label": "LinkedIn",
          "external": true
        },
        {
          "href": "https://github.com/RithvikPanchumarthi",
          "label": "GitHub",
          "external": true
        }
      ],
      "footerName": "Rithvik Panchumarthi",
      "footerCredit": "Built with React & Tailwind CSS.",
      "linkedinCta": "Follow me on LinkedIn for data engineering updates"
    }
  }
};

export const hasExperience =
  portfolioData.profile.experience.length > 0 ||
  portfolioData.profile.education.length > 0;
