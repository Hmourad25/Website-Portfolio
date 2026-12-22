export const profile = {
  name: "Hadi Mourad",
  title: "Actuarial Science Student · SOA (ASA) Track",
  bio: "Honours Specialization in Actuarial Science student at Western University with a 3.7 GPA and the Western Scholarship of Distinction. I'm pursuing the Society of Actuaries (SOA) ASA track, sitting Exam FM in February 2027 and targeting Exam P in summer 2027, and I'm most interested in pricing, valuation, and enterprise risk management.",
  target:
    "Seeking an Actuarial Student co-op/internship — available May 2027 for 4 to 16 months. Currently London-based, but fully open to relocation (including Toronto/GTA and Ottawa) for on-site or hybrid roles.",
  location: "London, ON (Open to Relocation)",
  email: "hadimourad1014@gmail.com",
  linkedin: "https://www.linkedin.com/in/hadi-mourad1014/",
  resume: "/Hadi_Mourad_Resume.pdf",
  resumePage: "/resume",
};

export const highlights = [
  { value: "3.7", label: "Cumulative GPA" },
  { value: "Feb 2027", label: "SOA Exam FM (sitting)" },
  { value: "Summer 2027", label: "SOA Exam P (target)" },
  { value: "May 2027", label: "Co-op availability" },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Experience", href: "#experience" },
  { label: "Leadership", href: "#leadership" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "SOA Exams", href: "#accreditations" },
  { label: "Contact", href: "#contact" },
] as const;

export const experience = [
  {
    role: "Financial Operations Intern",
    company: "EK Tech Solutions Inc.",
    location: "London, ON",
    period: "May 2026 - Aug 2026",
    bullets: [
      "Reconciled daily credit card, online, and ACH transaction batches against bank settlement reports in Excel, flagging timing variances, delayed deposits, and duplicate entries for senior analyst resolution.",
      "Audited monthly merchant statements against fee schedules—verifying percentage markups, processing fees, and monthly minimums—to ensure billing accuracy and support routine account inquiries.",
      "Maintained weekly Excel trackers using formulas and Pivot Tables to monitor sales volume, decline rates, and chargeback trends across accounts, compiling transaction data for disputes.",
      "Reviewed and organized new merchant onboarding packets (business details, void cheques, and compliance checklists) to verify completeness and accuracy prior to underwriting review.",
    ],
    tags: ["Transaction Reconciliation", "Statement Auditing", "Excel Pivot Tables", "Onboarding & Compliance"],
  },
  {
    role: "Customer Service & Operations",
    company: "Pistachios Quality Meat and Groceries",
    location: "London, ON",
    period: "Jul 2025 - Sep 2026",
    bullets: [
      "Processed high-volume cash transactions and tracked inventory, maintaining zero end-of-shift financial discrepancies through accurate reconciliation.",
      "Collaborated with staff and management to resolve customer inquiries and improve inventory processes during peak hours.",
    ],
    tags: ["Reconciliation", "Inventory Tracking", "Process Improvement"],
  },
  {
    role: "Deputy Returning Officer (Contract)",
    company: "Elections Canada",
    location: "London, ON",
    period: "Apr 2025",
    bullets: [
      "Counted and numerically reconciled ballots, delivering accurate, quantitative results with close attention to detail under strict deadlines.",
      "Followed federal electoral procedures and compliance requirements to protect the integrity and security of the vote, working independently and as part of a team.",
      "Communicated clearly with voters and polling station staff, guiding people through the voting process and keeping operations running smoothly.",
    ],
    tags: ["Ballot Reconciliation", "Federal Compliance", "Attention to Detail"],
  },
  {
    role: "Assistant Manager",
    company: "Bekaa Steel · Hardware & Building Materials Supplier",
    location: "Lebanon",
    period: "Feb 2023 - Mar 2025",
    bullets: [
      "Reconciled daily cash flows and audited inventory datasets in Excel for a high-volume materials supplier, identifying and reducing stock discrepancies.",
      "Analyzed hourly utilization data for heavy machinery rentals (Bobcats, JCBs) to verify billing accuracy and support asset management.",
      "Led and delegated daily tasks for staff in a fast-paced setting, meeting deadlines and resolving complex customer needs.",
    ],
    tags: ["Cash Flow Reconciliation", "Excel Auditing", "Utilization Analysis", "Leadership"],
  },
];

// Logo paths point to files in /public — make sure each filename matches exactly what you upload there (case-sensitive on Vercel).
export const leadership = [
  {
    logo: "/canada-life.png",
    role: "Attendee",
    organization: "Canada Life “Actuary for a Day”",
    location: "London, ON",
    period: "Sep 2026",
    description:
      "Met actuaries at the London head office and learned how pricing, valuation, reinsurance, and enterprise risk management work in practice.",
    featured: true,
  },
  {
    logo: "/asua.png",
    role: "Member",
    organization: "Actuarial and Statistical Undergraduate Association (ASUA)",
    location: "Western University",
    period: "2026 – Present",
    description:
      "Attend networking events, workshops, and actuarial industry panels to build knowledge of the profession.",
    featured: false,
  },
  {
    logo: "/lsa.png",
    role: "Externals Manager",
    organization: "Lebanese Student Association (LSA)",
    location: "Western University",
    period: "2025 – 2026",
    description:
      "Built and managed relationships with university stakeholders, sponsors, and student organizations to deliver cultural programming and events.",
    featured: false,
  },
] as const;

export type ProjectType = "statistical";

