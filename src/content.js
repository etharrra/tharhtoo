import resumeMarkdown from "../my_resume.md?raw";

function stripMarkdown(value) {
  return value
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\[(.*?)\]\((.*?)\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function extractProjectField(block, label) {
  const escapedLabel = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(
    `\\*\\*${escapedLabel}\\*\\*:\\s*([\\s\\S]*?)(?=\\n\\*\\*[A-Za-z][^\\n]*\\*\\*:|\\n\\[|$)`,
    "i"
  );
  const match = block.match(regex);

  return match ? stripMarkdown(match[1]) : "";
}

function splitIntoResponsibilities(value) {
  return value
    .split(/(?<=[.!?])\s+(?=[A-Z])/)
    .map((item) => item.trim())
    .filter(Boolean);
}

// ponytail: keep simple slug; knownIds only for stable backwards compat
function createProjectId(title, fallbackIndex) {
  const knownIds = {
    "Signature Fitout — AI-Assisted Fitout Estimation and Quotation Platform": "signature-fitout-ai-quotation-platform",
    "Streaming Service Backend for Korean Meditech Company": "streaming-service-backend",
    "Aidely (Receipt Scanner SaaS)": "aidely-receipt-scanner-saas",
    "Scalable CSV Ingestion and Processing Platform": "scalable-csv-ingestion-and-processing-platform",
    "iPad Analytics CMS for US Pharmacy Company": "ipad-analytics-cms",
    "MySkinRecipes E-commerce Platform Migration": "myskinrecipes-migration",
  };
  if (knownIds[title]) return knownIds[title];
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return slug || `project-${fallbackIndex + 1}`;
}

function parseResumeProjects(markdown) {
  const projectsSectionMatch = markdown.match(
    /## Projects\s+([\s\S]*?)(?=\n## [^\n]+|$)/
  );

  if (!projectsSectionMatch) {
    return [];
  }

  return projectsSectionMatch[1]
    .split(/\n### /)
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry, index) => {
      const normalizedEntry = entry.startsWith("### ")
        ? entry.slice(4)
        : entry;
      const [rawTitleLine, ...rest] = normalizedEntry.split("\n");
      const block = rest.join("\n").trim();
      const roleText =
        extractProjectField(block, "My Role") ||
        extractProjectField(block, "Responsibilities");
      const bulletResponsibilities = extractBulletItems(block);

      return {
        id: createProjectId(stripMarkdown(rawTitleLine), index),
        number: String(index + 1).padStart(2, "0"),
        title: stripMarkdown(rawTitleLine),
        objective: extractProjectField(block, "Objective"),
        responsibilities: bulletResponsibilities.length
          ? bulletResponsibilities
          : splitIntoResponsibilities(roleText),
        technologies: extractProjectField(block, "Technologies"),
      };
    })
    .filter((project) => project.title && project.objective);
}

function splitExperienceEntries(markdown) {
  const sectionMatch = markdown.match(
    /## Professional Experiences\s+([\s\S]*?)(?=\n## [^\n]+|$)/
  );

  if (!sectionMatch) {
    return [];
  }

  return sectionMatch[1]
    .split(/\n### /)
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => (entry.startsWith("### ") ? entry.slice(4) : entry));
}

function extractBulletItems(block) {
  return block
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("* "))
    .map((line) => stripMarkdown(line.replace(/^\*\s+/, "")));
}

function extractRoleTitle(rawTitle) {
  const match = rawTitle.match(/^(.*?)\s+at\s+/i);
  return match ? stripMarkdown(match[1]) : stripMarkdown(rawTitle);
}

function extractCompany(rawTitle) {
  const match = rawTitle.match(/\s+at\s+(.*)$/i);
  const company = match ? stripMarkdown(match[1]) : stripMarkdown(rawTitle);
  return company === "ProHR Admin" ? "ProHR" : company;
}

function summarizeTools(responsibilities) {
  const joined = responsibilities.join(" ");
  const toolMatches = joined.match(/\b(Laravel|Filament|Node\.js|PHP|JavaScript|MySQL|Redis|AWS|Bitbucket|Jira|Taiga|PrestaShop|Roach PHP|Google App Script|Excel VBA|Shell scripting|Debian)\b/gi) ?? [];
  const uniqueTools = [...new Set(toolMatches.map((item) => item.trim()))];
  return uniqueTools.join(", ");
}

