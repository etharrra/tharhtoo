import { featuredProjectIds } from "../content.js";

const projectLedger = [
	{
		id: featuredProjectIds.streamingServiceBackend,
		client: "Korean Meditech Company",
		title: "Streaming Service Backend",
		summary:
			"Streaming validation, real-time sessions, MQTT/SSE flows, JWT auth, queues, and AWS-backed delivery.",
		stack: "Laravel / Node.js / MQTT / SSE / AWS",
		highlights: ["real-time tracking", "validation channels", "delivery flow"],
		tone: "bronze"
	},
	{
		id: featuredProjectIds.ipadAnalyticsCms,
		client: "US Pharmacy Company",
		title: "iPad Analytics CMS",
		summary:
			"Chunked CSV and Excel imports, optimized SQL, chart APIs, cron orchestration, and background jobs.",
		stack: "Laravel / MySQL / Queues / Cron",
		highlights: ["chunked imports", "chart APIs", "job orchestration"],
		tone: "slate"
	},
	{
		id: featuredProjectIds.broadcastingCms,
		client: "Broadcasting Corporation",
		title: "Broadcasting CMS",
		summary:
			"S3-backed publishing, role-aware APIs, scheduled workflows, and content operations for editorial teams.",
		stack: "Go / Gin / PostgreSQL / AWS S3",
		highlights: ["S3 publishing", "role-aware APIs", "scheduled content"],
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
			<p className="project-summary">{project.summary}</p>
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
						<a href={`/project-details/${featuredProjectIds.streamingServiceBackend}`}>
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
					<a href={`/project-details/${featuredProjectIds.streamingServiceBackend}`}>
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
