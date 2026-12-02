export type SocialLinks = {
  github: string;
  linkedin: string;
  email: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  type: string;
  startDate: string;
  endDate: string;
  bullets: string[];
  impact?: string;
};

export type SkillGroup = { label: string; items: string[] };
export type EducationItem = { qualification: string; school: string; field: string; year: string; coursework: string };

export type ProjectCaseStudy = {
  problem: string;
  architecture: string[];
  decisions: {
    title: string;
    rationale: string;
    evidence: { label: string; href: string }[];
  }[];
  limitations: string[];
};

export type ProjectItem = {
  slug: string;
  title: string;
  description: string;
  type: string;
  status: string;
  technologies: string[];
  coverImage?: string;
  screenshots?: string[];
  github?: string;
  demo?: string;
  featured: boolean;
  overview?: string;
  built?: string[];
  architecture?: string[];
  caseStudy?: ProjectCaseStudy;
};

export function displayProjectName(name: string) {
  return name.includes("-") || name.includes("_")
    ? name.replace(/[-_]+/g, " ").replace(/\b[a-z]/g, (letter) => letter.toUpperCase())
    : name;
}

export const profile = {
  name: "Lee Guang You",
  initials: "GY",
  avatar: "/profile/avatar-linkedin.png",
  title: "Software Engineer",
  subtitle: "Connecting software, hardware and business operations.",
  location: "Simpang Ampat, Penang, Malaysia",
  availability: "Open to opportunities",
  focus: "System Integration · Automation · Smart Metering",
  email: "guangyou7953@outlook.com",
  resumeFile: "/resume",
  bio: "I build web and desktop applications, connect software with hardware, and automate business workflows — from smart metering and industrial systems to payments and e-Invoicing.",
  summary: "I’m a technology enthusiast with a passion for software development, system integration, and automation.\n\nMy experience spans smart metering solutions, industrial production machines, and web application development. I’ve worked on integrating PayNet DuitNow payment services and LHDN MyInvois e-Invoicing systems, bridging software with real-world business operations.\n\nOne of my memorable experiences was contributing to Singapore’s National Day Parade (NDP), supporting power monitoring through smart metering technology.\n\nI enjoy solving technical challenges, exploring new technologies, and finding smarter ways to connect software, hardware, and automation.\n\nI’m always looking to learn, improve, and take on new challenges that create meaningful impact.",
  values: [] as string[],
  socials: {
    github: "https://github.com/guangyou0716",
    linkedin: "https://www.linkedin.com/in/lee-guang-you-729a12aa",
    email: "mailto:guangyou7953@outlook.com",
  } satisfies SocialLinks,
  githubCovers: {} as Record<string, string>,
};

export type EditableProfile = {
  name: string;
  initials: string;
  avatar: string;
  title: string;
  subtitle: string;
  location: string;
  availability: string;
  focus: string;
  email: string;
  bio: string;
  summary: string;
  values: string[];
  socials: SocialLinks;
  experience: ExperienceItem[];
  skillGroups: SkillGroup[];
  education: EducationItem[];
  githubCovers: Record<string, string>;
};

const codexBoardSource = "https://github.com/guangyou0716/codex-board/blob/c287c280604eb7e63d0ca14df9b8d754e094ccbb";

