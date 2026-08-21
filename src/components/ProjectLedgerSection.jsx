import { featuredProjectIds } from "../content.js";

const projectLedger = [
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

function ProjectHighlights({ highlights }) {
	return (
		<ul className="project-highlights">
			{highlights.map((highlight) => (
				<li key={highlight}>
					<span aria-hidden="true" />
					{highlight}
				</li>
			))}
		</ul>
	);
}

function ProjectLedgerRow({ project, index }) {
	const displayIndex = String(index + 1).padStart(2, "0");

	return (
		<a className="project-row" href={`/project-details/${project.id}`}>
			<div className="project-index-block">
				<p className={`project-index project-index-${project.tone}`}>
					{displayIndex}
				</p>
				<p className="project-client">{project.client.toUpperCase()}</p>
			</div>
			<div className="project-row-divider" aria-hidden="true" />
			<h3>{project.title}</h3>
			<div className="project-summary-block">
				<p className="project-summary">{project.summary}</p>
				<p className="project-outcome">{project.outcome}</p>
			</div>
			<div className="project-stack-box">
				<p>{project.stack}</p>
				<ProjectHighlights highlights={project.highlights} />
			</div>
		</a>
	);
}

function ProjectLedgerCard({ project, index }) {
	const displayIndex = String(index + 1).padStart(2, "0");

	return (
		<a className="project-card" href={`/project-details/${project.id}`}>
			<div className="project-card-topline">
				<p className={`project-index project-index-${project.tone}`}>
					{displayIndex}
				</p>
				<p className="project-client">{project.client.toUpperCase()}</p>
			</div>
			<h3>{project.title}</h3>
			<p className="project-summary">{project.summary}</p>
			<p className="project-outcome">{project.outcome}</p>
			<p className="project-stack-mobile">{project.stack}</p>
			<ProjectHighlights highlights={project.highlights} />
		</a>
	);
}

export default function ProjectLedgerSection() {
	return (
		<section className="project-ledger" id="projects" aria-labelledby="projects-title">
			<div className="project-ledger-desktop">
				<header className="project-ledger-header">
					<h2 id="projects-title">Backend project ledger.</h2>
					<p>
						A compact history of the roles, systems, and team contexts behind
						the work.
						<br />
						<br />
						<a href={`/project-details/${featuredProjectIds.signatureFitout}`}>
							VIEW PROJECT DETAILS -&gt;
						</a>
					</p>
				</header>

				<div className="project-ledger-table">
					{projectLedger.map((project, index) => (
						<ProjectLedgerRow
							key={project.title}
							project={project}
							index={index}
						/>
					))}
				</div>
			</div>

			<div className="project-ledger-mobile">
				<p className="project-mobile-label">SELECTED PROJECTS / LEDGER</p>
				<h2 id="projects-mobile-title">Backend project ledger.</h2>
				<p className="project-mobile-note">
					The same proof-first structure adapted for mobile scanning.
					<br />
					<a href={`/project-details/${featuredProjectIds.signatureFitout}`}>
						VIEW PROJECT DETAILS -&gt;
					</a>
				</p>

				<div className="project-card-list">
					{projectLedger.map((project, index) => (
						<ProjectLedgerCard
							key={project.title}
							project={project}
							index={index}
						/>
					))}
				</div>
			</div>
		</section>
	);
}
