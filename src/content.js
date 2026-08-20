import resumeMarkdown from "../my_resume.md?raw";

const resumeHref = new URL("../my_resume.md", import.meta.url).href;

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

function splitNarrative(value) {
  return value
    .split(/(?<=[.!?])\s+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function createProjectId(title, fallbackIndex) {
  const knownIds = {
    "Signature Fitout — AI-Assisted Fitout Estimation and Quotation Platform": "signature-fitout-ai-quotation-platform",
    "Streaming Service Backend for Korean Meditech Company": "streaming-service-backend",
    "Aidely (Receipt Scanner SaaS)": "aidely-receipt-scanner-saas",
    "Scalable CSV Ingestion and Processing Platform": "scalable-csv-ingestion-and-processing-platform",
    "iPad Analytics CMS for US Pharmacy Company": "ipad-analytics-cms",
    "MySkinRecipes E-commerce Platform Migration": "myskinrecipes-migration",
    "Web Scraping Project: Extracting Data from Multiple Websites": "web-scraping-project",
    "My Online Invitation Wedding Invitation": "wedding-invitation-site",
    "Generating JSON for the Irodori Website and App": "irodori-json-generator",
    "Souvenir Map of Japan": "souvenir-map-japan",
    "Japan 47 Prefectures Game: An Interactive Experience": "japan-47-prefectures-game",
  };
  const generatedId = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (knownIds[title]) {
    return knownIds[title];
  }

  if (generatedId) {
    return generatedId;
  }

  return `project-${fallbackIndex + 1}`;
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

      return {
        id: createProjectId(stripMarkdown(rawTitleLine), index),
        number: String(index + 1).padStart(2, "0"),
        title: stripMarkdown(rawTitleLine),
        objective: extractProjectField(block, "Objective"),
        responsibilities: splitIntoResponsibilities(roleText),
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
  return match ? stripMarkdown(match[1]) : stripMarkdown(rawTitle);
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
    const period = lines[1] ?? "";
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

export const resumeProjectDetails = parseResumeProjects(resumeMarkdown);
export const resumeExperienceDetails = parseResumeExperience(resumeMarkdown);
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
    lead: "I build production APIs, data-intensive workflows, and business applications with Laravel, Node.js, Python, Go, and AWS.",
    mobileLead: "Production APIs, AI-assisted workflows, integrations, and data-heavy systems that stay practical as products grow.",
    intro:
      "Backend developer with 5+ years of experience designing and delivering production APIs, data-intensive workflows, and business applications. I focus on maintainable systems, reliable integrations, and clear business outcomes.",
    meta: ["Bangkok, Thailand", "5+ years"],
    links: [
      { label: "Email", href: "mailto:iterdare.2977@gmail.com" },
      { label: "GitHub", href: "https://github.com/etharrra" },
      { label: "LinkedIn", href: "https://linkedin.com/in/etharrra" },
      { label: "Resume", href: resumeHref }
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
        "Build a scalable API backend for host-client streaming, device validation, and usage analytics.",
      role:
        "Designed the MVP, evolved the architecture from Laravel WebSockets to a dedicated MQTT-backed system, and owned the API and domain model design.",
      stack: ["Laravel 12", "PHP 8.2", "MySQL", "Redis", "MQTT", "SSE"],
      highlights: [
        "Designed authentication and validation flows for host and client devices.",
        "Tracked connection sessions, streaming durations, and organization-level analytics.",
        "Built APIs consumed by multiple client apps and the streaming server."
      ]
    },
	    {
	      title: "Aidely (Receipt Scanner SaaS)",
	      mission: "Build a receipt-scanning SaaS that combines OCR, AI parsing, Google Drive, and Google Sheets integrations.",
	      role: "Owned Google and Stripe integrations, receipt history, duplicate detection, usage limits, billing workflows, and deployment pipelines.",
	      stack: ["Next.js 16", "TypeScript", "Prisma", "MySQL", "Google APIs", "Stripe"],
	      highlights: ["OCR and AI parsing", "Google integrations", "billing workflows"]
	    },
	    {
      title: "iPad Analytics CMS for US Pharmacy Company",
      mission:
        "Build a Laravel Filament CMS and analytics backend for a data-heavy internal iPad application.",
      role:
        "Implemented import workflows, chart APIs, background jobs, and stakeholder-driven analytics features.",
      stack: ["Laravel 12", "Filament 3", "MySQL", "Redis", "Maatwebsite Excel", "Pest"],
      highlights: [
        "Built chunked CSV and Excel imports with validation, staged processing, and job queues.",
        "Implemented optimized SQL-backed chart endpoints for the iPad app.",
        "Added progress and error feedback through Filament and Laravel Reverb."
      ]
    },
  ],
  about: {
    paragraphs: [
      "I enjoy building systems that sit behind the product surface: APIs, ingestion pipelines, scheduled jobs, admin backends, and the operational logic that keeps everything coherent.",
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