function parseResumeExperience(markdown) {
  return splitExperienceEntries(markdown).map((entry, index) => {
    const lines = entry.split("\n").map((line) => line.trim()).filter(Boolean);
    const rawTitle = lines[0] ?? "";
    const periodLines = [];
    for (let i = 1; i < lines.length; i++) {
      if (lines[i].startsWith("*")) break;
      periodLines.push(lines[i]);
    }
    const period = periodLines.join(" / ") || lines[1] || "";
    const responsibilities = extractBulletItems(entry);
    const summary = responsibilities[0] ?? "";

    return {
      number: String(index + 1).padStart(2, "0"),
      company: extractCompany(rawTitle),
      role: extractRoleTitle(rawTitle),
      period: stripMarkdown(period),
      summary,
      meta: stripMarkdown(period),
      overview: summary,
      responsibilities,
      tools: summarizeTools(responsibilities) || "Backend development, collaboration, delivery",
      mobileIndexMeta: `${extractRoleTitle(rawTitle)} | ${stripMarkdown(period)}`,
    };
  });
}

const projectLinks = {
  "Aidely (Receipt Scanner SaaS)": [
    { label: "WEBSITE", href: "https://www.aidely.app/" },
  ],
  "Scalable CSV Ingestion and Processing Platform": [
    { label: "GITHUB REPOSITORY", href: "https://github.com/etharrra/csv-upload" },
  ],
  "MySkinRecipes E-commerce Platform Migration": [
    { label: "WEBSITE", href: "http://www.myskinrecipes.com/shop" },
  ],
};

const weddingInvitationProject = {
  id: "th-ynd-wedding-invitation",
  number: "08",
  title: "Thar & Ynd Wedding Invitation",
  objective:
    "Create a personal wedding invitation website that brings together a distinctive visual identity and a complete digital invitation experience.",
  responsibilities: [
    "Designed every visual detail independently, including the color palette, typography, photo direction, layout, and overall visual identity.",
    "Owned the project from initial concept and creative production through frontend coding and implementation.",
    "Built and deployed the responsive invitation website as a complete personal project."
  ],
  technologies: "Visual design, typography, photography, frontend development, responsive implementation, Netlify",
  links: [
    { label: "LIVE WEBSITE", href: "https://tharandyuforever.netlify.app/" },
    { label: "GITHUB REPOSITORY", href: "https://github.com/etharrra/th-ynd-wedding" }
  ]
};

