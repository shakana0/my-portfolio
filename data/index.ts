export type NavItem = { name: string; link: string };

export type HeroDiagramStep = { title: string; description: string };

export type Hero = {
  eyebrow: string;
  heading: string;
  description: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
  meta: string;
  diagramCaption: string;
  diagramSteps: HeroDiagramStep[];
};

export type WorkCase = {
  tag: string;
  title: string;
  description: string;
  bullets: string[];
  metricValue: string;
  metricCaption: string;
};

export type Principle = { number: string; title: string; description: string };

export type LabProject = {
  name: string;
  status: string;
  description: string;
  repoUrl: string;
};

export type ExperienceEntry = {
  period: string;
  role: string;
  org: string;
  officialTitle?: string;
  note?: string;
};

export type Contact = {
  heading: string;
  description: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  footerNote: string;
};

export const navItems: NavItem[] = [
  { name: "Work", link: "#work" },
  { name: "Lab", link: "#projects" },
  { name: "Experience", link: "#experience" },
  { name: "Contact", link: "#contact" },
];

export const hero: Hero = {
  eyebrow: "Cloud & Platform Engineer · Azure · Bicep · .NET",
  heading: "Secure, reusable foundations for teams building on Azure.",
  description:
    "I work between application teams and the central cloud team: getting workloads ready for Azure landing zones, bringing live infrastructure under Bicep and replacing manual deployments with CI/CD. I measure before I build, and verify in Azure, logs and code.",
  ctaPrimary: { label: "Selected work", href: "#work" },
  ctaSecondary: { label: "Get in touch", href: "#contact" },
  meta: "Stockholm · Swedish & English · Consultant at Martin & Servera · AZ-204",
  diagramCaption: "Fig. 00 — How I build",
  diagramSteps: [
    {
      title: "Landing zone & policy",
      description: "Know what will be blocked before the move",
    },
    {
      title: "Bicep modules",
      description: "Reusable, reviewed, verified with what-if",
    },
    {
      title: "CI/CD with OIDC",
      description: "No stored secrets, a human gate before prod",
    },
    {
      title: "Monitoring",
      description: "Close the loop so failures can't hide",
    },
  ],
};

export const selectedWork: WorkCase[] = [
  {
    tag: "CASE 01 · CAF / LANDING ZONE",
    title: "Landing-zone readiness",
    description:
      "Preparing our team's move into a new Corp landing zone. I led the team's gap analysis and network design, working with the central cloud team.",
    bullets: [
      "Resource Graph baseline against the landing zone's Deny policies",
      "Reusable Bicep modules for subnets, NSGs and an internal Container Apps environment",
    ],
    metricValue: "Before, not after",
    metricCaption: "Blockers found before the move. Now shared with the cloud team.",
  },
  {
    tag: "CASE 02 · FRONT DOOR / WAF",
    title: "WAF as code on shared infrastructure",
    description:
      "Mapped WAF coverage across shared Front Door profiles and brought live configuration under Bicep.",
    bullets: [
      "Bicep owns only what it should; everything else is referenced as existing",
      "Deploy scope chosen from each pipeline identity's actual RBAC",
    ],
    metricValue: "what-if: NoChange",
    metricCaption: "Live config codified with zero drift, gated prod deploys.",
  },
  {
    tag: "CASE 03 · DATA FACTORY / CI/CD",
    title: "From manual changes to CI/CD",
    description:
      "Led independently: three ADF environments moved to one GitHub Actions pipeline with OIDC and managed identity.",
    bullets: [
      "Parameterised, version-controlled deployments",
      "Every fix verified at row level, not by a green status",
    ],
    metricValue: "7 min cutover",
    metricCaption: "Production switch with no data loss and no duplicates.",
  },
];

export const principles: Principle[] = [
  {
    number: "— 01",
    title: "Measure before building",
    description: "Telemetry, SQL and Resource Graph first. Guesses don't go to prod.",
  },
  {
    number: "— 02",
    title: "Verification is the acceptance criterion",
    description: "what-if results and row counts, not a green checkmark.",
  },
  {
    number: "— 03",
    title: "Least privilege by default",
    description: "OIDC over secrets, scoped identities, a human gate before prod.",
  },
  {
    number: "— 04",
    title: "Close the loop",
    description: "Alerts that would have caught it, and docs so the next team doesn't relearn it.",
  },
];

export const lab: LabProject[] = [
  {
    name: "Enterprise Guardrail Platform",
    status: "IN PROGRESS",
    description:
      "Subscription-scoped Bicep with hub and spoke networks, Azure Policy guardrails and budgets. Next: AKS with Workload Identity and a what-if gated pipeline.",
    repoUrl: "https://github.com/shakana0/enterprise-guardrail-platform",
  },
  {
    name: "FinSolve IDP",
    status: "IN PROGRESS",
    description:
      "Event-driven document pipeline: Event Grid, Service Bus topics with filters, Functions and Cosmos DB serverless. Next: content-based idempotency and dead-letter handling.",
    repoUrl: "https://github.com/shakana0/FinSolve.IDP",
  },
  {
    name: "Product Catalog API",
    status: "RE-TESTING",
    description:
      "Measuring API optimisations with k6: pagination, indexing, APIM caching. Re-running the tests one change at a time in the same environment.",
    repoUrl: "https://github.com/shakana0/ProductCatalogAPI",
  },
];

export const certifications =
  "Azure Developer Associate (AZ-204) · Azure Fundamentals (AZ-900) · Azure AI Fundamentals (AI-900) · GitHub Copilot";

export const learning =
  "Azure networking, security and the Cloud Adoption Framework / Azure Landing Zones";

export const experience: ExperienceEntry[] = [
  {
    period: "May 2026 – present",
    role: "Azure platform, security & IaC",
    org: "Martin & Servera · consultant via SALT",
    officialTitle: "Full Stack Developer",
  },
  {
    period: "Oct 2025 – Jan 2026",
    role: "Full Stack C#/.NET program",
    org: "SALT",
    note: "Tech lead for a team of 10 in the final project",
  },
  {
    period: "Aug 2023 – May 2025",
    role: "Software Engineer",
    org: "Avanade Sweden",
    note: ".NET 8 APIs with Clean Architecture, Key Vault and Application Insights",
  },
  {
    period: "2022 – 2023",
    role: "Frontend internships",
    org: "SJ · Gibon",
  },
];

export const contact: Contact = {
  heading: "Let's talk about platform work.",
  description:
    "Landing zones, infrastructure as code, CI/CD or a security baseline. I'm happy to hear what you're building. CV available on request.",
  email: "shakanajamal3@gmail.com",
  linkedinUrl: "https://linkedin.com/in/shakana-jamal",
  githubUrl: "https://github.com/shakana0",
  footerNote: "© 2026 Shakana Jamal Moalin · Stockholm",
};
