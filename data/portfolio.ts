export const profile = {
  name: "Fajar Raihan",
  handle: "fjrrhn",
  headline:
    "Building useful software with a hands-on understanding of technology.",
  intro:
    "I’m an aspiring software developer with a foundation in computer networking, hardware, and manufacturing operations. I enjoy turning practical problems into simple, reliable digital tools.",
  email: "fajarrehan023@gmail.com",
  github: "https://github.com/fajarrhnn",
  linkedin: "https://linkedin.com/in/fajarrhn",
};

export const skills = [
  {
    group: "Frontend",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    group: "Backend & data",
    items: ["Node.js", "REST API fundamentals", "Supabase", "PostgreSQL"],
  },
  {
    group: "Tools",
    items: ["Git & GitHub", "VS Code", "Figma", "Windows", "Linux"],
  },
  {
    group: "IT foundations",
    items: [
      "PC assembly",
      "Windows deployment",
      "BIOS configuration",
      "Hardware diagnostics",
      "LAN fundamentals",
    ],
  },
];

export const projects = [
  {
    number: "01",
    slug: "mecommerce",
    name: "Mecommerce",
    type: "Personal project",
    description:
      "An evolving marketplace application focused on learning full-stack development, authentication, product data, and the foundations of an ecommerce workflow.",
    contribution:
      "Working across the application structure, authentication flow, database integration, and reusable interface components.",
    stack: ["Next.js", "TypeScript", "Supabase", "Better Auth", "Tailwind CSS"],
    note: "Development project",
  },
  {
    number: "02",
    slug: "production-workflow-tracker",
    name: "Production Workflow Tracker",
    type: "Internal workflow concept",
    description:
      "A production status tracking concept for following units through assembly, burn-in, quality control, repair, and packing.",
    contribution:
      "Designed the workflow model around unit status, role-based operations, and production visibility.",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    note: "Internal / prototype context",
  },
  {
    number: "03",
    slug: "qc-tools",
    name: "QC Tools",
    type: "Windows utility",
    description:
      "A desktop utility concept for supporting hardware and functional checks, including device information, audio, display, and camera tests.",
    contribution:
      "Worked on the Windows application workflow and practical test utilities for technician use.",
    stack: [".NET", "C#", "WinUI 3", "Windows"],
    note: "Technician-focused utility",
  },
  {
    number: "04",
    slug: "techos-winpe",
    name: "TechOS WinPE",
    type: "Learning / system utility",
    description:
      "A portable Windows PE environment explored for technician workflows, storage detection, diagnostics, and field troubleshooting.",
    contribution:
      "Built and tested command-line utilities and bootable environment workflows.",
    stack: ["Windows ADK", "WinPE", "Batch", "PowerShell"],
    note: "Learning project",
  },
];

export const experience = [
  {
    period: "Jan 2026 — Present",
    role: "Inject Staff",
    organization: "Computer manufacturing",
    description:
      "Configure product firmware and system identity tasks, including SMBIOS editing, license-key injection, and BIOS setup according to production requirements.",
  },
  {
    period: "Mar 2025 — Dec 2025",
    role: "Quality Control Staff",
    organization: "Computer manufacturing",
    description:
      "Performed functional and specification checks on desktop PCs, mini PCs, servers, and AIO products, including connectivity, display, audio, operating system, and driver verification.",
  },
  {
    period: "Nov 2024 — Mar 2025",
    role: "Assembly Staff",
    organization: "Computer manufacturing",
    description:
      "Assembled desktop PCs, mini PCs, servers, and AIO systems; handled component installation, cable routing, production scanning, and aging-test sampling.",
  },
];

export const education = [
  {
    period: "2026 — Present",
    program: "S1 Sistem Informasi",
    institution: "Undergraduate studies",
  },
  {
    period: "2021 — 2024",
    program: "Teknik Komputer dan Jaringan",
    institution: "Vocational high school",
  },
];

export const articles = [
  {
    number: "01",
    slug: "reusable-active-link-nextjs-app-router",
    date: "October 1, 2025",
    category: "Next.js",
    title:
      "How to Create a Reusable Active Link Component in Next.js App Router",
    description:
      "A practical walkthrough of building navigation that can identify and highlight the active route in a Next.js application.",
    status: "Article entry from the original portfolio",
  },
];
