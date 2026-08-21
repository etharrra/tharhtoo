import { resumeExperienceDetails } from "../content.js";

// ponytail: ledger is cleaner with year-only first period; detail keeps full dual
function toLedgerDates(period) {
	const first = period.split(" / ")[0].trim();
	const years = first.match(/\b(19|20)\d{2}\b/g);
	if (!years) return first;
	if (first.includes("Present") && years.length >= 1) return `${years[0]} - Present`;
	if (years.length >= 2) {
		if (years[0] === years[1]) return years[0];
		return `${years[0]} - ${years[1]}`;
	}
	return years[0];
}

const experienceRoles = resumeExperienceDetails.map((entry) => ({
	number: entry.number,
	dates: toLedgerDates(entry.period),
	company: entry.company,
	title: entry.role,
	impact: entry.summary || entry.overview || entry.responsibilities[0] || "",
}));

function ExperienceRow({ role }) {
	return (
		<a className="experience-row" href={`/experience-details/${role.number}`}>
			<p className="experience-dates">{role.dates}</p>
			<h3>{role.company}</h3>
			<p className="experience-role-title">{role.title}</p>
			<p className="experience-impact">{role.impact}</p>
		</a>
	);
}

function ExperienceCard({ role }) {
	return (
		<a className="experience-card" href={`/experience-details/${role.number}`}>
			<p className="experience-dates">{role.dates}</p>
			<div className="experience-card-heading">
				<h3>{role.company}</h3>
				<p>{role.title}</p>
			</div>
			<p className="experience-impact">{role.impact}</p>
		</a>
	);
}

export default function ExperienceSection() {
	return (
		<section
			className="experience-section"
			id="experience"
			aria-labelledby="experience-title"
		>
			<div className="experience-desktop">
				<header className="experience-header">
					<h2 id="experience-title">Experience</h2>
					<p>
						A compact history of the roles, systems, and team contexts behind
						the work.
						<br />
						<br />
						<a href="/experience-details/01">VIEW EXPERIENCE DETAILS -&gt;</a>
					</p>
				</header>

				<div className="experience-timeline">
					{experienceRoles.map((role) => (
						<ExperienceRow key={role.company} role={role} />
					))}
				</div>
			</div>

			<div className="experience-mobile">
				<h2>Experience</h2>
				<p className="experience-mobile-intro">
					Career context with the useful parts kept visible: role, dates,
					company, and the kind of backend work delivered.
				</p>
				<a className="experience-mobile-link" href="/experience-details/01">
					<span>VIEW EXPERIENCE DETAILS</span>
					<span aria-hidden="true">-&gt;</span>
				</a>

				<div className="experience-card-list">
					{experienceRoles.map((role) => (
						<ExperienceCard key={role.company} role={role} />
					))}
				</div>
			</div>
		</section>
	);
}
