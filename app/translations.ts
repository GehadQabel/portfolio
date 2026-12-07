export type Lang = 'en' | 'ar';

export interface RoleInfo {
  title: string;
  desc: string;
}

export interface ScreenshotCopy {
  title: string;
  category: string;
  src: string;
  desc: string;
}

export const translations = {
  en: {
    brand: {
      name: 'Gehad Qabel',
      badge: 'Analytics Engineer',
      subtitle: 'AI & BI Solutions • Python • SQL • Power BI • n8n',
    },
    nav: {
      about: 'About',
      automation: 'AI & n8n',
      bi: 'Power BI',
      projects: 'Systems',
      zaad: 'ZAAD POS',
      emdad: 'EMDAD ERP',
      experience: 'Experience',
      skills: 'Tech Stack',
      contact: 'Contact',
      openStatus: 'Open for Opportunities',
      cvButton: 'CV',
      toggleLang: 'عربي',
      toggleLangAria: 'Switch to Arabic',
      toggleThemeAria: 'Toggle Light and Dark Mode',
      contactAria: 'Contact Gehad',
    },
    hero: {
      topBadge: 'Automated Data Pipelines, BI & Enterprise Systems',
      greetingPrefix: "Hi, I'm",
      name: 'Gehad Qabel',
      roleSubtitle: 'Analytics Engineer | AI & BI Solutions • Python • SQL • Power BI • n8n Automation',
      bio: 'I design and build automated data pipelines, AI workflows (n8n, Gemini/LLMs), interactive BI dashboards, and reliable ERP/POS business systems that turn raw operational data into automated executive decisions.',
      ctaExplore: 'Explore Flagship Work',
      ctaCv: 'Download Full CV',
      metrics: [
        { title: 'n8n & AI Agents', subtitle: 'Automated Data Pipelines' },
        { title: 'BI & Analytics', subtitle: 'Power BI, SQL & Python' },
        { title: 'Commercial ERP', subtitle: 'Sold to Retail Client' },
      ],
      profileCard: {
        role: 'Analytics Engineer | AI & BI Solutions',
        bullets: [
          'n8n Workflows & AI Agent Automation',
          'Power BI, SQL & Python Analytics',
          'Windows Desktop & ERP Architecture',
        ],
        bottomPrompt: 'View AI Workflows, Power BI & Systems Below',
      },
    },
    automationSection: {
      badge: 'AI & Data Engineering Showcase',
      heading: 'AI Automation & Data Intelligence (n8n Workflows)',
      subheading:
        'End-to-end automated pipelines combining n8n orchestration, custom JavaScript processing, Gmail/Google Sheets APIs, and LLM Agents for autonomous business reporting and candidate screening.',
      watchDemo: 'Watch Demo Video',
      workflowLabel: 'Pipeline Flow',
      projects: [
        {
          id: 'sales-pipeline',
          badgePrimary: 'n8n Data Pipeline',
          badgeSecondary: 'Gemini AI Agent',
          title: 'Automated Sales & Profitability Intelligence Pipeline',
          subtitle: 'n8n + JavaScript + Gemini AI',
          description:
            'An end-to-end automated reporting workflow that ingests 1,000+ sales transactions from Google Sheets, computes exact revenue, net profit, profit margins, and detects loss-making orders via a custom JavaScript engine, then uses a Gemini AI Agent to generate executive insights and send a formatted HTML dashboard email automatically.',
          steps: [
            '1,000+ Rows from Google Sheets',
            'Custom JS Margin & Loss Engine',
            'Gemini AI + HTML Executive Email',
          ],
          tags: [
            'n8n',
            'JavaScript',
            'Gemini AI',
            'Google Sheets API',
            'HTML Reporting',
            'Cron Scheduling',
          ],
          videoSrc: '/videos/sales-profitability-n8n.mp4',
          videoWorkflowNote:
            'Workflow: Automated ingestion of 1,000+ transactions, JS profitability calculations, Gemini executive analysis, and HTML email dispatch',
        },
        {
          id: 'hr-agent',
          badgePrimary: 'HR AI Agent',
          badgeSecondary: 'Gmail Trigger',
          title: 'AI Recruitment & CV Screening Agent',
          subtitle: 'n8n + Gmail + OpenRouter/LLMs',
          description:
            'An intelligent HR automation pipeline triggered by incoming Gmail applications. It extracts text from PDF resumes, evaluates candidates against strict Job Description criteria using an AI Agent, calculates a structured match score, and logs candidate strengths, gaps, and ratings into Google Sheets.',
          steps: [
            'Incoming Gmail Trigger',
            'PDF Resume Extraction',
            'LLM Match Scoring → Google Sheets',
          ],
          tags: [
            'n8n',
            'AI Agents',
            'PDF Extraction',
            'Gmail API',
            'Prompt Engineering',
            'Google Sheets',
          ],
          videoSrc: '/videos/hr-recruitment-n8n.mp4',
          videoWorkflowNote:
            'Workflow: Real-time Gmail intake, automated PDF resume parsing, LLM candidate scoring, and structured Google Sheets logging',
        },
      ],
    },
    biSection: {
      badge: 'Interactive Analytics & Dashboards',
      heading: 'Business Intelligence & Data Analytics (Power BI & Web BI)',
      subheading:
        'Executive-ready Power BI reports and interactive Web BI platforms built on cleaned operational datasets with DAX measures, Row-Level Security (RLS), and KPI tracking.',
      viewPost: 'View LinkedIn Post',
      clickToZoom: 'Click dashboard to zoom',
      nexora: {
        badgePrimary: 'Interactive Web BI',
        badgeSecondary: 'Row-Level Security (RLS)',
        badgeDataset: '3,000-Record Excel Dataset',
        title: 'NEXORA — Enterprise Sales & RLS Analytics Platform',
        subtitle: 'Multi-Branch Sales Intelligence • HTML / Lovable Interactive BI Prototype',
        description:
          'Transformed a 3,000-record multi-branch Excel sales dataset (EGP 85.2M Net Sales, +EGP 16.2M Net Profit, 19.0% margin across Cairo, Alexandria, and Mansoura) into an interactive analytics workspace implementing Row-Level Security (RLS). Super Admin views all 3,000 records, while Branch Managers only access their scoped 1,000 branch orders—complete with return-rate intelligence alerts, permission matrix, audit logs, and CSV exports.',
        kpis: [
          { value: 'EGP 85.2M', label: 'Net Sales (19.0% Margin)' },
          { value: '3,000 Rows', label: '1,000 Orders / Branch RLS' },
          { value: '4 Demo Roles', label: 'Super Admin & Branch Mgrs' },
        ],
        demoTip:
          'Demo Tip: On the sign-in page, click any 1-click Demo Account (SUPER ADMIN, CAIRO MGR, ALEX MGR, or MANSOURA MGR) to test Row-Level Security live.',
        btnLaunch: 'Launch Live App',
        tags: [
          'Row-Level Security (RLS)',
          'Excel Dataset (3K Rows)',
          'Branch Margin Analytics',
          'HTML / Lovable Web UI',
          'RBAC Access Control',
          'CSV Reporting',
        ],
        screenshots: [
          {
            label: 'Executive Dashboard',
            src: '/images/nexora-executive.jpg',
            caption: 'Executive Dashboard Workspace — EGP 85.2M Net Sales, Sales Trend & Deterministic Insights',
          },
          {
            label: 'Branch Matrix',
            src: '/images/nexora-branches.jpg',
            caption: 'Branch Performance — Cairo (26.0% margin), Alexandria (18.1%), and Mansoura (11.5%)',
          },
          {
            label: 'RLS Users & Scope',
            src: '/images/nexora-rls-users.jpg',
            caption: 'User Accounts & Row-Level Security Scope Assignment (Super Admin vs Branch Managers)',
          },
          {
            label: 'Reports & Exports',
            src: '/images/nexora-reports.jpg',
            caption: 'Reports & Export Center — Scoped Executive Summary, Branch Matrix & Product Margin CSVs',
          },
          {
            label: 'Transactions Log',
            src: '/images/nexora-transactions.jpg',
            caption: 'Transactions Workspace — 3,000 Authorized Records dynamically filtered by RLS context',
          },
        ],
        liveUrl: 'https://enterprisesalesanalyticsdashboard-eight.vercel.app/',
      },
      projects: [
        {
          id: 'uber-powerbi',
          badgePrimary: 'Power BI Report',
          badgeSecondary: '6-Page Interactive Model',
          title: 'Uber Ride Operations & Revenue Analytics (Power BI)',
          description:
            'Cleaned and modeled 150,000+ raw trip records using Power Query and DAX to uncover peak demand hours, cancellation drivers, vehicle-type profitability, and regional revenue trends across a 6-page interactive report.',
          imageSrc: '/images/uber-dashboard.jpg',
          tags: [
            'Power BI',
            'Power Query',
            'DAX',
            'Data Modeling',
            '150K+ Rows',
          ],
          linkedinUrl:
            'https://www.linkedin.com/posts/gehad-qabel-aa287b266_dataanalytics-dashboarddesign-powerbi-activity-7365113794571710464-LVbu?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEFEx1oBpworSR_0T2eXArzT1SIRr5W2v-k',
        },
        {
          id: 'adidas-powerbi',
          badgePrimary: 'Power BI Dashboard',
          badgeSecondary: 'Retail Executive KPIs',
          title: 'Adidas Retail Sales & Margin Performance Dashboard (Power BI)',
          description:
            'Built an executive sales performance dashboard tracking $899.9M in revenue, $332.13M operating profit, regional retailer performance, and sales channel distribution (In-store, Online, Outlet).',
          imageSrc: '/images/adidas-dashboard.jpg',
          tags: [
            'Power BI',
            'KPI Tracking',
            'Data Visualization',
            'Retail Analytics',
          ],
          linkedinUrl: 'https://lnkd.in/p/enuAM3Ji',
        },
      ],
    },
    systemsSection: {
      badge: 'Verified Enterprise & Desktop Systems',
      heading: 'Business-Focused Software Solutions',
      subheading:
        'Real-world systems engineered for offline retail continuity, enterprise distribution workflows, and relational database integrity.',
    },
    zaad: {
      badgeDesktop: 'Windows Desktop Software',
      badgeMilestone: 'Commercial Milestone: Successfully sold to the first client',
      title: 'ZAAD POS — Windows Desktop Retail Management System',
      subtitle: 'Offline-First Point of Sale & Retail Operations Platform',
      description:
        'ZAAD POS is an offline-first Windows desktop retail management application designed to support supermarket and retail operations without requiring a continuous internet connection. The system integrates sales processing, inventory management, purchasing, customer and supplier accounts, returns, cashier shift management, and operational reporting into a unified desktop platform.',
      btnScreenshots: 'View Screenshots',
      btnVideo: 'Watch Demo Video',
      btnArchitecture: 'Technical Overview',
      subsystemsHeading: 'Comprehensive Retail & Supermarket Subsystems:',
      pillars: {
        pos: {
          title: 'Point of Sale',
          items: [
            'Barcode scanning & sales checkout workflows',
            'Multiple payment methods (Cash, Card, Wallet)',
            'Split payment handling on single ticket',
            'Full and partial sales return processing',
          ],
        },
        inventory: {
          title: 'Inventory Management',
          items: [
            'Product catalog and category taxonomy',
            'Real-time stock movement & transaction ledger',
            'Purchase batch tracking with landed costs',
            'Perishable item expiration-date tracking',
          ],
        },
        purchasing: {
          title: 'Purchasing & Suppliers',
          items: [
            'Supplier purchase invoice intake',
            'Supplier credit accounts and payment vouchers',
            'Supplier return vouchers with stock reduction',
            'Historical supply cost variation tracking',
          ],
        },
        customers: {
          title: 'Customers & Financial Operations',
          items: [
            'Customer accounts and credit/receivable tracking',
            'Debt collection receipts and customer history',
            'Operating expense logging by business category',
            'Customer purchasing trend visibility',
          ],
        },
        cashier: {
          title: 'Cashier Shifts & Administration',
          col1: [
            'Cashier shift opening balances and handoffs',
            'Blind cash reconciliation & drawer variance audit',
          ],
          col2: [
            'Role-based access permissions (Cashier vs Manager)',
            'Operational daily Z-reports & immutable audit records',
          ],
        },
      },
      archHeading: 'Desktop System Architecture & Data Flow',
      archBadge: 'Strictly Local Persistence',
      archLayers: [
        { label: 'Layer 1 • UI', title: 'React Frontend', sub: 'Vite + Tailwind' },
        { label: 'Layer 2 • Bridge', title: 'Electron IPC', sub: 'Context Isolation' },
        { label: 'Layer 3 • Node', title: 'Business Logic', sub: 'Transactions' },
        { label: 'Layer 4 • Storage', title: 'Local SQLite DB', sub: 'ACID SQLite Persistence' },
      ],
      archHighlights: [
        'Continuous offline operation without internet',
        'Atomic database transactions for every sale',
        'Secure local desktop application runtime',
      ],
      videoWorkflowNote:
        'Workflow: Real-time purchase batch registration with supplier ledger update',
      screenshots: [
        {
          title: 'POS Real-Time Checkout Screen',
          category: 'Point of Sale',
          src: '/assets/zaad/screenshots/pos-checkout.png',
          desc: 'High-speed cashier checkout interface with instant barcode resolution, quick-item grid, split cash/visa payments, and active customer balance verification.',
        },
        {
          title: 'Thermal Receipt Generator (80mm)',
          category: 'Point of Sale',
          src: '/assets/zaad/screenshots/receipt-modal.png',
          desc: 'Formatted ESC/POS thermal invoice layout with store branding, tax invoice metadata, cashier shift tracking, and itemized breakdown.',
        },
        {
          title: 'Cashier Shift Management & Reconciliation',
          category: 'Cashier & Administration',
          src: '/assets/zaad/screenshots/shift-management.png',
          desc: 'Opening balance registration, running cash/visa receipts, drawer discrepancy tracking, and end-of-shift reconciliation.',
        },
        {
          title: 'Shift Closing & Verification Audit',
          category: 'Cashier & Administration',
          src: '/assets/zaad/screenshots/shift-closing.png',
          desc: 'Blind count reconciliation comparing actual drawer cash against system expectations with mandatory discrepancy logging.',
        },
        {
          title: 'Customer Accounts & Credit Health',
          category: 'Customers & Financial Operations',
          src: '/assets/zaad/screenshots/customer-account.png',
          desc: 'Customer credit ledger, outstanding receivables balance, debt payment receipts, and purchase history tracking.',
        },
        {
          title: 'Supplier Accounts & Purchasing Ledger',
          category: 'Purchasing & Suppliers',
          src: '/assets/zaad/screenshots/supplier-account.png',
          desc: 'Supplier invoice intake, payment voucher recording, purchase returns, and supplier account balance reconciliation.',
        },
        {
          title: 'Sales Invoices & Returns Archive',
          category: 'Sales Operations',
          src: '/assets/zaad/screenshots/invoice-history.png',
          desc: 'Audited log of all historical sales receipts, line-item returns, customer refunds, and payment audit logs.',
        },
        {
          title: 'Daily Z-Report & Operational Auditing',
          category: 'Operational Reporting',
          src: '/assets/zaad/screenshots/dailyz-page1.png',
          desc: 'Comprehensive daily financial summary covering net sales, returns, gross margins, cash drawer variances, and category contributions.',
        },
        {
          title: 'Local Database Backup & Security Vault',
          category: 'Data Management',
          src: '/assets/zaad/screenshots/backup-modal.png',
          desc: 'One-click local SQLite database snapshot creation, backup verification, and automated archive export.',
        },
      ] as ScreenshotCopy[],
    },
    emdad: {
      badgePlatform: 'Cloud Enterprise Platform',
      badgeLive: 'Live Demo Available',
      title: 'EMDAD ERP — Enterprise Distribution Management Platform',
      subtitle: 'B2B Food & Wholesale Supply Chain Operating System',
      description:
        'A business management platform designed to support food distribution operations through integrated sales, purchasing, warehouse, finance, and administrative workflows. The platform enforces database-level Row-Level Security (RLS) policies, automated credit risk controls, and comprehensive compliance audit logging.',
      btnLive: 'Launch Live Demo',
      btnGithub: 'GitHub Repository',
      rbacHeading: 'Explore 5 Role-Based Workspaces (RBAC):',
      workspaceSuffix: 'Workspace',
      roles: {
        ADMIN: {
          title: 'Executive Admin Dashboard',
          desc: 'Strategic overview of daily/monthly sales volume, gross profit metrics, top accounts, average order values, and 1-click credit unblock overrides.',
        },
        FINANCE: {
          title: 'Finance & Receivables',
          desc: 'Aging receivable tracking, monthly late-fee surcharge calculations, customer debt ledgers, and formal collection receipt vouchers.',
        },
        WAREHOUSE: {
          title: 'Logistics & Dispatch Queue',
          desc: 'Price-blind item fulfillment and order packing queue, protecting commercial margin confidentiality for warehouse staff.',
        },
        PURCHASING: {
          title: 'Procurement & Reorder Engine',
          desc: 'Real-time safety stock threshold alerts, automated reorder suggestions, and open vs. late inbound supplier purchase order tracking.',
        },
        SALES: {
          title: 'Sales Operations',
          desc: 'Order intake pipeline with automated supermarket credit limit enforcement, grace-period checks, and customer status validation.',
        },
      } as Record<'ADMIN' | 'FINANCE' | 'WAREHOUSE' | 'PURCHASING' | 'SALES', RoleInfo>,
      pillars: [
        {
          title: '🛡️ Supabase RLS Security',
          desc: 'PostgreSQL Row-Level Security policies restricting data per user role.',
        },
        {
          title: '💳 Supermarket Credit Risk Controls',
          desc: 'Automated credit limit verification and overdue invoice order locking.',
        },
        {
          title: '📜 Immutable Compliance Audit Logging',
          desc: 'Automated trigger logging with side-by-side JSON Diff before/after states.',
        },
      ],
    },
    prototype: {
      badge: 'Reference Architecture',
      tag: 'Web POS Prototype',
      title: 'Supermarket Web POS Prototype',
      description:
        'An exploratory web-based cashier station built with Next.js 14 and @libsql/client SQLite driver, demonstrating barcode resolution and local receipt rendering in browser environments. (Kept distinct from the full-featured desktop ZAAD POS).',
      frameworkLabel: 'Framework:',
      driverLabel: 'Driver:',
      statusLabel: 'Status:',
      statusValue: 'Prototype Reference',
    },
    experienceSection: {
      badge: 'Verified Industry Experience',
      heading: 'Experience & Internships',
      subheading:
        'Hands-on data analytics, BI modeling, and cross-functional engineering collaboration across active internships and independent client engagements.',
      items: [
        {
          id: 'datapath',
          isCurrent: true,
          statusBadge: 'Present',
          role: 'Data Analytics Intern',
          company: 'DataPath • Internship',
          period: 'Nov 2026 – Present',
          location: 'Cairo, Egypt • Hybrid',
          summary:
            'Collaborating within a cross-functional data team (Data Engineers, Data Scientists, and Analysts) to build an end-to-end Egyptian market analytics solution:',
          bullets: [
            {
              lead: 'Data Cleaning & QA:',
              text: 'Executed data preprocessing, transformation, and quality auditing using Power Query on large-scale scraped market datasets (3,000–5,000+ records).',
            },
            {
              lead: 'BI & KPI Modeling:',
              text: 'Engineered dynamic DAX measures and business KPIs to power interactive Power BI dashboards and detect pricing anomalies.',
            },
            {
              lead: 'Modern Data Stack Integration:',
              text: 'Worked alongside engineering workflows utilizing Supabase for cloud database management, Docker for containerized environments, and Vercel for web application deployment.',
            },
          ],
          tags: ['Power BI', 'Power Query', 'DAX', 'Supabase', 'Docker', 'Vercel'],
        },
        {
          id: 'codealpha',
          isCurrent: false,
          statusBadge: 'Completed',
          role: 'Data Analytics Intern (Project-Based)',
          company: 'CodeAlpha • Internship',
          period: 'Sep 2026 – Oct 2026',
          location: 'Remote',
          summary:
            'Delivered an end-to-end web scraping, exploratory analysis, and interactive visualization project published on GitHub:',
          bullets: [
            {
              lead: 'Web Scraping & Structuring:',
              text: 'Collected and structured data for 1,000 books using Python, Requests, and BeautifulSoup.',
            },
            {
              lead: 'Exploratory Data Analysis:',
              text: 'Performed statistical analysis and EDA using Pandas to uncover pricing and rating patterns.',
            },
            {
              lead: 'Interactive Dashboard:',
              text: 'Built and deployed an interactive analytics app with Streamlit and Plotly featuring dynamic filters and KPI cards.',
            },
          ],
          tags: ['Python', 'Pandas', 'BeautifulSoup', 'Streamlit', 'Plotly', 'GitHub'],
        },
        {
          id: 'freelance',
          isCurrent: true,
          statusBadge: 'Ongoing',
          role: 'Data Analyst (Project-Based & Competitions)',
          company: 'Freelancer / Competitions',
          period: 'Jan 2025 – Present',
          location: 'Cairo, Egypt',
          summary:
            'Delivered actionable financial analytics for real businesses and excelled in competitive data challenges:',
          bullets: [
            {
              lead: 'Financial Cost-Saving Analytics:',
              text: 'Analyzed 6 months of financial records for a furniture company to uncover spending trends and cost-saving opportunities.',
            },
            {
              lead: 'Executive Dashboards:',
              text: 'Built interactive Power BI and Excel dashboards tracking expenses, categories, and operational performance trends.',
            },
            {
              lead: 'Competitive Recognition:',
              text: 'Ranked 1st out of 15 participants in a LinkedIn Data Analytics competition.',
            },
          ],
          tags: ['Power BI', 'Excel (Power Query)', 'Financial Analytics', 'KPI Storytelling'],
        },
      ],
    },
    skills: {
      heading: 'Technical Skills & Software Engineering Expertise',
      subheading:
        'Organized competencies spanning AI workflow automation, business intelligence analytics, and enterprise systems engineering.',
      dataAiCard: {
        badge: 'Core Focus',
        title: 'Data Analytics & AI Automation',
        items: [
          'n8n Workflow Automation',
          'AI Agents & Prompt Engineering',
          'Power BI & Power Query',
          'Advanced Excel',
          'SQL & Python (Pandas)',
          'RAG & MCP Concepts',
        ],
      },
      categories: [
        {
          key: 'frontend',
          title: 'Desktop & Frontend Development',
          items: [
            'Electron.js',
            'React.js',
            'JavaScript',
            'TypeScript',
            'Next.js',
            'Tailwind CSS',
          ],
        },
        {
          key: 'databases',
          title: 'Databases & Data Management',
          items: [
            'SQLite (better-sqlite3)',
            'PostgreSQL',
            'Supabase',
            'SQL Schema & Migration',
            'Relational Database Design',
            'ACID Data Integrity',
          ],
        },
        {
          key: 'enterprise',
          title: 'Enterprise Application Development',
          items: [
            'ERP Systems',
            'Point of Sale Systems',
            'Inventory Management',
            'Business Logic Architecture',
            'Role-Based Access Control',
            'Transaction Management',
          ],
        },
        {
          key: 'tools',
          title: 'Development Tools & Practices',
          items: [
            'Git & GitHub',
            'Debugging & Logging',
            'Automated Testing (Vitest)',
            'Software Architecture',
            'API Integration',
            'Electron Application Packaging',
          ],
        },
      ],
      credentialsHeading: 'Credentials, Leadership & Recognition',
      credentials: [
        {
          badge: '1st Place (1/15)',
          title: 'LinkedIn Data Analytics Competition',
          desc: 'Ranked 1st out of 15 participants for end-to-end business analysis and executive KPI storytelling.',
        },
        {
          badge: 'Leadership',
          title: 'Talent Ambassador @ ATC',
          desc: 'Representing tech talent, fostering community engagement, and bridging analytics & engineering initiatives.',
        },
        {
          badge: 'GPA 3.7 / 4.0',
          title: 'B.Sc. Computer Science (Honors)',
          desc: 'Faculty of Computer Science & IT, EELU (2022–2026) — Graduated Excellent with Honors.',
        },
        {
          badge: 'Commercial Product',
          title: 'Sold ZAAD POS to First Client',
          desc: 'Turned an offline-first Windows desktop retail system into a commercial product delivered to its first paying retail client.',
        },
      ],
      secondaryLabel: 'Additional Verified Data & BI Stack:',
      secondaryItems: [
        'Streamlit & Plotly',
        'Google BigQuery',
        'Google Apps Script & Automation',
      ],
    },
    modals: {
      cvTitle: 'Gehad Qabel — Official Curriculum Vitae',
      cvSubtitle: 'Analytics Engineer | AI & BI Solutions • 2 Pages Official Resume',
      openNewTab: 'Open in New Tab',
      downloadPdf: 'Download PDF',
      downloadShort: 'Download (.pdf)',
      cvFooterNote: 'Verified official CV • Computer Science (EELU) • Cairo, Egypt',
      close: 'Close',
      screenshotsTitle: 'ZAAD POS Screenshots',
      screenshotsSubtitle: 'Verified Windows desktop interface captures',
      videoDemoTitleSuffix: 'Demo Video',
      closeVideo: 'Close Video',
      archModalTitle: 'ZAAD POS Technical & Architectural Overview',
      archModalSubtitle: 'Engineering breakdown of offline desktop execution',
      archModalBlocks: [
        {
          title: '1. Offline-First Continuity & Zero Network Dependence',
          body: 'The cashier station must remain 100% operational regardless of internet downtime or local LAN disruptions. The system executes against a local embedded SQLite database via better-sqlite3, ensuring zero latency barcode queries and guaranteed invoice generation during outages.',
        },
        {
          title: '2. Context-Isolated IPC Architecture',
          body: "The React UI runs in a sandboxed renderer without direct Node.js access. All file system, SQLite, and printing operations are routed through Electron's inter-process communication (IPC) preload bridge using strict channel whitelisting, preventing remote code execution vectors.",
        },
        {
          title: '3. Transactional Integrity & Ledger Calculations',
          body: 'Sales checkouts, shift openings, supplier payments, and customer credit collections run inside explicit SQLite transactions. If printer paper jams or an unhandled hardware error occurs, rollback mechanisms ensure balances and inventory counters remain mathematically consistent.',
        },
      ],
      closeArch: 'Close Technical Overview',
    },
    footer: {
      badge: 'Get In Touch',
      heading: "Let's Build Intelligent Data & Business Systems",
      description:
        'Open to opportunities in Data Analytics, AI Workflow Automation (n8n & Agents), Business Intelligence Dashboards, and Enterprise ERP/Desktop Systems.',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      downloadCv: 'Download CV (PDF)',
      copyright: 'Gehad Qabel • Faculty of Computer Science (EELU) • Cairo, Egypt',
    },
  },
  ar: {
    brand: {
      name: 'جهاد قابل',
      badge: 'مهندس تحليلات البيانات',
      subtitle: 'حلول الذكاء الاصطناعي و BI • Python • SQL • n8n',
    },
    nav: {
      about: 'نبذة عني',
      automation: 'أتمتة AI و n8n',
      bi: 'تحليلات Power BI',
      projects: 'الأنظمة',
      zaad: 'نظام زاد',
      emdad: 'إمداد ERP',
      experience: 'الخبرات',
      skills: 'المهارات',
      contact: 'تواصل معي',
      openStatus: 'متاح للعمل والمشاريع',
      cvButton: 'السيرة الذاتية',
      toggleLang: 'EN',
      toggleLangAria: 'التبديل إلى اللغة الإنجليزية',
      toggleThemeAria: 'تبديل الوضع الفاتح والداكن',
      contactAria: 'التواصل مع جهاد',
    },
    hero: {
      topBadge: 'أتمتة تدفقات البيانات، ذكاء الأعمال، وأنظمة المؤسسات',
      greetingPrefix: 'أهلاً، أنا',
      name: 'جهاد قابل',
      roleSubtitle: 'مهندس تحليلات البيانات | حلول AI وذكاء الأعمال • Python • SQL • Power BI • أتمتة n8n',
      bio: 'أقوم بتصميم وبناء خطوط بيانات مؤتمتة، ومسارات عمل بالذكاء الاصطناعي (n8n و Gemini/LLMs)، ولوحات تحكم تفاعلية لذكاء الأعمال، بالإضافة إلى أنظمة إدارة موارد المؤسسات ونقاط البيع الموثوقة (ERP/POS) التي تحول البيانات التشغيلية الخام إلى قرارات تنفيذية مؤتمتة.',
      ctaExplore: 'استعرض أبرز الأعمال',
      ctaCv: 'تحميل السيرة الذاتية (PDF)',
      metrics: [
        { title: 'n8n ووكلاء الذكاء', subtitle: 'خطوط بيانات مؤتمتة' },
        { title: 'ذكاء الأعمال والتحليل', subtitle: 'Power BI و SQL و Python' },
        { title: 'أنظمة ERP تجارية', subtitle: 'مُباع لأول عميل فعلي' },
      ],
      profileCard: {
        role: 'مهندس تحليلات البيانات | حلول AI و BI',
        bullets: [
          'أتمتة مسارات n8n ووكلاء الذكاء الاصطناعي',
          'تحليل البيانات بلوحات Power BI و SQL و Python',
          'هندسة تطبيقات سطح المكتب وأنظمة ERP',
        ],
        bottomPrompt: 'تصفح مشاريع الأتمتة و Power BI والأنظمة بالأسفل',
      },
    },
    automationSection: {
      badge: 'معرض أتمتة الذكاء الاصطناعي والبيانات',
      heading: 'أتمتة الذكاء الاصطناعي وذكاء البيانات (مسارات n8n)',
      subheading:
        'مسارات عمل متكاملة ومؤتمتة بالكامل تربط بين Google Sheets و Gmail ومحركات معالجة JavaScript ووكلاء الذكاء الاصطناعي (LLMs) لإصدار التقارير التنفيذية وفرز السير الذاتية تلقائياً.',
      watchDemo: 'مشاهدة فيديو العرض',
      workflowLabel: 'مسار التدفق',
      projects: [
        {
          id: 'sales-pipeline',
          badgePrimary: 'خط بيانات n8n',
          badgeSecondary: 'وكيل Gemini AI',
          title: 'منظومة ذكاء المبيعات والربحية المؤتمتة',
          subtitle: 'n8n + JavaScript + Gemini AI',
          description:
            'مسار تقارير مؤتمت من البداية للنهاية يسحب أكثر من 1,000 معاملة مبيعات من Google Sheets، ويحسب بدقة صافي الإيرادات والأرباح وهوامش الربح ويكتشف الطلبات الخاسرة عبر محرك JavaScript مخصص، ثم يوظف وكيل Gemini AI لصياغة توصيات تنفيذية وإرسال لوحة تقارير HTML احترافية بالبريد الإلكتروني تلقائياً.',
          steps: [
            'سحب +1,000 معاملة من Sheets',
            'محرك JS لحساب الهوامش والخسائر',
            'تحليل Gemini AI وإرسال تقرير HTML',
          ],
          tags: [
            'n8n',
            'JavaScript',
            'Gemini AI',
            'Google Sheets API',
            'تقارير HTML',
            'جدولة Cron',
          ],
          videoSrc: '/videos/sales-profitability-n8n.mp4',
          videoWorkflowNote:
            'المسار: استيراد +1,000 معاملة، حساب الربحية والخسائر بـ JavaScript، تحليل Gemini التنفيذي، وإرسال التقرير بالبريد تلقائياً',
        },
        {
          id: 'hr-agent',
          badgePrimary: 'وكيل توظيف AI',
          badgeSecondary: 'مشغّل Gmail',
          title: 'وكيل الذكاء الاصطناعي للتوظيف وفرز السير الذاتية',
          subtitle: 'n8n + Gmail + OpenRouter/LLMs',
          description:
            'مسار أتمتة ذكي للموارد البشرية ينطلق فور وصول طلبات التوظيف عبر Gmail؛ حيث يستخرج النصوص من ملفات السيرة الذاتية PDF، ويقيّم المرشحين وفق معايير الوصف الوظيفي الصارمة باستخدام وكيل ذكاء اصطناعي، ويحسب درجة التطابق، ثم يوثق نقاط القوة والفجوات والتقييمات في Google Sheets.',
          steps: [
            'استقبال الطلبات عبر Gmail',
            'استخراج نصوص PDF للسيرة الذاتية',
            'تقييم ومطابقة LLM ← التوثيق في Sheets',
          ],
          tags: [
            'n8n',
            'وكلاء AI',
            'استخراج PDF',
            'Gmail API',
            'هندسة الأوامر',
            'Google Sheets',
          ],
          videoSrc: '/videos/hr-recruitment-n8n.mp4',
          videoWorkflowNote:
            'المسار: استقبال فوري عبر Gmail، قراءة وتحليل PDF تلقائياً، تقييم المرشحين بالذكاء الاصطناعي، وحفظ النتائج في Google Sheets',
        },
      ],
    },
    biSection: {
      badge: 'لوحات ذكاء الأعمال والتحليلات التفاعلية',
      heading: 'ذكاء الأعمال وتحليل البيانات (Power BI & Web BI)',
      subheading:
        'تقارير Power BI تنفيذية ومنصات ذكاء أعمال تفاعلية مبنية على بيانات تشغيلية منظمة مع مقاييس DAX وأمن البيانات على مستوى الصفوف (RLS) ومؤشرات الأداء.',
      viewPost: 'عرض المنشور على LinkedIn',
      clickToZoom: 'اضغط للتكبير',
      nexora: {
        badgePrimary: 'منصة Web BI تفاعلية',
        badgeSecondary: 'أمن الصفوف (RLS)',
        badgeDataset: 'بيانات إكسيل (3,000 سجل)',
        title: 'NEXORA — منصة تحليلات المبيعات وأمن البيانات (RLS)',
        subtitle: 'ذكاء مبيعات متعدد الفروع • نموذج تفاعلي مبني بـ HTML / Lovable UI',
        description:
          'تحويل ملف بيانات مبيعات إكسيل مكون من 3,000 سجل عبر 3 فروع (صافي مبيعات 85.2 مليون جنيه، صافي ربح +16.2 مليون جنيه بهامش 19.0% في القاهرة والإسكندرية والمنصورة) إلى منصة تحليلات تفاعلية تطبق مبدأ Row-Level Security (RLS). يرى الـ Super Admin كافة الـ 3,000 سجل، بينما يقتصر وصول مدير كل فرع على 1,000 طلب الخاصة بفرعه فقط — مع تنبيهات المرتجعات (16.4%) ومصفوفة الصلاحيات وتصدير تقارير CSV.',
        kpis: [
          { value: '85.2M ج.م', label: 'صافي المبيعات (هامش 19.0%)' },
          { value: '3,000 سجل', label: '1,000 طلب لكل فرع (RLS)' },
          { value: '4 صلاحيات', label: 'Super Admin و 3 مديري فروع' },
        ],
        demoTip:
          'ملاحظة للتجربة: في صفحة تسجيل الدخول، اضغط على أي حساب تجريبي جاهز (SUPER ADMIN أو CAIRO MGR أو ALEX MGR أو MANSOURA MGR) لتجربة مبدأ الـ RLS مباشرة.',
        btnLaunch: 'تشغيل المنصة الحية',
        tags: [
          'أمن الصفوف (RLS)',
          'بيانات Excel (3K سجل)',
          'تحليل هوامش الفروع',
          'واجهة HTML / Lovable',
          'صلاحيات الوصول RBAC',
          'تقارير CSV',
        ],
        screenshots: [
          {
            label: 'لوحة الإدارة التنفيذية',
            src: '/images/nexora-executive.jpg',
            caption: 'لوحة التحكم التنفيذية — مبيعات 85.2 مليون ج.م، اتجاه المبيعات والتنبيهات الذكية',
          },
          {
            label: 'ربحية الفروع',
            src: '/images/nexora-branches.jpg',
            caption: 'مقارنة الفروع — القاهرة (هامش 26.0%)، الإسكندرية (18.1%)، والمنصورة (11.5%)',
          },
          {
            label: 'صلاحيات RLS',
            src: '/images/nexora-rls-users.jpg',
            caption: 'إدارة حسابات المستخدمين ونطاقات أمن الصفوف (Super Admin مقابل مديري الفروع)',
          },
          {
            label: 'مركز التقارير',
            src: '/images/nexora-reports.jpg',
            caption: 'مركز التقارير والتصدير — تصدير CSV لملخصات الفروع وهوامش المنتجات حسب الصلاحية',
          },
          {
            label: 'سجل المعاملات',
            src: '/images/nexora-transactions.jpg',
            caption: 'سجل المعاملات — 3,000 معاملة مفلترة ديناميكياً وفق سياق صلاحية المستخدم (RLS)',
          },
        ],
        liveUrl: 'https://enterprisesalesanalyticsdashboard-eight.vercel.app/',
      },
      projects: [
        {
          id: 'uber-powerbi',
          badgePrimary: 'تقرير Power BI',
          badgeSecondary: 'نموذج تفاعلي من 6 صفحات',
          title: 'تحليلات عمليات وإيرادات رحلات أوبر (Power BI)',
          description:
            'تنظيف ونمذجة أكثر من 150,000 سجل رحلة خام باستخدام Power Query و DAX لاكتشاف ساعات الذروة، وأسباب الإلغاء، وربحية كل فئة مركبات، واتجاهات الإيرادات الإقليمية عبر تقرير تفاعلي من 6 صفحات.',
          imageSrc: '/images/uber-dashboard.jpg',
          tags: [
            'Power BI',
            'Power Query',
            'DAX',
            'نمذجة البيانات',
            '+150 ألف سجل',
          ],
          linkedinUrl:
            'https://www.linkedin.com/posts/gehad-qabel-aa287b266_dataanalytics-dashboarddesign-powerbi-activity-7365113794571710464-LVbu?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEFEx1oBpworSR_0T2eXArzT1SIRr5W2v-k',
        },
        {
          id: 'adidas-powerbi',
          badgePrimary: 'لوحة تحكم Power BI',
          badgeSecondary: 'مؤشرات مبيعات التجزئة',
          title: 'لوحة أداء مبيعات وهوامش ربح أديداس (Power BI)',
          description:
            'بناء لوحة تحكم تنفيذية لأداء المبيعات تتبع 899.9 مليون دولار إيرادات، و332.13 مليون دولار ربحاً تشغيلياً، وأداء الموزعين الإقليميين، وتوزيع قنوات البيع (المتاجر، الأونلاين، والأوتلت).',
          imageSrc: '/images/adidas-dashboard.jpg',
          tags: [
            'Power BI',
            'تتبع KPIs',
            'تصور البيانات',
            'تحليلات التجزئة',
          ],
          linkedinUrl: 'https://lnkd.in/p/enuAM3Ji',
        },
      ],
    },
    systemsSection: {
      badge: 'أنظمة مؤسسية وسطح مكتب موثقة',
      heading: 'حلول برمجية موجّهة للأعمال',
      subheading:
        'أنظمة عملية مصممة لاستمرارية البيع بالتجزئة دون إنترنت، وإدارة سلاسل التوزيع المؤسسية، وضمان سلامة قواعد البيانات العلائقية.',
    },
    zaad: {
      badgeDesktop: 'تطبيق سطح مكتب لويندوز',
      badgeMilestone: 'إنجاز تجاري: تم بيع النظام بنجاح لأول عميل',
      title: 'ZAAD POS — نظام إدارة السوبر ماركت ونقاط البيع لسطح المكتب',
      subtitle: 'منصة نقاط بيع وعمليات تجزئة تعمل بدون اتصال بالإنترنت (Offline-First)',
      description:
        'تطبيق سطح مكتب لنظام ويندوز مصمم لإدارة عمليات السوبر ماركت والتجزئة بكفاءة كاملة دون الحاجة لاتصال دائم بالإنترنت. يدمج النظام عمليات البيع والمخزون والمشتريات وحسابات العملاء والموردين والمرتجعات وإدارة ورديات الكاشير والتقارير التشغيلية في منصة موحدة.',
      btnScreenshots: 'استعراض اللقطات',
      btnVideo: 'مشاهدة فيديو العرض',
      btnArchitecture: 'نظرة تقنية ومعمارية',
      subsystemsHeading: 'منظومات التجزئة والسوبر ماركت المتكاملة:',
      pillars: {
        pos: {
          title: 'نقاط البيع والكاشير',
          items: [
            'مسح الباركود وسير عمل الفواتير السريع',
            'طرق دفع متعددة (نقدي، فيزا، محافظ)',
            'دعم الدفع المقسّم في الفاتورة الواحدة',
            'معالجة مرتجعات البيع الكلية والجزئية',
          ],
        },
        inventory: {
          title: 'إدارة المخزون',
          items: [
            'كتالوج المنتجات وتصنيفات الأقسام',
            'تتبع حركة المخزون الفورية وسجل المعاملات',
            'تتبع تشغيلات الشراء والتكلفة الفعلية',
            'مراقبة تواريخ الصلاحية للمنتجات الغذائية',
          ],
        },
        purchasing: {
          title: 'المشتريات والموردون',
          items: [
            'إدخال فواتير الشراء من الموردين',
            'حسابات الموردين الآجلة وسندات الدفع',
            'إشعارات مرتجعات الموردين مع خصم المخزون',
            'تتبع تغيّر تكاليف التوريد التاريخية',
          ],
        },
        customers: {
          title: 'العملاء والعمليات المالية',
          items: [
            'حسابات العملاء وتتبع الأرصدة الآجلة',
            'سندات تحصيل الديون وسجل مشتريات العميل',
            'تسجيل المصروفات التشغيلية حسب الفئة',
            'متابعة مؤشرات وسلوك شراء العملاء',
          ],
        },
        cashier: {
          title: 'ورديات الكاشير والإدارة',
          col1: [
            'الأرصدة الافتتاحية للورديات وتسليم الدرج',
            'جرد النقدية الأعمى وتدقيق فروقات الدرج',
          ],
          col2: [
            'صلاحيات وصول حسب الدور (كاشير مقابل مدير)',
            'تقارير Z اليومية وسجلات التدقيق غير القابلة للتعديل',
          ],
        },
      },
      archHeading: 'معمارية نظام سطح المكتب وتدفق البيانات',
      archBadge: 'حفظ محلي بالكامل',
      archLayers: [
        { label: 'الطبقة 1 • الواجهة', title: 'React Frontend', sub: 'Vite + Tailwind' },
        { label: 'الطبقة 2 • الجسر', title: 'Electron IPC', sub: 'عزل السياق الآمن' },
        { label: 'الطبقة 3 • المنطق', title: 'منطق الأعمال', sub: 'المعاملات والتقارير' },
        { label: 'الطبقة 4 • التخزين', title: 'قاعدة SQLite محلية', sub: 'تخزين ACID آمن' },
      ],
      archHighlights: [
        'تشغيل مستمر بالكامل بدون إنترنت',
        'معاملات قاعدة بيانات ذرية لكل عملية بيع',
        'بيئة تشغيل محلية معزولة وآمنة',
      ],
      videoWorkflowNote:
        'المسار: تسجيل دفعات المشتريات لحظياً مع تحديث كشف حساب المورد تلقائياً',
      screenshots: [
        {
          title: 'شاشة البيع الفوري (POS Checkout)',
          category: 'نقاط البيع',
          src: '/assets/zaad/screenshots/pos-checkout.png',
          desc: 'واجهة كاشير فائقة السرعة لقراءة الباركود، شبكة الأصناف السريعة، الدفع المختلط، والتحقق من رصيد العميل.',
        },
        {
          title: 'إيصال الطباعة الحرارية (80 مم)',
          category: 'نقاط البيع',
          src: '/assets/zaad/screenshots/receipt-modal.png',
          desc: 'تصميم فاتورة حرارية ESC/POS متكامل يضم بيانات المتجر ورقم الوردية وتفاصيل الأصناف.',
        },
        {
          title: 'إدارة ومطابقة ورديات الكاشير',
          category: 'الورديات والإدارة',
          src: '/assets/zaad/screenshots/shift-management.png',
          desc: 'تسجيل الرصيد الافتتاحي ومتابعة المتحصلات النقدية والبطاقات ومطابقة نهاية الوردية.',
        },
        {
          title: 'إغلاق الوردية وتدقيق العهدة',
          category: 'الورديات والإدارة',
          src: '/assets/zaad/screenshots/shift-closing.png',
          desc: 'جرد فعلي يقارن النقدية الموجودة بالدرج بما يتوقعه النظام مع توثيق الفروقات.',
        },
        {
          title: 'حسابات العملاء والائتمان',
          category: 'العملاء والمالية',
          src: '/assets/zaad/screenshots/customer-account.png',
          desc: 'دفتر حسابات العملاء والمديونيات المستحقة وسندات السداد وسجل المشتريات.',
        },
        {
          title: 'حسابات الموردين ودفتر المشتريات',
          category: 'المشتريات والموردون',
          src: '/assets/zaad/screenshots/supplier-account.png',
          desc: 'استلام فواتير الموردين، سندات الدفع، مرتجعات التوريد، ومطابقة الأرصدة.',
        },
        {
          title: 'أرشيف فواتير البيع والمرتجعات',
          category: 'عمليات المبيعات',
          src: '/assets/zaad/screenshots/invoice-history.png',
          desc: 'سجل مراجع لكافة الفواتير التاريخية ومرتجعات الأصناف وحركات الاسترداد.',
        },
        {
          title: 'تقرير الإغلاق اليومي Z-Report',
          category: 'التقارير التشغيلية',
          src: '/assets/zaad/screenshots/dailyz-page1.png',
          desc: 'ملخص مالي يومي شامل يغطي صافي المبيعات والمرتجعات والهوامش وفروقات الدرج.',
        },
        {
          title: 'النسخ الاحتياطي المحلي والأمان',
          category: 'إدارة البيانات',
          src: '/assets/zaad/screenshots/backup-modal.png',
          desc: 'أخذ نسخة احتياطية فورية لقاعدة بيانات SQLite بضغطة زر والتحقق من سلامتها.',
        },
      ] as ScreenshotCopy[],
    },
    emdad: {
      badgePlatform: 'منصة مؤسسية سحابية',
      badgeLive: 'نسخة تجريبية حية متاحة',
      title: 'EMDAD ERP — منصة إدارة التوزيع والمؤسسات الغذائية',
      subtitle: 'نظام تشغيل لسلاسل الإمداد الغذائي وتجارة الجملة (B2B)',
      description:
        'منصة إدارة أعمال مصممة لدعم عمليات التوزيع الغذائي من خلال توحيد مسارات المبيعات والمشتريات والمستودعات والمالية والإدارة. تطبق المنصة سياسات أمان الصفوف على مستوى قاعدة البيانات (RLS)، وضوابط آلية لمخاطر الائتمان، وسجلات تدقيق امتثال شاملة.',
      btnLive: 'تشغيل العرض الحي',
      btnGithub: 'مستودع GitHub',
      rbacHeading: 'استكشف مساحات العمل حسب الدور (5 أدوار RBAC):',
      workspaceSuffix: 'مساحة عمل',
      roles: {
        ADMIN: {
          title: 'لوحة تحكم الإدارة التنفيذية',
          desc: 'نظرة استراتيجية على حجم المبيعات اليومي والشهري، وإجمالي الأرباح، وكبار العملاء، ومتوسط قيمة الطلب، مع صلاحية فك حظر الائتمان بضغطة واحدة.',
        },
        FINANCE: {
          title: 'المالية والتحصيلات',
          desc: 'تتبع أعمار الديون، وحساب غرامات التأخير الشهرية، ودفاتر مديونيات العملاء، وإصدار سندات التحصيل الرسمية.',
        },
        WAREHOUSE: {
          title: 'اللوجستيات وطابور التجهيز',
          desc: 'طابور تجهيز وتعبئة الطلبات بدون إظهار الأسعار، لحماية سرية هوامش الربح التجارية داخل المستودع.',
        },
        PURCHASING: {
          title: 'المشتريات ومحرك إعادة الطلب',
          desc: 'تنبيهات حد الأمان للمخزون في الوقت الفعلي، واقتراحات إعادة الطلب الآلية، وتتبع أوامر الشراء المفتوحة والمتأخرة.',
        },
        SALES: {
          title: 'عمليات المبيعات',
          desc: 'خط استقبال الطلبات مع تطبيق آلي لحدود ائتمان السوبر ماركت، وفحص فترات السماح، والتحقق من حالة العميل.',
        },
      } as Record<'ADMIN' | 'FINANCE' | 'WAREHOUSE' | 'PURCHASING' | 'SALES', RoleInfo>,
      pillars: [
        {
          title: '🛡️ أمان Supabase RLS',
          desc: 'سياسات Row-Level Security في PostgreSQL لتقييد البيانات حسب دور كل مستخدم.',
        },
        {
          title: '💳 ضوابط مخاطر الائتمان',
          desc: 'التحقق الآلي من الحد الائتماني وإيقاف الطلبات عند وجود فواتير متأخرة.',
        },
        {
          title: '📜 سجل تدقيق غير قابل للتعديل',
          desc: 'توثيق تلقائي للتغييرات عبر مقارنة JSON قبل وبعد التعديل.',
        },
      ],
    },
    prototype: {
      badge: 'مرجع معماري',
      tag: 'نموذج ويب POS',
      title: 'نموذج أولي لنقطة بيع السوبر ماركت على الويب',
      description:
        'محطة كاشير استكشافية عبر الويب مبنية باستخدام Next.js 14 ومشغل @libsql/client SQLite، تعرض قراءة الباركود وطباعة الإيصال داخل المتصفح (مشروع منفصل تماماً عن نظام ZAAD POS المكتبي المتكامل).',
      frameworkLabel: 'إطار العمل:',
      driverLabel: 'المشغّل:',
      statusLabel: 'الحالة:',
      statusValue: 'نموذج مرجعي',
    },
    experienceSection: {
      badge: 'الخبرة العملية والتدريبات',
      heading: 'الخبرة العملية والتدريبات (Internships)',
      subheading:
        'خبرة عملية في تحليل البيانات، ونمذجة ذكاء الأعمال، والعمل ضمن فرق هندسية متكاملة عبر تدريبات احترافية ومشاريع أعمال حقيقية.',
      items: [
        {
          id: 'datapath',
          isCurrent: true,
          statusBadge: 'حالياً',
          role: 'متدرب تحليل البيانات — Data Analytics Intern',
          company: 'DataPath • تدريب عملي (Internship)',
          period: 'نوفمبر 2026 – حتى الآن',
          location: 'القاهرة، مصر • هجين (Hybrid)',
          summary:
            'التعاون ضمن فريق بيانات متعدد التخصصات (مهندسي بيانات، علماء بيانات، ومحللين) لبناء حل تحليلي متكامل للسوق المصري:',
          bullets: [
            {
              lead: 'تنظيف البيانات وضمان الجودة:',
              text: 'تنفيذ المعالجة المسبقة والتحويل والتدقيق باستخدام Power Query على بيانات سوق مسحوبة واسعة النطاق (3,000–5,000+ سجل).',
            },
            {
              lead: 'نمذجة ذكاء الأعمال ومؤشرات الأداء:',
              text: 'بناء مقاييس DAX ديناميكية ومؤشرات KPIs لتشغيل لوحات Power BI تفاعلية واكتشاف الشذوذ في التسعير.',
            },
            {
              lead: 'التكامل مع بيئة البيانات الحديثة:',
              text: 'العمل بجانب مسارات هندسية تعتمد على Supabase لإدارة قواعد البيانات السحابية، و Docker لبيئات الحاويات، و Vercel لنشر تطبيقات الويب.',
            },
          ],
          tags: ['Power BI', 'Power Query', 'DAX', 'Supabase', 'Docker', 'Vercel'],
        },
        {
          id: 'codealpha',
          isCurrent: false,
          statusBadge: 'مكتمل',
          role: 'متدرب تحليل البيانات (عن بُعد)',
          company: 'CodeAlpha • تدريب عملي',
          period: 'سبتمبر 2026 – أكتوبر 2026',
          location: 'عن بُعد (Remote)',
          summary:
            'تنفيذ مشروع متكامل لاستخلاص البيانات والتحليل الاستكشافي وبناء لوحة تحكم تفاعلية منشورة على GitHub:',
          bullets: [
            {
              lead: 'استخلاص وهيكلة البيانات:',
              text: 'جمع وتنظيم بيانات 1,000 كتاب باستخدام Python و Requests و BeautifulSoup.',
            },
            {
              lead: 'التحليل الاستكشافي (EDA):',
              text: 'إجراء التحليل الإحصائي واستخراج الأنماط باستخدام مكتبة Pandas.',
            },
            {
              lead: 'لوحة تحكم تفاعلية:',
              text: 'تطوير ونشر تطبيق تحليلات تفاعلي باستخدام Streamlit و Plotly بفلاتر ديناميكية ومؤشرات أداء.',
            },
          ],
          tags: ['Python', 'Pandas', 'BeautifulSoup', 'Streamlit', 'Plotly', 'GitHub'],
        },
        {
          id: 'freelance',
          isCurrent: true,
          statusBadge: 'مستمر',
          role: 'محلل بيانات (مشاريع حرة ومسابقات)',
          company: 'عمل حر / مسابقات تحليل البيانات',
          period: 'يناير 2025 – حتى الآن',
          location: 'القاهرة، مصر',
          summary:
            'تقديم تحليلات مالية عملية لشركات حقيقية وتحقيق مراكز متقدمة في تحديات البيانات:',
          bullets: [
            {
              lead: 'تحليل مالي وخفض التكاليف:',
              text: 'تحليل 6 أشهر من البيانات المالية لشركة أثاث حقيقية لاكتشاف اتجاهات الصرف وفرص التوفير.',
            },
            {
              lead: 'لوحات متابعة تنفيذية:',
              text: 'بناء لوحات Power BI و Excel تفاعلية لتتبع المصروفات والفئات وأداء الإدارة.',
            },
            {
              lead: 'التميز في المسابقات:',
              text: 'تحقيق المركز الأول من بين 15 مشاركاً في مسابقة تحليل البيانات على LinkedIn.',
            },
          ],
          tags: ['Power BI', 'Excel (Power Query)', 'التحليل المالي', 'سرد البيانات'],
        },
      ],
    },
    skills: {
      heading: 'المهارات التقنية والخبرات الهندسية',
      subheading:
        'كفاءات متكاملة تجمع بين أتمتة الذكاء الاصطناعي، وتحليلات ذكاء الأعمال، وهندسة أنظمة المؤسسات.',
      dataAiCard: {
        badge: 'التخصص الأساسي',
        title: 'تحليل البيانات وأتمتة الذكاء الاصطناعي',
        items: [
          'أتمتة مسارات عمل n8n',
          'وكلاء الذكاء الاصطناعي وهندسة الأوامر',
          'Power BI و Power Query',
          'إكسل المتقدم (Advanced Excel)',
          'SQL و Python (Pandas)',
          'مفاهيم RAG و MCP',
        ],
      },
      categories: [
        {
          key: 'frontend',
          title: 'تطوير سطح المكتب والواجهات',
          items: [
            'Electron.js',
            'React.js',
            'JavaScript',
            'TypeScript',
            'Next.js',
            'Tailwind CSS',
          ],
        },
        {
          key: 'databases',
          title: 'قواعد البيانات وإدارة البيانات',
          items: [
            'SQLite (better-sqlite3)',
            'PostgreSQL',
            'Supabase',
            'تصميم وترحيل مخططات SQL',
            'تصميم قواعد البيانات العلائقية',
            'تكامل البيانات بمعايير ACID',
          ],
        },
        {
          key: 'enterprise',
          title: 'تطوير أنظمة المؤسسات',
          items: [
            'أنظمة تخطيط موارد المؤسسات ERP',
            'أنظمة نقاط البيع POS',
            'إدارة المخزون والتشغيلات',
            'هندسة منطق الأعمال',
            'التحكم في الصلاحيات RBAC',
            'إدارة المعاملات المالية',
          ],
        },
        {
          key: 'tools',
          title: 'أدوات وممارسات التطوير',
          items: [
            'Git و GitHub',
            'التشخيص وتسجيل الأخطاء',
            'الاختبار المؤتمت (Vitest)',
            'هندسة البرمجيات',
            'تكامل واجهات API',
            'تحزيم تطبيقات Electron',
          ],
        },
      ],
      credentialsHeading: 'الاعتمادات، القيادة والتميز',
      credentials: [
        {
          badge: 'المركز الأول (1/15)',
          title: 'مسابقة LinkedIn لتحليل البيانات',
          desc: 'الحصول على المركز الأول من بين 15 مشاركاً في تحليل الأعمال وصياغة مؤشرات الأداء التنفيذية.',
        },
        {
          badge: 'القيادة المجتمعية',
          title: 'سفير المواهب — Talent Ambassador @ ATC',
          desc: 'تمثيل المواهب التقنية، وتعزيز التفاعل المجتمعي، والربط بين مبادرات البيانات والهندسة.',
        },
        {
          badge: 'معدل 3.7 / 4.0',
          title: 'بكالوريوس علوم الحاسب (امتياز مع مرتبة الشرف)',
          desc: 'كلية الحاسبات وتكنولوجيا المعلومات، الجامعة المصرية للتعلم الإلكتروني (EELU) 2022–2026.',
        },
        {
          badge: 'منتج تجاري',
          title: 'بيع نظام ZAAD POS لأول عميل',
          desc: 'تحويل نظام إدارة التجزئة المكتبي العامل بدون إنترنت إلى منتج تجاري فعلي تم بيعه وتسليمه لأول عميل.',
        },
      ],
      secondaryLabel: 'خبرات بيانات وذكاء أعمال إضافية:',
      secondaryItems: [
        'Streamlit و Plotly',
        'Google BigQuery',
        'Google Apps Script والأتمتة',
      ],
    },
    modals: {
      cvTitle: 'جهاد قابل — السيرة الذاتية الرسمية',
      cvSubtitle: 'مهندس تحليلات البيانات | حلول AI و BI • السيرة الذاتية (صفحتان)',
      openNewTab: 'فتح في تبويب جديد',
      downloadPdf: 'تحميل PDF',
      downloadShort: 'تحميل (.pdf)',
      cvFooterNote: 'سيرة ذاتية معتمدة • كلية الحاسبات وتكنولوجيا المعلومات (EELU) • القاهرة، مصر',
      close: 'إغلاق',
      screenshotsTitle: 'لقطات شاشة ZAAD POS',
      screenshotsSubtitle: 'لقطات حقيقية موثقة من واجهة تطبيق سطح المكتب',
      videoDemoTitleSuffix: 'عرض توضيحي بالفيديو',
      closeVideo: 'إغلاق الفيديو',
      archModalTitle: 'النظرة التقنية والمعمارية لنظام ZAAD POS',
      archModalSubtitle: 'تفصيل هندسي لآلية التشغيل المحلي دون إنترنت',
      archModalBlocks: [
        {
          title: '1. الاستمرارية بدون إنترنت وعدم الاعتماد على الشبكة',
          body: 'تعمل محطة الكاشير بكفاءة 100% بغض النظر عن انقطاع الإنترنت أو الشبكة الداخلية. يعتمد النظام على قاعدة بيانات SQLite مدمجة عبر better-sqlite3، مما يضمن استعلامات فورية للباركود وإصدار الفواتير في جميع الظروف.',
        },
        {
          title: '2. معمارية IPC معزولة السياق',
          body: 'تعمل واجهة React داخل بيئة عرض معزولة دون وصول مباشر لنظام Node.js، ويتم توجيه كافة عمليات الملفات والطباعة وقاعدة البيانات عبر جسر Electron IPC بقنوات محددة ومصرّح بها فقط.',
        },
        {
          title: '3. سلامة المعاملات وحسابات الدفاتر',
          body: 'تُنفّذ عمليات البيع وإغلاق الورديات وسداد الموردين وتحصيل العملاء داخل معاملات SQLite صريحة (Transactions)، مع آليات تراجع (Rollback) تضمن اتزان الأرصدة والمخزون عند أي عطل مفاجئ.',
        },
      ],
      closeArch: 'إغلاق النظرة التقنية',
    },
    footer: {
      badge: 'تواصل معي',
      heading: 'لنبني معاً أنظمة بيانات وأعمال ذكية وموثوقة',
      description:
        'متاح لفرص العمل والمشاريع في تحليل البيانات، وأتمتة مسارات الذكاء الاصطناعي (n8n و Agents)، ولوحات ذكاء الأعمال، وأنظمة ERP وسطح المكتب.',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      downloadCv: 'تحميل السيرة الذاتية (PDF)',
      copyright: 'جهاد قابل • كلية الحاسبات وتكنولوجيا المعلومات (EELU) • القاهرة، مصر',
    },
  },
} as const;