const codexBoardCaseStudy: ProjectCaseStudy = {
  problem: "A coding dashboard needs explicit repository context, visible threads and tasks, and a constrained local integration boundary. The local bridge documentation records that design. It is not a measured customer problem or a usage result.",
  architecture: [
    "The local integration path is the browser UI, then a local structured HTTP and event bridge, then LocalCodexAdapter, then one codex app-server --stdio child. Raw App Server messages stay behind AppServerProcess and CodexAppServerClient.",
    "Approved-root Git status and diff are read-only. Turn start and turn interruption are separate capabilities. Task configuration uses a readOnly sandbox only when that mode is requested; otherwise the sandbox mode is workspaceWrite.",
    "Checked-in TypeScript under generated/codex-app-server/ is produced from the installed Codex CLI and must not be edited by hand. Those protocol messages are normalized into domain events before React sees them.",
  ],
  decisions: [
    {
      title: "Canonical approved roots",
      rationale: "Each approved root is canonicalized with realpath. The bridge rejects a filesystem root, the home directory, credential or system directory segments, and repository paths outside those roots. The bridge documentation also says it refuses path traversal and symlink escapes, and that there is no generic shell endpoint. Test cases cover canonical roots, parent-path escapes, filesystem-root rejection, and home-directory rejection. Those cases existing is not a test result.",
      evidence: [
        { label: "Approved-root checks", href: `${codexBoardSource}/bridge/path-security.ts#L34-L76` },
        { label: "Root and escape tests", href: `${codexBoardSource}/tests/bridge.test.mjs#L12-L30` },
        { label: "Path refusal rules", href: `${codexBoardSource}/bridge/README.md#L21-L24` },
      ],
    },
    {
      title: "Normalized protocol boundary",
      rationale: "Raw App Server messages stay behind AppServerProcess and CodexAppServerClient. React receives normalized domain events through LocalCodexAdapter. A test case maps an unknown notification method to type unknown, so the unrecognized method is not the UI event type. Generated protocol files are not handwritten.",
      evidence: [
        { label: "Adapter boundary", href: `${codexBoardSource}/bridge/README.md#L26-L38` },
        { label: "Unknown-event test", href: `${codexBoardSource}/tests/bridge.test.mjs#L53-L59` },
      ],
    },
    {
      title: "Local-only transport and unavailable states",
      rationale: "The bridge binds to 127.0.0.1 port 4321 by default. CODEX_BRIDGE_HOST rejects non-loopback values. CODEX_ALLOWED_ORIGINS can replace the small default origin allowlist. Public transport and remote pairing are deferred. The trade-off is that use depends on a local Codex CLI and approved roots on that machine.",
      evidence: [
        { label: "Loopback and origins", href: `${codexBoardSource}/bridge/README.md#L17-L20` },
        { label: "Deferred remote transport", href: `${codexBoardSource}/bridge/README.md#L48-L49` },
        { label: "Turn and Git capabilities", href: `${codexBoardSource}/bridge/server.ts#L17-L31` },
        { label: "Task sandbox configuration", href: `${codexBoardSource}/bridge/server.ts#L45-L52` },
      ],
    },
  ],
  limitations: [
    "The local bridge expects an installed Codex CLI.",
    "Public transport, remote pairing, GitHub writes, and commit, push, merge, pull request, deploy, and desktop repository automation are deferred.",
    "Files under generated/codex-app-server/ are generated from the Codex CLI and are not handwritten.",
    "This page does not report a bridge test run, a coverage figure, a bridge deployment, or observed runtime behavior.",
    "The repository snapshot does not establish individual contribution, personal usage, or measured impact.",
  ],
};

export const experience: ExperienceItem[] = [
  {
    company: "Bioenergy Projects Sdn Bhd",
    role: "Software Engineer",
    location: "Perai, Penang, Malaysia",
    type: "Full-time · On-site",
    startDate: "Mar 2024",
    endDate: "Present",
    bullets: [
      "Develop and maintain PHP-based web applications to support business operations.",
      "Contribute to PayNet DuitNow payment and LHDN MyInvois e-Invoicing API integrations.",
      "Support smart meter power monitoring and data collection, including operations for Singapore’s National Day Parade (NDP).",
      "Support industrial production machines through software and hardware integration and automation.",
    ],
  },
  {
    company: "Kaifa Technology Malaysia",
    role: "MES Assistant Engineer",
    location: "Bukit Mertajam, Penang, Malaysia",
    type: "Full-time · On-site",
    startDate: "Dec 2023",
    endDate: "Jan 2024",
    bullets: [
      "Assisted with troubleshooting production machines in collaboration with software engineers in China.",
    ],
  },
  {
    company: "Lingkail Sdn Bhd",
    role: "Full-Stack Engineer",
    location: "Bukit Mertajam, Penang, Malaysia",
    type: "Full-time · On-site",
    startDate: "Sep 2022",
    endDate: "Dec 2023",
    bullets: [
      "Developed websites and web pages using .NET.",
    ],
  },
  {
    company: "Boon Siew Honda Sdn Bhd",
    role: "Information Technology Trainee",
    location: "Simpang Ampat, Penang, Malaysia",
    type: "Internship · On-site",
    startDate: "Dec 2019",
    endDate: "Feb 2020",
    bullets: [],
  },
];

