const experienceRoles = [
	{
		number: "01",
		dates: "2023 - Present",
		company: "High Ground",
		title: "Backend Developer",
		impact:
			"Build and maintain backend services for analytics-heavy healthcare and business workflows, including imports, APIs, background jobs, and reporting systems."
	},
	{
		number: "02",
		dates: "2021 - 2023",
		company: "Pixels Magic Asia",
		title: "Backend Developer",
		impact:
			"Worked on Laravel and Node.js systems for CMS, streaming, authentication, and cloud-backed product infrastructure."
	},
	{
		number: "03",
		dates: "2019 - 2021",
		company: "MySkinRecipes",
		title: "Web Developer",
		impact:
			"Delivered production web features, backend integrations, admin tooling, and operational fixes across commerce and content workflows."
	},
	{
		number: "04",
		dates: "2018 - 2019",
		company: "Brain Myanmar Co., Ltd",
		title: "Web Developer",
		impact:
			"Built early full-stack foundations across websites, internal tools, and client-facing systems while developing production delivery habits."
	}
];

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
