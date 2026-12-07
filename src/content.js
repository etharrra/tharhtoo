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
    /## Professional Experience\s+([\s\S]*?)(?=\n## [^\n]+|$)/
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
    { label: "WEBSITE", href: "https://www.myskinrecipes.com/shop" },
  ],
};

const weddingInvitationProject = {
  id: "th-ynd-wedding-invitation",
  title: "Thar & Ynd Wedding Invitation",
  category: "Personal projects",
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
    "PHP, Laravel, Python, FastAPI, MySQL, PostgreSQL, Redis, Docker, AWS, Azure deployment configuration, CI/CD",
  ProHR:
    "Laravel, PHP, Blade, jQuery, MySQL, Redis, GitHub Actions, AWS Lightsail",
  "Pixels Magic Asia":
    "PHP, JavaScript, Node.js, Laravel, Yii, Strapi, Next.js, AWS EC2, EBS, Lambda, API Gateway, IAM, shell scripting",
  MySkinRecipes:
    "PrestaShop, Laravel, Roach PHP, PHP, MySQL, Redis, Symfony, TypeScript",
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

export const experienceProjects = {
  "High Ground": [
    { id: featuredProjectIds.signatureFitout, label: "Signature Fitout" },
    { id: featuredProjectIds.streamingServiceBackend, label: "Korean Meditech Streaming Platform" },
    { id: featuredProjectIds.ipadAnalyticsCms, label: "US Pharmacy Analytics CMS" },
  ],
  ProHR: [{ id: "prohr-admin-multi-tenant-hr-management-platform", label: "ProHR Admin" }],
  MySkinRecipes: [{ id: "myskinrecipes-migration", label: "MySkinRecipes E-commerce Platform" }],
};

export const signatureFitoutCaseStudy = {
  problem: "Fitout estimators need to turn specifications and drawings into a priced scope and a quotation. Each quote line must be reviewable against the original documents and its cost basis.",
  workflow: ["Ingest documents", "Extract scope and quantities", "Calculate prices", "Validate quote lines", "Review and approve"],
};

export const projectLedger = [
	{
		id: featuredProjectIds.signatureFitout,
		client: "Signature Fitout",
		title: "AI-Assisted Fitout Estimation",
		summary:
			"Document ingestion, agent workflow checkpoints, source-grounded scope extraction, pricing, and quotation delivery.",
		outcome: "Made complex fitout estimation more traceable, reviewable, and resilient.",
		stack: "Laravel / Livewire / Python / FastAPI / PostgreSQL",
		highlights: ["agent workflow", "source evidence", "quotation delivery"],
		tone: "bronze"
	},
	{
		id: featuredProjectIds.streamingServiceBackend,
		client: "Korean Meditech",
		title: "Streaming Service Backend",
		summary:
			"Laravel system-of-record and API layer for real-time host-client streaming, device validation, and analytics.",
		outcome: "Connected CRM, B2C apps, and Raspberry Pi devices through scalable APIs and live sync.",
		stack: "Laravel / MySQL / Redis / MQTT / SSE / Stripe",
		highlights: ["host-client streaming", "device validation", "analytics"],
		tone: "slate"
	},
	{
		id: featuredProjectIds.scalableCsvIngestion,
		client: "Data Engineering",
		title: "Scalable CSV Ingestion",
		summary: "Direct S3 uploads, SQS notifications, and queued MySQL writes with live progress updates.",
		outcome: "Designed to support imports with more than one million records.",
		stack: "Laravel / MySQL / Redis / AWS S3 / Amazon SQS",
		highlights: ["batched jobs", "upload tracking", "live progress"],
		tone: "slate"
	},
	{
		id: featuredProjectIds.aidely,
		client: "Aidely",
		title: "Receipt Scanner SaaS",
		summary:
			"OCR and AI receipt parsing with Google Drive, Google Sheets, usage limits, duplicate detection, and Stripe billing.",
		outcome: "Connected document extraction to organized records and dependable SaaS operations.",
		stack: "Next.js / TypeScript / Prisma / Google APIs / Stripe",
		highlights: ["OCR and AI", "Google integrations", "billing workflows"],
		tone: "bronze"
	}
];

const email = "tharhtoo.developer@gmail.com";
const phone = "+66 64 746 8125";

export const portfolioContent = {
  pageTitle: "Thar Htoo | Sr. Software Engineer",
  description: "Thar Htoo is a Sr. Software Engineer in Bangkok with 6+ years of experience in full-stack development, backend systems, AI integration, and cloud delivery.",
  cv: { label: "Download CV", href: "/thar-htoo-cv.pdf" },
  hero: {
    name: "Thar Htoo",
    role: "Sr. Software Engineer",
    kicker: "Sr. Software Engineer / 6+ years of experience",
    lead: "I build full-stack applications, backend systems, and production APIs.",
    stack: ["PHP", "Laravel", "Python", "FastAPI", "Node.js", "PostgreSQL", "AWS"],
    intro: "I deliver production software for international clients, from system architecture and development through deployment and operations.",
    meta: ["Bangkok, Thailand", "Open to opportunities"],
  },
  highlights: [
    ["6+", "Years of experience"],
    ["1M+", "Records supported by the CSV ingestion pipeline"],
    ["3", "Developers led at ProHR"],
    ["Global", "Enterprise client experience"],
  ],
  about: {
    heading: "From system design to production.",
    paragraphs: [
      "I’m a Sr. Software Engineer with 6+ years of experience delivering production software.",
      "I build REST APIs, background jobs, data pipelines, and AI integrations. I also deliver full-stack features, automate tests and deployments, and support software in production.",
      "My international client work includes CMS projects for Qeelin and Shiseido, real-time streaming for a Korean meditech company, and analytics for a US pharmacy company.",
    ],
    dossier: [
      ["Backend", "PHP, Laravel, Python, FastAPI, Node.js, Go"],
      ["Frontend & data", "React, Next.js, PostgreSQL, MySQL, Redis"],
      ["Cloud delivery", "AWS, Docker, CI/CD. Hands-on Azure deployment configuration."],
      ["Languages", "English C2 · Japanese JLPT N4"],
    ],
    education: [
      { school: "University of West Yangon", meta: "Bachelor of Arts in English / 2015–2019" },
      { school: "KMD Institute", meta: "Diploma in Web Development / 2019" },
    ],
    certifications: [
      { label: "SQL (Advanced) · HackerRank", href: "https://www.hackerrank.com/certificates/88b934b9eacd" },
      { label: "JavaScript Algorithms and Data Structures · freeCodeCamp", href: "https://www.freecodecamp.org/certification/fcc210b3c7c-347b-4a64-9a9b-0b40d6f05d21/javascript-algorithms-and-data-structures" },
      { label: "Back End Development and APIs · freeCodeCamp", href: "https://www.freecodecamp.org/certification/fcc210b3c7c-347b-4a64-9a9b-0b40d6f05d21/back-end-development-and-apis" },
    ],
  },
  skillsHeading: "A full-stack toolkit with real production range.",
  skillsOverview: [
    ["languages", "JavaScript, TypeScript, PHP, Python, Go, SQL"],
    ["frameworks", "React, Next.js, Laravel, FastAPI, Node.js"],
    ["data", "PostgreSQL, MySQL, Redis, MongoDB"],
    ["ops", "AWS, Azure, Docker, CI/CD"],
  ],
  skills: [
    ["Full-Stack Development", "PHP, Laravel, Python, FastAPI, Node.js, Go, REST APIs, GraphQL, React, Next.js, TypeScript, Livewire, Tailwind CSS, Filament"],
    ["Data & System Architecture", "MySQL, PostgreSQL, Redis, MongoDB, SQL optimization, data ingestion, asynchronous processing, queues, WebSockets, SSE, MQTT, event-driven workflows"],
    ["AI Integration", "Agentic AI workflows, LLM integration, structured outputs, OCR, OpenRouter, Groq"],
    ["Cloud, DevOps & Testing", "AWS, Azure deployment configuration, Docker, Linux, CI/CD with GitHub Actions, Bitbucket Pipelines, and GitLab, automated testing with PHPUnit and PestPHP, code reviews, Agile, Scrum"],
  ],
  contact: {
    heading: "Building something complex? Let’s make it practical.",
    closing: "I’m exploring software engineering opportunities in Thailand, Singapore, and international remote teams.",
    location: "Bangkok, Thailand",
    links: [
      { label: email, href: `mailto:${email}` },
      { label: phone, href: `tel:${phone.replaceAll(" ", "")}` },
      { label: "LinkedIn", href: "https://linkedin.com/in/etharrra" },
      { label: "GitHub", href: "https://github.com/etharrra" },
    ],
  },
};
