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
    "Streaming Service Backend for Korean Meditech Company": "streaming-service-backend",
    "iPad Analytics CMS for US Pharmacy Company": "ipad-analytics-cms",
    "MySkinRecipes E-commerce Platform Migration": "myskinrecipes-migration",
    "CSV Upload Project (1 Million Records)": "csv-upload-project",
    "CMS for the Broadcasting Corporation": "broadcasting-cms",
    "Automated Log Data Processing and Integration System": "log-processing-system",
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
  streamingServiceBackend: "streaming-service-backend",
  ipadAnalyticsCms: "ipad-analytics-cms",
  broadcastingCms: "broadcasting-cms",
};
export const portfolioContent = {
  hero: {
    name: "Thar Htoo",
    role: "Backend Developer",
    lead: "I build reliable systems for streaming, analytics, and data-heavy products with Laravel, Node.js, and AWS.",
    intro:
      "Backend-focused developer with 5+ years of experience building APIs, admin systems, ingestion pipelines, and real-time infrastructure. I care about systems that stay understandable as they grow.",
    meta: ["Bangkok, Thailand", "5+ years", "Laravel", "Node.js", "AWS"],
    links: [
      { label: "Email", href: "mailto:iterdare.2977@gmail.com" },
      { label: "GitHub", href: "https://github.com/etharrra" },
      { label: "LinkedIn", href: "https://linkedin.com/in/etharrra" },
      { label: "Resume", href: resumeHref }
    ]
  },
  projects: [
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
    {
      title: "CMS for the Broadcasting Corporation",
      mission:
        "Develop a secure CMS for content management, ZIP handling, and file publishing workflows.",
      role:
        "Built core backend capabilities including auth, file workflows, CLI support, and automation.",
      stack: ["Go", "Gin", "PostgreSQL", "JWT", "AWS S3"],
      highlights: [
        "Designed secure JWT-based access to the CMS.",
        "Implemented S3 upload and download workflows for ZIP assets.",
        "Automated publishing and maintenance tasks with cron and CLI tooling."
      ]
    }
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
      items: ["Laravel", "Node.js", "PHP", "REST APIs", "GraphQL", "WebSockets"]
    },
    {
      group: "Data and Infrastructure",
      items: ["MySQL", "Redis", "PostgreSQL", "MongoDB", "AWS", "Cron", "Queues"]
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
