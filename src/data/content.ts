import type {
  StackCategory,
  LogEntry,
  Incident,
  EducationEntry,
  ConnectLink,
} from "./types";

export const CAREER_START = new Date("2023-06-01T00:00:00");

export const stack: StackCategory[] = [
  {
    name: "LANGUAGES",
    tags: ["Python", "Java", "JavaScript", "TypeScript", "SQL", "Bash"],
  },
  {
    name: "FRONTEND",
    tags: ["React.js", "Next.js", "HTML5", "CSS3", "TanStack Query"],
  },
  {
    name: "BACKEND",
    tags: ["Spring Boot", "REST APIs", "JWT", "JSON"],
  },
  {
    name: "DEVOPS / INFRA",
    tags: ["Docker", "Docker Compose", "Ubuntu Linux", "Git", "GitLab", "SLURM", "NFS"],
  },
  {
    name: "DATABASES",
    tags: ["MySQL", "PostgreSQL", "SQL Server"],
  },
  {
    name: "PLATFORMS",
    tags: ["Zoho Creator", "Zoho One", "Zoho Directory", "Zoho People API", "Redmine"],
  },
];

export const deploymentLog: LogEntry[] = [
  {
    timestamp: "[2026-02] → present",
    role: "Software Engineer",
    org: "Samgnya Technologies",
    bullets: [
      "Built Python automation for enterprise workflows and deployed containerized apps with Docker on Ubuntu Linux.",
      "Integrated ESSL biometric attendance with Zoho People, and shipped a Zoho Flow pipeline that routes tasks to 150+ employees.",
      "Administered GitLab, configured SSO across GitLab and Redmine, and authored the org's GitLab governance policy.",
      "Managed SQL Server, MySQL, and PostgreSQL; handled Linux administration, VM migration, and network troubleshooting.",
    ],
  },
  {
    timestamp: "[2023-06] → [2026-02]",
    role: "Project Engineer",
    org: "IITM Research Park",
    bullets: [
      "Built React.js applications and Spring Boot services for healthcare and fintech products.",
      "Diagnosed and recovered node failures on a GH200 SLURM cluster — see incidents below.",
      "Integrated third-party APIs and designed database schemas for production systems.",
      "Delivered an Ubuntu Landscape proof-of-concept and advised on WAF deployment architecture.",
    ],
  },
];

export const incidents: Incident[] = [
  {
    id: "INC-001",
    severity: "CRITICAL",
    title: "GH200 compute node unreachable",
    description:
      "A node on an NVIDIA GH200 (Grace Hopper) SLURM cluster dropped off the network entirely and stopped responding. Traced the failure across the networking and scheduler layers, restored the node to service, and brought a second drained node back into the active SLURM pool.",
    stack: ["Linux", "SLURM", "Networking", "GH200"],
    status: "RESOLVED",
  },
  {
    id: "INC-002",
    severity: "HIGH",
    title: "Manual task routing at scale",
    description:
      "150+ employees relied on manual handoffs with no routing logic between teams. Built an automated pipeline — Zoho Forms to Zoho Flow to Zoho Projects to Zoho Writer — resolving portal ID, owner ID, and date-format mismatches across the Zoho V1/V3 APIs along the way.",
    stack: ["Zoho Flow", "Deluge", "REST APIs"],
    status: "RESOLVED",
  },
  {
    id: "INC-003",
    severity: "MEDIUM",
    title: "No formal GitLab governance",
    description:
      "The org's GitLab instance had grown without a formal access or backup model. Authored an enterprise-grade governance policy covering infrastructure, access, repository management, security, and backup/disaster recovery.",
    stack: ["GitLab", "SSO", "Access Control"],
    status: "RESOLVED",
  },
];

export const education: EducationEntry[] = [
  { degree: "Master of Computer Applications", school: "University of Madras" },
  { degree: "Bachelor of Computer Applications", school: "Patrician College of Arts and Science" },
];

export const connectLinks: ConnectLink[] = [
  { key: "email", value: "gunak305@gmail.com", href: "mailto:gunak305@gmail.com", copyable: true },
  { key: "phone", value: "+91 6380305472" },
  {
    key: "linkedin",
    value: "linkedin.com/in/gunasekaran-k307",
    href: "https://linkedin.com/in/gunasekaran-k307",
  },
  { key: "github", value: "github.com/gvj23", href: "https://github.com/gvj23" },
];
