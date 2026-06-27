# Backend Specialist Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page React portfolio website for Thar Htoo that presents him as a backend specialist through an editorial, premium visual system and production-ready responsive frontend.

**Architecture:** Use a Vite React app with a small component tree rooted in `App.jsx`. Keep all portfolio copy in a dedicated content module, render each homepage section through focused presentational components, and centralize the editorial design system in one stylesheet so the UI remains coherent and easy to extend.

**Tech Stack:** React, Vite, HTML, CSS, JavaScript

---

## File Structure

### Files to Create

- `package.json`
  - Define React + Vite scripts and dependencies.
- `index.html`
  - Root HTML shell, SEO metadata, and Vite mount target.
- `src/main.jsx`
  - Boot React into the DOM.
- `src/App.jsx`
  - Compose the full single-page portfolio from section components.
- `src/content.js`
  - Store approved resume-derived content for hero, projects, about, experience, skills, and contact.
- `src/styles.css`
  - Editorial design tokens, layout system, responsive behavior, and motion.
- `src/components/HeroSection.jsx`
  - Render the hero, metadata rail, and primary links.
- `src/components/ProjectsSection.jsx`
  - Render featured project cards.
- `src/components/AboutSection.jsx`
  - Render personal narrative and “I care about” list.
- `src/components/ExperienceSection.jsx`
  - Render the experience timeline.
- `src/components/SkillsSection.jsx`
  - Render grouped capability cards.
- `src/components/ContactSection.jsx`
  - Render contact CTA and links.
- `public/favicon.svg`
  - Minimal initials-based favicon.
- `README.md`
  - Local run instructions and content editing notes.

### Files to Modify

- None. This repo currently has no application files.

### Files to Verify

- `my_resume.md`
  - Source of truth for content details used in `src/content.js`.
- `docs/superpowers/specs/2026-06-27-backend-specialist-portfolio-design.md`
  - Approved design specification this plan implements.

### Testing Strategy

- Use `npm run build` as the main structural verification.
- Use `npm run dev` for browser-based desktop and mobile review.
- Keep the first pass free of extra test frameworks unless the implementation gains behavior complex enough to justify them.

### Task 1: Scaffold the React + Vite App

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `src/main.jsx`
- Create: `src/App.jsx`
- Create: `src/styles.css`

- [ ] **Step 1: Write the failing scaffold check**

Create `package.json`:

```json
{
  "name": "tharhtoo-portfolio",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^5.0.0",
    "vite": "^7.0.0"
  }
}
```

- [ ] **Step 2: Run build to verify it fails**

Run: `npm run build`
Expected: FAIL because dependencies are not installed yet and app entry files do not exist.

- [ ] **Step 3: Write the minimal React app shell**

Create `index.html`:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Thar Htoo | Backend Developer</title>
    <meta
      name="description"
      content="Backend developer portfolio for Thar Htoo, focused on streaming systems, analytics, APIs, and data-heavy products."
    />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

Create `src/main.jsx`:

```jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

Create `src/App.jsx`:

```jsx
export default function App() {
  return (
    <main className="page-shell">
      <section className="placeholder">
        <p>Portfolio React scaffold is running.</p>
      </section>
    </main>
  );
}
```

Create `src/styles.css`:

```css
:root {
  color-scheme: light;
}

body {
  margin: 0;
  font-family: sans-serif;
}

.page-shell {
  min-height: 100vh;
}

.placeholder {
  display: grid;
  min-height: 100vh;
  place-items: center;
}
```

- [ ] **Step 4: Install dependencies**

Run: `npm install`
Expected: `node_modules` and `package-lock.json` created successfully.

- [ ] **Step 5: Run build to verify the scaffold passes**

Run: `npm run build`
Expected: PASS with Vite output showing generated files in `dist/`.

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json index.html src/main.jsx src/App.jsx src/styles.css
git commit -m "feat: scaffold react portfolio app"
```

### Task 2: Encode the Approved Portfolio Content

**Files:**
- Create: `src/content.js`
- Modify: `src/App.jsx`
- Verify: `my_resume.md`

- [ ] **Step 1: Write the failing content import**

Update `src/App.jsx`:

```jsx
import { portfolioContent } from "./content.js";

export default function App() {
  return (
    <main className="page-shell">
      <section className="placeholder">
        <h1>{portfolioContent.hero.name}</h1>
      </section>
    </main>
  );
}
```

- [ ] **Step 2: Run build to verify it fails**

