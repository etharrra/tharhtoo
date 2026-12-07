import { projectLedger } from "../content.js";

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
		<section className="project-ledger" id="projects" aria-label="Selected Engineering Projects">
			<div className="project-ledger-desktop">
				<header className="project-ledger-header">
					<h2>Selected Engineering Projects</h2>
					<p><a href="/project-details">VIEW ALL CASE STUDIES →</a></p>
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
				<h2>Selected Engineering Projects</h2>
				<p className="project-mobile-note">
					<a href="/project-details">VIEW ALL CASE STUDIES →</a>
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