export const projects: ProjectItem[] = [
  {
    slug: "giliran",
    title: "Giliran",
    description: "Walk-in queue and appointment system for small clinics, pharmacies and service counters, with a live TV board, Server-Sent Events updates, and English, Bahasa Melayu and Simplified Chinese.",
    type: "Web application",
    status: "Public repository",
    technologies: ["Django", "PostgreSQL", "Python"],
    github: "https://github.com/guangyou0716/giliran",
    featured: true,
    overview: "Walk-in queue and appointment system for small clinics, pharmacies and service counters. Customers take a number or book a time slot on their phone; staff run each counter from a tablet or PC; a TV in the waiting room shows which number goes to which room. Live ticket and board pages are updated by Server-Sent Events, with polling as the fallback.",
    built: [
      "Phone join, live ticket page and TV display board",
      "Appointments with check-in into the queue",
      "Staff counter console, ticket transfer and counter pause",
      "English, Bahasa Melayu and Simplified Chinese",
    ],
    architecture: ["Django 5.2", "PostgreSQL 16", "Docker Compose"],
  },
  {
    slug: "biliksewa",
    title: "biliksewa",
    description: "Room and bed rental management web system for Malaysian landlords: who sleeps in which bed, monthly rent pro-rated by nights, house bills split by nights stayed, and a ledger per tenant.",
    type: "Web application",
    status: "Live demo",
    technologies: ["SvelteKit", "TypeScript", "SQLite"],
    github: "https://github.com/guangyou0716/biliksewa",
    demo: "https://biliksewa-demo.guangyou.workers.dev",
    featured: true,
    overview: "Room and bed rental management web system for Malaysian landlords (\"bilik sewa\" means a room for rent). It tracks who sleeps in which bed, bills monthly rent pro-rated by nights, splits house bills by nights stayed, and keeps a ledger per tenant. Money is stored as integer sen. The public demo runs on Cloudflare Workers with synthetic data that resets every hour; sign in with demo@biliksewa.test / demo-landlord.",
    built: [
      "Properties, rooms and beds board with move in and move out",
      "Monthly rent pro-rated by nights, generated once per month",
      "House bill split by nights stayed, exact to the sen",
      "Tenant ledger with balance and overdue amount",
    ],
    architecture: ["SvelteKit (Svelte 5)", "Drizzle ORM + SQLite", "Cloudflare Workers demo"],
  },
  {
    slug: "kadkerja",
    title: "kadkerja",
    description: "Job cards for a small car workshop: check-in, quote with SST, customer approval through a no-login link, repair and collection, with service advisor and technician roles.",
    type: "Web application",
    status: "Browser demo",
    technologies: ["Java", "Spring Boot", "PostgreSQL", "React", "TypeScript"],
    github: "https://github.com/guangyou0716/kadkerja",
    demo: "https://kadkerja-demo.guangyou.workers.dev",
    featured: true,
    overview: "Job card system for a small Malaysian car workshop (\"kad kerja\" is Malay for job card). The front desk checks a car in, the technician inspects it and builds the quote, and the customer opens one link on their phone to approve or decline it, with a guard that refuses an answer to a quote that changed since the page loaded. Staff sign in as service advisor or technician; the server enforces what each role may do. The online demo is a browser-only build: the React app runs against an in-browser stand-in for the Spring Boot API with made-up data, so nothing is stored on a server. Sign in with advisor or tech, password demo-kadkerja.",
    built: [
      "Job board by status, check-in form and job card with quote editor",
      "Status flow enforced in the domain, quote totals with SST in integer sen",
      "Customer progress link with approve or decline and a stale-quote guard",
      "Staff sign-in with advisor and technician roles, CSRF and a guessing limit",
    ],
    architecture: ["Java 21 + Spring Boot 4.2", "PostgreSQL + Flyway", "React 19 + TypeScript", "Browser-only demo on Cloudflare"],
  },
  {
    slug: "tuisyen",
    title: "tuisyen",
    description: "Timetable, enrolment and attendance for a small tuition centre: a clash check that cannot double-book a teacher or a room, waiting lists with timed seat offers, and make-up class credits, with admin and teacher roles.",
    type: "Web application",
    status: "Browser demo",
    technologies: ["C#", "ASP.NET Core", "Blazor", "EF Core", "PostgreSQL"],
    github: "https://github.com/guangyou0716/tuisyen",
    demo: "https://tuisyen-demo.guangyou.workers.dev",
    featured: true,
    overview: "Web system for a Malaysian tuition centre (\"pusat tuisyen\"). The timetable refuses a class when the same teacher or room is booked at an overlapping time on a shared date, checked in the shared rules and again by PostgreSQL exclusion constraints, so two staff saving at once cannot both win. A full class keeps a waiting list: a freed seat goes to the first student as a timed offer. Teachers mark attendance on a tablet; an absence earns a make-up credit that the front desk books into a same-course session with a free seat. The online demo is a browser-only build: Blazor WebAssembly runs the same rule code against made-up data kept in the visitor's browser, with no server or database. Sign in with admin, aina or boon, password demo-tuisyen.",
    built: [
      "Weekly timetable grid and a class form with a live clash check",
      "Students and guardians, enrolment with a waiting list and timed offers",
      "Attendance per session and make-up credits that are spent at most once",
      "Staff sign-in with admin and teacher roles, guessing limits and antiforgery",
    ],
    architecture: [".NET 10 + ASP.NET Core minimal APIs", "EF Core 10 + PostgreSQL 17", "Blazor (server and WebAssembly)", "Browser-only demo on Cloudflare"],
  },
  {
    slug: "myinvois-recon",
    title: "MyInvois Recon",
    description: "Offline TypeScript CLI that compares a sales or purchase ledger CSV with a MyInvois document list and reports invoices where the two disagree. It makes no network calls and needs no credentials.",
    type: "Command-line tool",
    status: "Public repository",
    technologies: ["TypeScript", "Node.js"],
    github: "https://github.com/guangyou0716/myinvois-recon",
    featured: true,
    overview: "Offline month-end check for Malaysian e-Invoicing. It compares a sales ledger export with a MyInvois document list, or a purchase ledger with supplier e-Invoices you received, and lists every invoice where the two disagree. Optional extras include a per-month summary of ledger vs Valid e-Invoice totals. It reads two local CSV files, never calls the MyInvois API, needs no credentials, and has no runtime dependencies.",
    built: [
      "Sales ledger vs MyInvois document comparison",
      "Purchase (AP) ledger direction",
      "Per-month totals and Markdown or CSV reports",
    ],
    architecture: ["TypeScript", "Node 20+", "Offline CSV"],
  },
  {
    slug: "codex-board", title: "codex-board", description: "React and TypeScript dashboard with a task board, repository management, Codex thread controls and usage monitoring.", type: "Developer tooling", status: "Public repository", technologies: ["React", "TypeScript"], github: "https://github.com/guangyou0716/codex-board", featured: true,
    overview: "React and TypeScript dashboard with a task board, repository management, Codex thread controls and usage monitoring.", built: ["Coding tasks", "Repository context", "Codex threads"], architecture: ["TypeScript", "Developer workflow", "Codex"],
    caseStudy: codexBoardCaseStudy,
  },
  {
    slug: "personal-resume-portfolio-website", title: "personal-resume-portfolio-website", description: "React portfolio and printable resume with an authenticated profile editor and persistent profile data in Cloudflare D1.", type: "Web portfolio", status: "Live site", technologies: ["TypeScript", "React", "Cloudflare"], github: "https://github.com/guangyou0716/personal-resume-portfolio-website", featured: true,
    overview: "React portfolio and printable resume with an authenticated profile editor and persistent profile data in Cloudflare D1.", built: ["Portfolio homepage", "Quick resume", "Editable profile content"], architecture: ["React", "Vite / vinext", "Cloudflare"],
  },
  {
    slug: "codex-workflow-toolkit", title: "codex-workflow-toolkit", description: "Repository workflow skills for delegation, chat handoffs and maintaining repository maps, distributed as a Codex plugin.", type: "Codex plugin", status: "Public repository", technologies: ["GitHub", "Codex"], github: "https://github.com/guangyou0716/codex-workflow-toolkit", featured: true,
    overview: "Repository workflow skills for delegation, chat handoffs and maintaining repository maps, distributed as a Codex plugin.", built: ["Repository workflow skills", "Handoff support", "Upstream skill setup"], architecture: ["Codex plugin", "Markdown skills", "GitHub"],
  },
  {
    slug: "twofold", title: "TwoFold", description: "A real-time couple companion app for reminders, shared budgeting, memories, and connection.", type: "Mobile app", status: "Public repository", technologies: ["React Native", "Expo", "Firebase", "TypeScript"], github: "https://github.com/guangyou0716/TwoFold", featured: false,
    overview: "A real-time couple companion app for reminders, shared budgeting, memories, and connection.", built: ["Shared reminders and chores", "Shared budget and savings goals", "Memory capsule and milestones", "Live partner nudges"], architecture: ["React Native / Expo", "Firebase", "TypeScript"],
  },
];

