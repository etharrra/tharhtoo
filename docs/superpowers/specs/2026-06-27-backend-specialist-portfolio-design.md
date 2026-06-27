# Backend Specialist Portfolio Design

Date: 2026-06-27
Owner: Thar Htoo
Status: Draft approved in chat, pending final user review of written spec

## Goal

Design a single-page personal portfolio website for Thar Htoo that presents him as a backend specialist with a personal but professional tone. The site should feel editorial and premium rather than template-like, while making backend credibility obvious within the first screen and first few sections.

## Primary Outcome

Within one short scroll, a visitor should understand:

- Thar Htoo is a backend developer
- He has 5+ years of experience
- He builds reliable systems for streaming, analytics, and data-heavy products
- He has shipped credible production work with Laravel, Node.js, AWS, and data infrastructure

## Audience

Primary audience:

- recruiters
- hiring managers
- technical leads
- founders or clients evaluating backend capability

Secondary audience:

- peers reviewing past work
- collaborators looking for contact and background

## Positioning

The site should optimize for a clear identity:

- Backend specialist

It should not present Thar Htoo as a generic full-stack developer or as a design-first personal brand. Frontend or visual work can appear as supporting range, but the main message must remain centered on backend systems, APIs, data processing, and infrastructure.

## Tone and Voice

The tone is:

- professional with subtle personality
- calm
- clear
- technically credible
- slightly personal, never casual

Avoid:

- generic motivational language
- buzzword-heavy copy
- exaggerated claims
- dramatic startup-style language

## Visual Direction

Approved visual direction:

- Editorial and premium
- Personal narrative leaning
- Technical poet mood
- Copy style: professional with subtle personality

## Visual System

### Core Feel

The site should feel authored, composed, and deliberate. It should look like a portfolio for a thoughtful engineer rather than a SaaS template or a personal blog.

### Color

- warm ivory or paper-toned background
- near-black primary text
- restrained bronze accent
- optional supporting muted olive or slate-blue details if needed sparingly

### Typography

- expressive serif for display headlines and large statements
- clean sans-serif for body copy, metadata, navigation, and UI text

Typography should carry much of the site personality. The serif should feel refined, not ornamental.

### Surfaces and Motifs

- fine dividers
- framed editorial cards
- marginal labels or side notes
- subtle code or systems-inspired linework
- light texture or diagram-grid background treatment

Avoid heavy glassmorphism, neon cyber aesthetics, or generic dashboard visuals.

## Page Structure

Approved structure:

1. Hero
2. Selected Projects
3. About Me
4. Experience
5. Skills
6. Contact

This structure is chosen to put proof of backend capability immediately after the hero while still allowing a personal narrative arc later in the page.

## Section-by-Section Plan

### 1. Hero

Purpose:

- establish identity immediately
- create the first emotional impression
- communicate backend focus in one sentence

Content:

- name: Thar Htoo
- role: Backend Developer
- lead sentence: "I build reliable systems for streaming, analytics, and data-heavy products with Laravel, Node.js, and AWS."
- short supporting intro in 2 to 3 lines
- metadata strip:
  - Bangkok, Thailand
  - 5+ years
  - Laravel
  - Node.js
  - AWS
- primary links:
  - Email
  - GitHub
  - LinkedIn
  - Resume download or view

Layout:

- large name and role statement as the dominant composition
- supporting copy and links arranged as a secondary block
- integrated structured visual element such as a system-map fragment, metadata rail, or technical annotation block

### 2. Selected Projects

Purpose:

- prove backend depth quickly
- show scale, complexity, and outcomes

Featured projects:

1. Streaming Service Backend for Korean Meditech Company
2. iPad Analytics CMS for US Pharmacy Company
3. CMS for the Broadcasting Corporation

Card content:

- title
- one-line mission
- what I built
- stack
- highlights

Highlights should emphasize concrete backend work such as:

- real-time session tracking
- MQTT and SSE validation flows
- chunked CSV and Excel imports
- background jobs and cron orchestration
- optimized SQL and chart APIs
- JWT authentication
- S3-backed publishing workflows

Layout:

- three large editorial cards
- alternating rhythm between cards to avoid repetition
- cards should feel like authored case-study summaries rather than generic tiles

### 3. About Me

Purpose:

- introduce personality without diluting technical credibility

Content:

- one short paragraph on engineering approach
- one short paragraph on the types of systems he enjoys building
- one compact side list under a label such as "I care about"

List items:

- clarity in system design
- reliable background processing
- maintainable APIs
- practical delivery with teams

### 4. Experience

Purpose:

- provide career credibility and continuity

Roles to include:

- Backend Developer at High Ground
- Backend Developer at Pixels Magic Asia
- Web Developer at MySkinRecipes
- Web Developer at Brain Myanmar Co., Ltd

Layout:

- vertical timeline or publication-style chronology
- each role gets company, title, dates, and a short impact summary

Constraint:

- do not repeat the detailed project case studies here
- keep summaries tighter than the resume

### 5. Skills

Purpose:

- present capabilities as grouped expertise instead of a keyword dump

Groups:

- Backend Systems
- Data and Infrastructure
- Delivery and Quality

Example content:

- Backend Systems: Laravel, Node.js, PHP, REST APIs, GraphQL, WebSockets
- Data and Infrastructure: MySQL, Redis, PostgreSQL, MongoDB, AWS, cron, queues
- Delivery and Quality: PHPUnit, CI/CD, code reviews, Agile/Scrum, automation

### 6. Contact

Purpose:

- close with clarity and intent

Content:

- short closing line
- email
- GitHub
- LinkedIn
- location

Suggested closing line:

"If you're building a backend-heavy product and need someone who can make complex systems practical, I'd be glad to talk."

## Content Prioritization

Priority order:

1. backend identity
2. flagship project credibility
3. clarity of writing
4. memorable presentation
5. secondary project breadth

Secondary or archive projects may be included below the main featured content later, but they are not part of the first-pass homepage priority.

## Interaction and Motion

Motion should be subtle and composed:

- slow reveal animations
- precise hover states
- restrained scroll-based movement if used

Avoid playful or flashy animation. Motion should support the premium editorial mood, not compete with the content.

## Responsive Behavior

The mobile version should preserve the editorial tone rather than collapsing into a generic stacked layout. Typography, spacing, and card rhythm should remain intentional on smaller screens.

Requirements:

- readable serif and sans balance on mobile
- link actions remain easy to tap
- featured projects remain clearly distinct
- metadata strips and side labels adapt without clutter

## Non-Goals

This first implementation should not include:

- blog functionality
- dark mode as a required launch feature
- animations that require complex custom scene work
- overly detailed long-form project pages unless later requested
- a broad archive of every project on the homepage

## Success Criteria

The design succeeds if:

- the first screen clearly communicates backend specialization
- the site feels distinctive and premium without weakening technical trust
- the first three projects make the visitor believe the positioning
- the copy sounds personal but still recruiter-safe
- the page works cleanly on desktop and mobile

## Implementation Notes

When implementation starts, preserve the approved positioning and avoid drifting into generic portfolio patterns. The design should use typography, spacing, and composition to create personality, not decorative excess.