export const projects: {
  title: string;
  subtitle?: string;
  type: ProjectType;
  preview: "immunization" | "distribution";
  screenshot?: { src: string; alt: string; urlLabel: string };
  category: string;
  description: string;
  modules?: { title: string; description: string }[];
  tags: string[];
  link?: { href: string; label: string };
  repo?: { href: string; label: string };
  featured?: boolean;
  metrics?: { value: string; label: string }[];
}[] = [
  {
    title: "Fixed-Income & Immunization Toolkit",
    subtitle: "Closed-Form SOA Exam FM Analytics & Portfolio Immunization Web App",
    type: "statistical",
    preview: "immunization",
    screenshot: {
      src: "/fixed-income-preview.png",
      alt: "Fixed-Income & Immunization Toolkit live app showing the Loan Amortization & Refinancing module",
      urlLabel: "fixed-income-toolkit · live",
    },
    category: "Fixed Income · SOA Exam FM",
    description:
      "An institutional-grade fixed-income analytics web app aligned with the SOA Exam FM syllabus. A decoupled pure-Python engine powers 4 interactive Streamlit/Plotly modules with one-click Pass/Fail scenario demos—backed by 20 automated pytest unit tests verified to the cent against a TI BA II Plus.",
    modules: [
      {
        title: "Loan Amortization & Refinancing",
        description:
          "Level payments, prospective vs. retrospective balance verification, and refinancing break-even analysis.",
      },
      {
        title: "Bond Pricing & Book Value Schedule",
        description:
          "Standard and callable bond pricing (worst-case call date rule), book-value schedules, and Price vs. Yield curves.",
      },
      {
        title: "Duration, Convexity & Redington Immunization",
        description:
          "1st/2nd-order rate-shock approximations, 2×2 Redington immunization solver, and Pass/Fail surplus curves.",
      },
      {
        title: "Term Structure (Spot & Forward Rates)",
        description:
          "Spot-rate bootstrapping from par yields, implied 1-year forward curves, and spot-curve bond valuation.",
      },
    ],
    tags: ["Python", "Streamlit", "Plotly", "Pandas", "NumPy", "Pytest"],
    link: {
      href: "https://hadimourad-fixed-income.streamlit.app/",
      label: "Open live demo",
    },
    repo: {
      href: "https://github.com/Hmourad25/fixed-income-immunization-toolkit",
      label: "View on GitHub",
    },
    featured: true,
    metrics: [
      { value: "4", label: "Core modules" },
      { value: "20", label: "Passing pytest tests" },
      { value: "100%", label: "Closed-form FM math" },
      { value: "BA II Plus", label: "Verified" },
    ],
  },
  {
    title: "Actuarial & Statistical Coursework",
    type: "statistical",
    preview: "distribution",
    category: "Academic Focus · 2026/27",
    description:
      "Mathematics of Finance, Long Term Actuarial Mathematics, Financial Modelling, Financial Markets and Investments, Probability and Statistics I & II, Statistical Programming, and Calculus with Analysis for Statistics.",
    tags: ["Excel", "Python", "R", "Financial Modelling", "Probability"],
  },
];

export const skillGroups = [
  {
    title: "Languages & Software",
    icon: "code",
    skills: [
      "Python (Pandas, NumPy, Plotly, Pytest)",
      "Streamlit",
      "Microsoft Excel (data analysis, financial modelling, reconciliation)",
      "R / RStudio (Enrolled for Winter 2027 via Statistical Programming course)",
    ],
  },
  {
    title: "Actuarial & Quantitative",
    icon: "sigma",
    skills: [
      "Probability & Statistics",
      "Financial Mathematics & Time Value of Money",
      "Financial Modelling",
      "Life Insurance Mathematics (in progress)",
      "Calculus, Linear Algebra, Microeconomics",
    ],
  },
  {
    title: "Risk & Quantitative Methods",
    icon: "activity",
    skills: [
      "Fixed-Income & Immunization Modeling",
      "Duration, Convexity & Redington Immunization",
      "Loan Amortization & Bond Valuation",
      "Cash Flow Reconciliation & Auditing",
    ],
  },
] as const;

export const spokenLanguages = "Fluent in both English and Arabic";

export type RoadmapStatus = "in-progress" | "coursework" | "planned" | "goal";

export const roadmap: {
  title: string;
  period: string;
  status: RoadmapStatus;
  description: string;
}[] = [
  {
    title: "Exam FM — Financial Mathematics",
    period: "Feb 4–15, 2027",
    status: "in-progress",
    description:
      "Interest theory, annuities, loan amortization, bond valuation, duration, convexity, and immunization — the same closed-form math behind my Fixed-Income & Immunization Toolkit.",
  },
  {
    title: "Exam P — Probability",
    period: "Summer 2027",
    status: "planned",
    description:
      "Univariate and multivariate probability, distributions, and risk-management applications that underpin pricing and reserving work.",
  },
  {
    title: "VEE Credits",
    period: "Western coursework",
    status: "coursework",
    description:
      "Validation by Educational Experience (VEE) credits in Mathematical Statistics, Economics, and Accounting & Finance, earned through approved Western University courses.",
  },
  {
    title: "Associate of the Society of Actuaries (ASA)",
    period: "Target designation",
    status: "goal",
    description:
      "Completing the remaining SOA preliminary exams, the Fundamentals of Actuarial Practice (FAP) course, and the Associateship Professionalism Course (APC) to earn the ASA designation.",
  },
];
