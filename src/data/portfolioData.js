export const portfolioData = {
  personalInfo: {
    name: "Mukund Vyas",
    title: "Data Analyst",
    subtitle: "Power BI • SQL • Advanced Excel • Data Visualization",
    location: "Bikaner, Rajasthan",
    phone: "+91-9549224445",
    email: "mukundkumarvyas@gmail.com",
    linkedin: "https://www.linkedin.com/in/bgpmukund/",
    github: "https://github.com/Mukundkvyas?tab=repositories",
    leetcode: "https://leetcode.com/u/mukundkvyas2617/",
    profilePhoto: "/profilePhotoMuk.jpeg",
    resumeUrl: "/Mukund_Vyas_Resume.pdf",
  },
  about: `Data Analyst with hands-on experience in SQL (PostgreSQL, MySQL), Power BI, Tableau, DAX, Power Query, and Advanced Excel, building dashboards, KPI reports, and data-driven insights across HR, healthcare, and sales datasets. Backed by 5 years as an educator analyzing performance data for 1,000+ students, applying structured, data-driven assessment to identify trends and learning gaps — a foundation in analytical thinking, accuracy, and clear stakeholder communication directly transferable to data analysis and reporting.`,
  skills: [
    {
      category: "Languages & Querying",
      items: ["SQL (PostgreSQL, MySQL)", "DAX", "Python (basics)"],
    },
    {
      category: "BI & Visualization",
      items: [
        "Power BI",
        "Tableau",
        "Excel Pivot Tables & Charts",
        "Power Query",
      ],
    },
    {
      category: "Database Concepts",
      items: [
        "Joins",
        "CTEs",
        "Window Functions",
        "Aggregate Functions",
        "Subqueries",
      ],
    },
    {
      category: "Data Analysis",
      items: [
        "Data Cleaning",
        "Data Validation",
        "Data Modelling",
        "ETL",
        "Statistics",
        "Variance Analysis",
      ],
    },
    {
      category: "Core Competencies",
      items: [
        "Dashboard Development",
        "KPI Reporting",
        "Business Intelligence",
        "Trend Analysis",
        "Stakeholder Communication",
      ],
    },
  ],
  leetcodeProgress: {
    title: "SQL & Problem Solving Proficiency",
    platform: "LeetCode",
    username: "mukundkvyas2617",
    url: "https://leetcode.com/u/mukundkvyas2617/",
    image: "/Leetcodeprogress_HD.png",
    description:
      "Consistent practice solving complex SQL queries, database schema manipulations, window functions, and algorithmic data challenges.",
    highlights: [
      "Advanced SQL queries (Window Functions, CTEs, Joins)",
      "Data structure & algorithmic thinking",
      "Continuous problem-solving streak",
    ],
  },
  experience: [
    {
      id: 1,
      title: "Data Analyst Intern",
      company: "Psylic Healthcare & Employee Analytics",
      period: "Oct 2025 – Nov 2025",
      responsibilities: [
        "Analyzed HR dataset using Advanced Excel to identify workforce trends, attrition patterns, and headcount insights, producing reports across 3 key HR domains to support management decision-making.",
        "Built an interactive Power BI dashboard on a diabetes healthcare dataset, surfacing 5+ key health indicators and enabling visual trend analysis across patient demographics for faster clinical insight.",
        "Wrote and executed SQL queries in PostgreSQL using Joins, Window Functions, and Aggregations on an employee dataset, extracting actionable HR insights with 100% query accuracy.",
      ],
    },
    {
      id: 2,
      title: "Mathematics & Accountancy Teacher",
      company: "Class X Mathematics | Class XII Accountancy",
      period: "2020 – 2026",
      responsibilities: [
        "Analyzed performance data for 1,000+ students across 6 years, applying structured, data-driven assessment to identify learning gaps and trends — an analytical approach directly transferable to data analysis and reporting.",
        "Communicated complex numerical and financial concepts clearly to diverse stakeholders, building strong presentation and stakeholder-communication skills applied to business reporting.",
      ],
    },
  ],
  projects: [
    {
      id: "churn-analysis",
      title: "Customer Churn Analysis",
      tools: ["SQL Server", "Power BI"],
      image: "/churnAnalysis.jpeg",
      downloadUrl: "/Churn Analysis.pbix",
      problem:
        "Subscription-based businesses lose revenue when at-risk customers churn without warning. The business needed a way to consolidate scattered customer, transaction, and subscription data into a single source of truth, and to surface which customers were likely to churn — before they left — so retention teams could act proactively instead of reacting after the fact.",
      analysis:
        "Built an end-to-end ETL pipeline in SQL Server to import, clean, and integrate 7,000+ customer, transaction, and subscription records into an analysis-ready structure. Used CTEs, window functions, CASE statements, and joins to calculate key metrics including churn rate, customer lifetime value (CLV), and retention KPIs across customer segments. The cleaned, metric-rich dataset was then connected to Power BI for visualization and exploration.",
      toolsUsed: [
        "SQL Server — data cleaning, integration, and KPI calculation",
        "Advanced SQL — CTEs, window functions, CASE logic, multi-table joins",
        "Power BI — dashboard design, drill-through, slicers, segmentation",
      ],
      impact:
        "Delivered an interactive Power BI dashboard with churn-risk segmentation, drill-through, and slicers, giving stakeholders a self-service view into which customer segments were most likely to churn and why. This shifted retention efforts from reactive to proactive, enabling targeted retention campaigns based on churn-risk tier and CLV rather than one-size-fits-all outreach.",
    },
    {
      id: "hr-analytics",
      title: "HR Analytics Dashboard",
      tools: ["Power BI", "SQL", "DAX", "Power Query"],
      image: "/HrDashboard.jpeg",
      downloadUrl: "/Power BI HR Dashboard.pbix",
      problem:
        "HR teams relied on static, manually updated reports to track workforce metrics like attrition, headcount, and diversity — making it hard to get timely, accurate insight into workforce trends or respond quickly to emerging attrition risks.",
      analysis:
        "Designed a scalable star-schema data model to support efficient, reusable reporting, and automated data preparation using Power Query. Built DAX measures to calculate core workforce KPIs — Attrition Rate, Headcount, Tenure, and Diversity — enabling consistent, accurate metrics across the organization.",
      toolsUsed: [
        "Power Query — automated data cleaning and transformation",
        "SQL — data modeling and preparation",
        "DAX — custom KPI measures (attrition, tenure, diversity, headcount)",
        "Power BI — dashboard design, drill-through, bookmarks, conditional formatting",
      ],
      impact:
        "Replaced static, backward-looking reports with a dynamic, self-service dashboard featuring drill-through, bookmarks, and conditional formatting. This gave HR managers real-time visibility into workforce trends — attrition hotspots, tenure distribution, and diversity metrics — supporting faster, more informed workforce planning decisions.",
    },
    {
      id: "airline-analysis",
      title: "Airline Database Analysis",
      description:
        "A comprehensive analysis of airline operations using PostgreSQL to identify inefficiencies in flight scheduling, ticket pricing, and passenger occupancy.",
      image: "/sqlProjectPhoto.jpeg",
      downloadUrl: "/Airline_Database_Analysis_Formatted.docx",
      downloadLabel: "Download SQL Report (.docx)",
      tags: ["PostgreSQL", "Data Cleaning", "Data Analysis"],
      problem:
        "Airline operations generate large volumes of disconnected data — bookings, ticketing, flights, aircraft, and airports — making it hard for management to answer core business questions around revenue, operational efficiency, and customer impact without manually cross-referencing multiple tables. The business needed a query-driven analysis to surface patterns in passenger spend, flight scheduling, cancellations, and airport/aircraft utilization.",
      analysis:
        "Wrote 30 SQL queries against a multi-table airline database to answer targeted business questions. Used CTEs, window functions (RANK, DENSE_RANK), CASE statements, and joins to combine passenger, flight, and airport data. Date/time functions formatted and filtered scheduling data, while aggregates and subqueries powered revenue, refund, and capacity calculations.",
      toolsUsed: [
        "SQL — CTEs, window functions, CASE logic, joins, subqueries",
        "Aggregate functions — COUNT, SUM, MAX",
        "Date/type functions — TO_CHAR, CAST, EXTRACT",
        "Filtering & set operations — BETWEEN, IN, LIKE, DISTINCT, GROUP BY, LIMIT",
      ],
      impact:
        "Surfaced actionable insights across four key areas: revenue (highest-paying passengers, total refunds), operational efficiency (longest flights, seat allocation), customer service (missing boarding passes), and network planning (busiest airports, cancellation hotspots). These findings give management a data-backed basis for pricing decisions, schedule optimization, and proactive customer handling.",
    },
    // {
    //   id: "kraken-koffee",
    //   title: "Kraken Koffee Sales Analytics",
    //   description:
    //     "A Power BI dashboard analyzing sales performance and profitability for a coffee chain, enabling data-driven inventory and marketing decisions.",
    //   image: "/krakenKoffee.png",
    //   downloadUrl: "/Kraken_Koffee_Sales_Analytics.pbix",
    //   tags: ["Power BI", "SQL", "DAX"],
    //   problem:
    //     "Needed a centralized executive dashboard to integrate sales, customer, and product data to drive pricing and inventory strategy.",
    //   analysis:
    //     "Performed ETL via Power Query to integrate data into a centralized star-schema model, then built DAX measures for Revenue, Profit Margin, AOV, and CLV.",
    //   toolsUsed: ["Power BI", "SQL", "DAX", "Power Query"],
    //   impact:
    //     "Delivered an executive dashboard with KPI cards, geographic sales maps, and trend analysis, surfacing top-performing products and underperforming regions to guide strategy.",
    // },
  ],
  education: [
    {
      degree: "Bachelor of Education (B.Ed)",
      institution: "Maharaja Ganga Singh University, Bikaner",
      period: "2021 – 2023",
    },
    {
      degree: "Bachelor of Commerce (B.Com)",
      institution: "Maharaja Ganga Singh University, Bikaner",
      period: "2017 – 2020",
    },
  ],
  certifications: [
    {
      id: "google-analytics",
      title: "Google Data Analytics Certificate",
      issuer: "Google / Coursera",
      pdfUrl: "/Google_Data_Analytics_Certificate.pdf",
      fileName: "Google_Data_Analytics_Certificate_Mukund_Vyas.pdf",
      skills: [
        "Data Cleaning",
        "R Programming",
        "SQL",
        "Tableau",
        "Case Studies",
      ],
    },
    {
      id: "skillovilla-analytics",
      title: "Data Analytics Certificate",
      issuer: "SkilloVilla",
      pdfUrl: "/Skillovilla_Data_Analyst_Certificate.pdf",
      fileName: "SkilloVilla_Data_Analyst_Certificate_Mukund_Vyas.pdf",
      skills: ["SQL", "Advanced Excel", "Power BI", "Data Modelling"],
    },
    {
      id: "maven-powerbi",
      title: "Microsoft Power BI Desktop for Business Intelligence",
      issuer: "Maven Analytics",
      pdfUrl: "/Maven_Power_BI_Certificate.pdf",
      fileName: "Maven_Analytics_Power_BI_Certificate_Mukund_Vyas.pdf",
      skills: ["Power BI", "DAX Formulas", "Data Modeling", "Dashboard Design"],
    },
    // {
    //   id: "mysql-bi",
    //   title: "MySQL for Data Analytics and BI",
    //   issuer: "365 Careers",
    //   pdfUrl: null,
    //   fileName: null,
    //   skills: ["SQL Joins", "Subqueries", "Database Design", "Aggregations"],
    // },
  ],
};