Run: `npm run build`
Expected: FAIL with a module resolution error for `./content.js`.

- [ ] **Step 3: Create the structured content module**

Create `src/content.js`:

```js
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
      { label: "Resume", href: "#" }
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
      period: "December 2023 - Present",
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
```

- [ ] **Step 4: Update the app to read real content**

Replace `src/App.jsx` with:

```jsx
import { portfolioContent } from "./content.js";

export default function App() {
  return (
    <main className="page-shell">
      <section className="placeholder">
        <h1>{portfolioContent.hero.name}</h1>
        <p>{portfolioContent.hero.lead}</p>
      </section>
    </main>
  );
}
```

- [ ] **Step 5: Run build to verify the content module passes**

Run: `npm run build`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/content.js src/App.jsx
git commit -m "feat: add portfolio content model"
```

### Task 3: Create the React Section Components

**Files:**
- Create: `src/components/HeroSection.jsx`
- Create: `src/components/ProjectsSection.jsx`
- Create: `src/components/AboutSection.jsx`
- Create: `src/components/ExperienceSection.jsx`
- Create: `src/components/SkillsSection.jsx`
- Create: `src/components/ContactSection.jsx`
- Modify: `src/App.jsx`

- [ ] **Step 1: Write the failing component imports**

Replace `src/App.jsx` with imports for missing section components:

```jsx
import { portfolioContent } from "./content.js";
import HeroSection from "./components/HeroSection.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";

export default function App() {
  return (
    <main className="page-shell">
      <HeroSection hero={portfolioContent.hero} contact={portfolioContent.contact} />
      <ProjectsSection projects={portfolioContent.projects} />
    </main>
  );
}
```

- [ ] **Step 2: Run build to verify it fails**

Run: `npm run build`
Expected: FAIL because the imported component files do not exist yet.

- [ ] **Step 3: Create the hero and projects components**

Create `src/components/HeroSection.jsx`:

```jsx
const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" }
];

