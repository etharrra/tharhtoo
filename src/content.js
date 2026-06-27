const resumeHref = new URL("../my_resume.md", import.meta.url).href;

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
  experience: [
    {
      company: "High Ground",
      role: "Backend Developer",
      period: "June 2025 - Present",
      summary:
        "Build and maintain Laravel and Filament backends, admin panels, APIs, and testing workflows in a Scrum environment."
    },
    {
      company: "Pixels Magic Asia",
      role: "Backend Developer",
      period: "December 2023 - May 2025 (Full-time), June 2025 - Present (Part-time)",
      summary:
        "Delivered CMS platforms, automations, and AWS-hosted systems across client projects for global brands."
    },
    {
      company: "MySkinRecipes",
      role: "Web Developer",
      period: "February 2023 - December 2023",
      summary:
        "Built e-commerce modules, automation workflows, and performance and security improvements for a PrestaShop platform."
    },
    {
      company: "Brain Myanmar Co., Ltd",
      role: "Web Developer",
      period: "June 2020 - February 2023",
      summary:
        "Worked across PHP, JavaScript, Google App Script, and VBA to build features, documentation, and process improvements."
    }
  ],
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