export const resumeProjectDetails = [
  ...parseResumeProjects(resumeMarkdown).map((project) => ({
    ...project,
    links: projectLinks[project.title] ?? [],
  })),
  weddingInvitationProject,
];
export const resumeExperienceDetails = parseResumeExperience(resumeMarkdown);
export const experienceDetailContext = {
  "High Ground":
    "Projects: Signature Fitout AI-assisted estimation and quotation platform; Korean Meditech streaming backend; iPad Analytics CMS for a US pharmacy company. Tools: Laravel, Filament, Livewire, PHP, Python, FastAPI, MySQL, PostgreSQL, Redis, AWS, Bitbucket Pipelines.",
  ProHR:
    "Project: ProHR Admin panel. Tools: Laravel, PHP, Blade, jQuery, MySQL, Redis, GitHub Actions, AWS Lightsail.",
  "Pixels Magic Asia":
    "Client CMS projects for Qeelin, Shiseido, Serge Lutens, Issey Miyake, and Narciso Rodriguez. Tools: PHP, JavaScript, Node.js, Laravel, Yii, Strapi, Next.js, AWS EC2, EBS, Lambda, API Gateway, IAM, Shell scripting.",
  MySkinRecipes:
    "Project: MySkinRecipes e-commerce platform. Tools: PrestaShop, Laravel, Roach PHP, PHP, MySQL, Redis, Symfony, TypeScript.",
};
export const experienceCompanyLinks = {
  "High Ground": "https://highground.life/",
  ProHR: "https://prohrapp.com/",
  "Pixels Magic Asia": "https://www.pixelsmagic.com/",
  MySkinRecipes: "https://myskinrecipes.com/",
};
export const featuredProjectIds = {
	signatureFitout: "signature-fitout-ai-quotation-platform",
	streamingServiceBackend: "streaming-service-backend",
	aidely: "aidely-receipt-scanner-saas",
	scalableCsvIngestion: "scalable-csv-ingestion-and-processing-platform",
	ipadAnalyticsCms: "ipad-analytics-cms",
};
export const portfolioContent = {
  hero: {
    name: "Thar Htoo",
    role: "Backend Developer",
    lead: "I build production APIs, data-intensive workflows, and business applications with Laravel, Node.js, Python, FastAPI, Go, and AWS.",
    mobileLead: "Production APIs, AI-assisted workflows, integrations, and data-heavy systems that stay practical as products grow.",
    intro:
      "Backend developer with 5+ years of experience designing and delivering production APIs, data-intensive workflows, and business applications. Primarily backend-focused, with the ability to deliver frontend work with React/Next.js and AI-assisted tooling when projects require it.",
    meta: ["Bangkok, Thailand", "5+ years"],
    links: [
      { label: "Email", href: "mailto:iterdare.2977@gmail.com" },
      { label: "GitHub", href: "https://github.com/etharrra" },
      { label: "LinkedIn", href: "https://linkedin.com/in/etharrra" }
    ]
  },
	projects: [
	    {
	      title: "Signature Fitout — AI-Assisted Fitout Estimation and Quotation Platform",
	      mission: "Coordinate document analysis, scope extraction, quantity calculation, pricing, validation, and quotation drafting for fitout projects.",
	      role: "Improved the multi-stage workflow, page-aware ingestion, Livewire agent workspace, chat UI, audit views, currency handling, and human-in-the-loop clarification gates.",
	      stack: ["Laravel 13", "Livewire 4", "Python", "FastAPI", "PostgreSQL", "OpenRouter"],
	      highlights: ["agent workflow", "source-grounded ingestion", "quotation delivery"]
	    },
	    {
	      title: "Streaming Service Backend for Korean Meditech Company",
      mission:
        "Build the Laravel system-of-record and API layer for a large real-time meditech streaming platform.",
      role:
        "Designed the Laravel backend, versioned REST APIs, domain models, Filament administration, live connection data, billing, and device workflows.",
      stack: ["Laravel 12", "PHP 8.2", "MySQL", "Redis", "MQTT", "SSE"],
      highlights: [
        "Designed authentication and validation flows for host and client devices.",
        "Tracked connection sessions, streaming durations, and organization-level analytics.",
        "Built APIs consumed by multiple client apps and the streaming server."
      ]
    },
	    {
	      title: "Aidely (Receipt Scanner SaaS)",
	      mission: "Build a receipt-scanning SaaS that uses OCR and AI to extract structured receipt data, store images in Google Drive, and write organized records to Google Sheets.",
	      role: "Owned Google OAuth, Drive and Sheets APIs, Cloud Vision OCR, Groq parsing with fallbacks, receipt history, duplicate detection, usage limits, billing, and deployment pipelines.",
	      stack: ["Next.js 16", "TypeScript", "Prisma", "MySQL", "Google APIs", "Stripe"],
	      highlights: ["OCR and AI parsing", "Google integrations", "billing workflows"]
	    },
	    {
      title: "iPad Analytics CMS for US Pharmacy Company",
      mission:
        "Build a Laravel Filament CMS and analytics backend for a data-heavy internal iPad application.",
      role:
        "Designed the Filament portal, relational models, authenticated REST APIs, validated CSV/XLSX workflows, chart endpoints, synchronization jobs, and automated tests.",
      stack: ["Laravel 12", "Filament 3", "MySQL", "Redis", "Maatwebsite Excel", "Pest"],
      highlights: [
        "Built chunked CSV and Excel imports with validation, staged processing, and job queues.",
        "Implemented optimized SQL-backed chart endpoints for the iPad app.",
        "Added file tracking, user notifications, and reusable import/export components."
      ]
    },
  ],
  about: {
    paragraphs: [
      "I enjoy building systems that sit behind the product surface: production APIs, ingestion pipelines, scheduled jobs, admin backends, reporting flows, deployment paths, and operational scripts.",
      "My best work usually lives where product needs meet technical constraints, especially when the system has to stay reliable under growth, changing requirements, and messy real-world data."
    ],
    careAbout: [
      "Clarity in system design",
      "Reliable background processing",
      "Maintainable APIs",
      "Practical delivery with teams"
    ]
  },
  experience: parseResumeExperience(resumeMarkdown),
  skills: [
    {
      group: "Backend Systems",
      items: ["Laravel", "Node.js", "PHP", "Python", "FastAPI", "Go", "REST APIs", "GraphQL", "WebSockets"]
    },
    {
      group: "Data and Infrastructure",
      items: ["MySQL", "Redis", "PostgreSQL", "MongoDB", "AWS", "Stripe", "Google APIs", "Cron", "Queues"]
    },
    {
      group: "Delivery and Quality",
      items: ["PHPUnit", "Pest", "CI/CD", "Code Reviews", "Agile/Scrum", "Automation"]
    }
  ],
  contact: {
    closing:
      "If you're building a backend-heavy product and need someone who can make complex systems practical, I'd be glad to talk.",
    location: "Bangkok, Thailand",
    email: "iterdare.2977@gmail.com",
    github: "https://github.com/etharrra",
    linkedin: "https://linkedin.com/in/etharrra"
  }
};