export default function HeroSection({ hero, contact }) {
  return (
    <section className="hero-section" id="top">
      <div className="hero-copy">
        <p className="eyebrow">Backend Specialist</p>
        <h1>{hero.name}</h1>
        <h2>{hero.role}</h2>
        <p className="hero-lead">{hero.lead}</p>
        <p className="hero-intro">{hero.intro}</p>
        <div className="hero-links">
          {hero.links.map((link) => (
            <a
              key={link.label}
              className="hero-link"
              href={link.href}
              {...(link.href.startsWith("http")
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
            >
              {link.label}
            </a>
          ))}
        </div>
        <nav className="hero-nav" aria-label="Section navigation">
          {navLinks.map((link) => (
            <a key={link.label} className="hero-link hero-link-subtle" href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <aside className="hero-aside">
        <div className="system-note">
          <p className="system-note-label">Based in</p>
          <p className="system-note-value">{contact.location}</p>
        </div>
        <ul className="hero-meta">
          {hero.meta.map((item) => (
            <li key={item} className="hero-meta-item">
              {item}
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
}
```

Create `src/components/ProjectsSection.jsx`:

```jsx
export default function ProjectsSection({ projects }) {
  return (
    <section className="projects-section" id="projects">
      <div className="section-heading">
        <p className="eyebrow">Selected Projects</p>
        <h2>Systems built for reliability, scale, and clarity.</h2>
      </div>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <article key={project.title} className={`project-card project-card-${index + 1}`}>
            <div className="project-frame">
              <p className="eyebrow">Selected Project</p>
              <h3>{project.title}</h3>
              <p className="project-mission">{project.mission}</p>
              <p className="project-role">{project.role}</p>
              <ul className="tag-list">
                {project.stack.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
              <ul className="project-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Create the remaining section components**

Create `src/components/AboutSection.jsx`:

```jsx
export default function AboutSection({ about }) {
  return (
    <section className="about-section" id="about">
      <div className="section-heading">
        <p className="eyebrow">About Me</p>
        <h2>I prefer systems that stay understandable as they grow.</h2>
      </div>
      <div className="about-layout">
        <div className="about-copy">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <aside className="about-aside">
          <p className="eyebrow">I Care About</p>
          <ul className="about-list">
            {about.careAbout.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
```

Create `src/components/ExperienceSection.jsx`:

```jsx
export default function ExperienceSection({ experience }) {
  return (
    <section className="experience-section" id="experience">
      <div className="section-heading">
        <p className="eyebrow">Experience</p>
        <h2>Consistent backend delivery across product, operations, and data-heavy work.</h2>
      </div>
      <div className="timeline">
        {experience.map((item) => (
          <article key={`${item.company}-${item.period}`} className="timeline-item">
            <div className="timeline-rail"></div>
            <div className="timeline-copy">
              <p className="timeline-period">{item.period}</p>
              <h3>{item.role}</h3>
              <p className="timeline-company">{item.company}</p>
              <p>{item.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
```

Create `src/components/SkillsSection.jsx`:

```jsx
export default function SkillsSection({ skills }) {
  return (
    <section className="skills-section" id="skills">
      <div className="section-heading">
        <p className="eyebrow">Skills</p>
        <h2>Capabilities shaped by backend systems, infrastructure, and delivery work.</h2>
      </div>
      <div className="skills-grid">
        {skills.map((group) => (
          <article key={group.group} className="skill-group">
            <p className="eyebrow">{group.group}</p>
            <ul className="skill-list">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
```

Create `src/components/ContactSection.jsx`:

```jsx
export default function ContactSection({ contact }) {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-frame">
        <p className="eyebrow">Contact</p>
        <h2>{contact.closing}</h2>
        <div className="contact-links">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={contact.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <span>{contact.location}</span>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Compose all components in `src/App.jsx`**

Replace `src/App.jsx` with:

```jsx
import { portfolioContent } from "./content.js";
import AboutSection from "./components/AboutSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import ExperienceSection from "./components/ExperienceSection.jsx";
import HeroSection from "./components/HeroSection.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import SkillsSection from "./components/SkillsSection.jsx";

export default function App() {
  return (
    <main className="page-shell">
      <HeroSection hero={portfolioContent.hero} contact={portfolioContent.contact} />
      <ProjectsSection projects={portfolioContent.projects} />
      <AboutSection about={portfolioContent.about} />
      <ExperienceSection experience={portfolioContent.experience} />
      <SkillsSection skills={portfolioContent.skills} />
      <ContactSection contact={portfolioContent.contact} />
    </main>
  );
}
```

- [ ] **Step 6: Run build to verify the React composition passes**

Run: `npm run build`
Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add src/App.jsx src/components
git commit -m "feat: add portfolio section components"
```

### Task 4: Implement the Editorial Premium Visual System

**Files:**
- Modify: `src/styles.css`
- Verify: `docs/superpowers/specs/2026-06-27-backend-specialist-portfolio-design.md`

- [ ] **Step 1: Write the failing visual baseline**

Run: `npm run dev`
Expected: The React page renders but still looks generic because the approved editorial design system is not implemented.

- [ ] **Step 2: Replace the stylesheet with the approved design system**

Replace `src/styles.css` with:

```css
:root {
  color-scheme: light;
  --bg: #f5f0e8;
  --surface: rgba(255, 252, 247, 0.72);
  --text: #161311;
  --muted: #5b5249;
  --accent: #8b6b3f;
  --line: rgba(22, 19, 17, 0.12);
  --shadow: 0 24px 60px rgba(49, 34, 17, 0.08);
  --display: "Iowan Old Style", "Palatino Linotype", "Book Antiqua", Palatino, Georgia, serif;
  --ui: "Inter", "Helvetica Neue", Arial, sans-serif;
  --max-width: 1180px;
  --section-gap: clamp(4rem, 8vw, 8rem);
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-width: 320px;
  background:
    radial-gradient(circle at top left, rgba(139, 107, 63, 0.09), transparent 30%),
    linear-gradient(180deg, #f8f4ed 0%, var(--bg) 45%, #f2ebe0 100%);
  color: var(--text);
  font-family: var(--ui);
}

body::before {
  content: "";
  position: fixed;
  inset: 0;
  background-image:
    linear-gradient(rgba(22, 19, 17, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(22, 19, 17, 0.03) 1px, transparent 1px);
  background-size: 32px 32px;
  mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.45), transparent 75%);
  pointer-events: none;
}

a {
  color: inherit;
  text-decoration: none;
}

p,
li {
  color: var(--muted);
  line-height: 1.7;
}

h1,
h2,
h3 {
  margin: 0;
  color: var(--text);
  font-family: var(--display);
  font-weight: 500;
  line-height: 0.98;
}

ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.page-shell {
  position: relative;
  width: min(calc(100% - 2rem), var(--max-width));
  margin: 0 auto;
  padding: 2rem 0 5rem;
}

.hero-section,
.projects-section,
.about-section,
.experience-section,
.skills-section,
.contact-section {
  padding: var(--section-gap) 0;
}

.hero-section {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(260px, 0.8fr);
  gap: 2rem;
  min-height: 100vh;
  align-items: center;
}

.eyebrow {
  margin-bottom: 1rem;
  color: var(--accent);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.hero-copy h1 {
  font-size: clamp(4.4rem, 9vw, 8.5rem);
  max-width: 8ch;
}

.hero-copy h2 {
  margin-top: 0.9rem;
  font-size: clamp(1.4rem, 2.8vw, 2.2rem);
  color: rgba(22, 19, 17, 0.8);
  font-family: var(--ui);
  font-weight: 400;
  letter-spacing: 0.03em;
}

.hero-lead {
  max-width: 20ch;
  margin-top: 2rem;
  font-size: clamp(1.35rem, 2vw, 1.8rem);
  line-height: 1.45;
  color: var(--text);
}

.hero-intro {
  max-width: 60ch;
  margin-top: 1.5rem;
  font-size: 1.02rem;
}

.hero-links,
.hero-nav,
.contact-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
}

.hero-links {
  margin-top: 2rem;
}

.hero-nav {
  margin-top: 1rem;
}

.hero-link,
.contact-links a,
.contact-links span {
  border: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.35);
  padding: 0.85rem 1.1rem;
  color: var(--text);
  backdrop-filter: blur(8px);
  transition:
    transform 180ms ease,
    border-color 180ms ease,
    background-color 180ms ease;
}

.hero-link-subtle {
  background: transparent;
}

.hero-link:hover,
.contact-links a:hover {
  border-color: rgba(139, 107, 63, 0.42);
  transform: translateY(-1px);
}

.hero-aside {
  display: grid;
  gap: 1.25rem;
  justify-self: end;
  width: min(100%, 320px);
}

.system-note,
.project-frame,
.about-aside,
.contact-frame,
.skill-group {
  border: 1px solid var(--line);
  background: var(--surface);
  box-shadow: var(--shadow);
  backdrop-filter: blur(12px);
}

.system-note {
  padding: 1.4rem;
}

.system-note-label {
  margin: 0;
  font-size: 0.75rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.system-note-value {
  margin: 0.45rem 0 0;
  color: var(--text);
  font-size: 1.45rem;
  font-family: var(--display);
}

.hero-meta {
  display: grid;
  gap: 0.75rem;
}

.hero-meta-item {
  border-bottom: 1px solid var(--line);
  padding-bottom: 0.75rem;
  color: var(--text);
}

.section-heading {
  display: grid;
  gap: 0.8rem;
  margin-bottom: 2.25rem;
}

.section-heading h2 {
  max-width: 16ch;
  font-size: clamp(2.4rem, 5vw, 4.2rem);
}

.projects-grid {
  display: grid;
  gap: 1.5rem;
}

.project-card:nth-child(2) {
  margin-left: auto;
  width: min(100%, 92%);
}

.project-frame {
  padding: clamp(1.4rem, 3vw, 2rem);
}

.project-frame h3 {
  font-size: clamp(2rem, 3vw, 3rem);
  max-width: 18ch;
}

.project-mission,
.project-role {
  max-width: 65ch;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
  margin: 1.6rem 0;
}

.tag {
  border: 1px solid var(--line);
  padding: 0.45rem 0.8rem;
  color: var(--text);
  font-size: 0.88rem;
}

.project-highlights {
  display: grid;
  gap: 0.8rem;
}

.project-highlights li {
  padding-left: 1rem;
  position: relative;
}

.project-highlights li::before {
  content: "•";
  position: absolute;
  left: 0;
  color: var(--accent);
}

.about-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(250px, 0.8fr);
  gap: 1.5rem;
}

.about-copy p + p {
  margin-top: 1.25rem;
}

.about-aside,
.contact-frame,
.skill-group {
  padding: 1.5rem;
}

.about-list {
  display: grid;
  gap: 0.85rem;
}

.timeline {
  display: grid;
  gap: 1.4rem;
}

.timeline-item {
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr);
  gap: 1rem;
}

.timeline-rail {
  width: 1px;
  background: linear-gradient(180deg, var(--accent), rgba(139, 107, 63, 0.1));
  margin: 0 auto;
}

.timeline-period,
.timeline-company {
  margin: 0 0 0.4rem;
}

.timeline-copy h3 {
  font-size: 2rem;
  margin-bottom: 0.3rem;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.skill-list {
  display: grid;
  gap: 0.7rem;
}

.skill-list li {
  color: var(--text);
}

.contact-frame h2 {
  max-width: 18ch;
  font-size: clamp(2.2rem, 4vw, 3.8rem);
  margin-bottom: 1.8rem;
}

@media (max-width: 960px) {
  .hero-section,
  .about-layout,
  .skills-grid {
    grid-template-columns: 1fr;
  }

  .hero-section {
    min-height: auto;
    padding-top: 5rem;
  }

  .hero-aside {
    justify-self: start;
  }

  .project-card:nth-child(2) {
    width: 100%;
    margin-left: 0;
  }
}

@media (max-width: 640px) {
  .page-shell {
    width: min(calc(100% - 1.25rem), var(--max-width));
  }

  .hero-copy h1 {
    font-size: clamp(3.2rem, 18vw, 5rem);
  }

  .section-heading h2,
  .project-frame h3,
  .timeline-copy h3,
  .contact-frame h2 {
    max-width: none;
  }

  .hero-links,
  .hero-nav,
  .contact-links {
    flex-direction: column;
  }
}
```

- [ ] **Step 3: Run build to verify the stylesheet compiles**

Run: `npm run build`
Expected: PASS.

- [ ] **Step 4: Manually verify the visual direction in the browser**

Run: `npm run dev`
Expected:
- warm ivory background is visible
- serif and sans hierarchy is obvious
- hero feels editorial and premium
- project cards have alternating rhythm
- mobile layout remains intentional

- [ ] **Step 5: Commit**

```bash
git add src/styles.css
git commit -m "feat: implement editorial portfolio design system"
```

### Task 5: Add Metadata, Favicon, and Documentation

**Files:**
- Modify: `index.html`
- Create: `public/favicon.svg`
- Create: `README.md`

- [ ] **Step 1: Write the failing polish checklist**

Run: `npm run dev`
Expected: The site works, but it still lacks favicon, richer metadata, and local usage documentation.

- [ ] **Step 2: Add metadata and favicon support**

Replace `index.html` with:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Thar Htoo | Backend Developer</title>
    <meta
      name="description"
      content="Portfolio of Thar Htoo, a backend developer focused on Laravel, Node.js, streaming systems, analytics, and data-heavy products."
    />
    <meta property="og:title" content="Thar Htoo | Backend Developer" />
    <meta
      property="og:description"
      content="Backend developer portfolio focused on streaming systems, analytics, APIs, and infrastructure."
    />
    <meta property="og:type" content="website" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

Create `public/favicon.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="TH monogram">
  <rect width="64" height="64" rx="12" fill="#f5f0e8" />
  <path d="M18 18h28v6H35v22h-7V24H18z" fill="#161311" />
  <path d="M42 18h7v28h-7z" fill="#8b6b3f" />
</svg>
```

- [ ] **Step 3: Add local usage documentation**

Create `README.md`:

```md
# Thar Htoo Portfolio

Single-page React portfolio site for Thar Htoo, built with Vite.

## Scripts

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run preview`

## Content updates

Edit `src/content.js` for portfolio copy, links, projects, experience, and skills.

## Design reference

See `docs/superpowers/specs/2026-06-27-backend-specialist-portfolio-design.md`.
```

- [ ] **Step 4: Run final verification**

Run:
- `npm run build`
- `npm run dev`

Expected:
- build passes
- favicon loads
- anchor navigation works
- content matches the approved spec

- [ ] **Step 5: Commit**

```bash
git add index.html public/favicon.svg README.md
git commit -m "feat: polish portfolio metadata and delivery notes"
```

## Self-Review

### Spec coverage

- Hero positioning and approved lead copy: covered in Tasks 2 and 3
- Selected Projects with three featured projects: covered in Tasks 2 and 3
- About, Experience, Skills, Contact sections: covered in Task 3
- Editorial premium visual system: covered in Task 4
- Responsive and polished presentation details: covered in Tasks 4 and 5

### Placeholder scan

- No `TBD`, `TODO`, or deferred implementation notes remain in executable tasks.
- Each code-changing step includes explicit file content.

### Type consistency

- `portfolioContent` structure defined in Task 2 is used consistently in Task 3.
- Component props introduced in Task 3 match the content structure defined in Task 2.
- CSS class names introduced in Task 3 are fully styled in Task 4.

