import { resumeExperienceDetails } from "../content.js";

const experienceRoles = resumeExperienceDetails.map((entry) => ({
	number: entry.number,
	dates: entry.period.replace(/ \([^)]*\)/g, ""),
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
			aria-label="Professional Experience"
		>
			<div className="experience-desktop">
				<header className="experience-header">
					<h2>Professional Experience</h2>
					<p>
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
				<h2>Professional Experience</h2>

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