export const skillGroups: SkillGroup[] = [
  { label: "Languages & web", items: ["PHP", "C#", "Python", "HTML", "CSS"] },
  { label: "Frameworks & UI", items: [".NET Framework", ".NET Avalonia UI", "ASP.NET", "Bootstrap", "Flutter", "MudBlazor", ".NET MAUI", ".NET Blazor", "MVVM"] },
  { label: "Databases", items: ["PostgreSQL", "MySQL", "SQLite", "InfluxDB", "Microsoft SQL Server"] },
  { label: "Systems & protocols", items: ["Smart Metering", "DLMS", "MQTT", "M-Bus", "Modbus", "TCP", "IEC", "Computer Networking"] },
  { label: "Business integration", items: ["PayNet DuitNow", "LHDN MyInvois / MyTax", "Full-Stack Development"] },
  { label: "AI & automation", items: ["AI Agents", "Agentic Workflows"] },
  { label: "Tools & deployment", items: ["Grafana", "Docker", "WiX Toolset", "SQL Server Management Studio", "Visual Studio"] },
];

export const workStyle = [
  ["Understand the problem", "I prefer understanding the real workflow before writing code."],
  ["Build practical solutions", "I focus on solutions that can actually be maintained and used."],
  ["Automate repetitive work", "If something repeats often, I look for a reliable way to automate it."],
  ["Document important decisions", "I keep project knowledge understandable for future maintenance."],
  ["Use AI as an engineering tool", "I use AI to move faster while keeping implementation decisions reviewable."],
] as const;

export const education: EducationItem[] = [
  { qualification: "Bachelor’s degree (CGPA 3.72)", school: "Wawasan Open University (WOU)", field: "Computer Software Engineering", year: "Sep 2021 – Mar 2026", coursework: "" },
  { qualification: "Diploma of Education (CGPA 3.60)", school: "Synergy College", field: "Network and System Administration/Administrator", year: "Jan 2018 – Mar 2021", coursework: "" },
  { qualification: "SPM (1A, 7B, 1C, 1D)", school: "SMK Taman Perwira", field: "", year: "2013 – 2017", coursework: "" },
];
export const certifications: Array<{ name: string; issuer: string; date: string; link?: string }> = [];
export const githubWork = projects.filter((project) => project.featured && project.github).map((project) => ({
  name: project.title,
  description: project.description,
  github: project.github!,
  stack: project.technologies[0],
  stars: "",
}));
export const isPlaceholderContent = false;
