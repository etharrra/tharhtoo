const aboutProfile = {
	label: "About / Backend Profile",
	mobileLabel: "About / Backend Profile",
	heading: "Backend-focused, Product-aware, Data-heavy.",
	intro:
		"My work sits behind product surfaces: predictable APIs, resilient jobs and imports, and practical infrastructure for complex systems. Backend-focused, with full-stack React/Next.js experience and AI-assisted workflows using Codex and Claude.",
	dossier: [
		["Experience", "5+ years"],
		["Core Stack", "Laravel, Node.js, Python, FastAPI, PHP, MySQL, Redis"],
		["Infrastructure", "AWS EC2, S3, Lambda, API Gateway, IAM"],
		["Recent Focus", "AI-assisted workflows, streaming systems, and analytics platforms"]
	],
	education: [
		{
			school: "University of West Yangon",
			meta: "Bachelor of Arts in English / 2015-2019"
		},
		{
			school: "KMD Institute",
			meta: "Diploma in Web Development / 2019"
		}
	]
};

function DossierRows({ rows, className }) {
	return (
		<div className={className} aria-label="Profile dossier">
			{rows.map(([key, value]) => (
				<div className={`${className}-row`} key={key}>
					<p>{key.toUpperCase()}</p>
					<p>{value}</p>
				</div>
			))}
		</div>
	);
}

function EducationItems({ items, className }) {
	return (
		<div className={className}>
			<p className="about-education-label">EDUCATION</p>
			{items.map((item) => (
				<div className={`${className}-item`} key={item.school}>
					<h3>{item.school}</h3>
					<p>{item.meta}</p>
				</div>
			))}
		</div>
	);
}

function AboutHeading({ id }) {

	return (
		<h2 id={id}>
			<span className="about-heading-line">Backend-focused,</span>{" "}
			<span className="about-heading-line about-heading-lock">Product-aware,</span>{" "}
			<span className="about-heading-line about-heading-lock">Data-heavy.</span>
		</h2>
	);
}

export default function AboutSection() {
	return (
		<section className="about-section" id="about" aria-labelledby="about-title">
			<div className="about-desktop">
				<div className="about-copy">
					<p className="about-label">{aboutProfile.label.toUpperCase()}</p>
					<AboutHeading id="about-title" />
					<p>{aboutProfile.intro}</p>
				</div>

				<DossierRows rows={aboutProfile.dossier} className="about-dossier" />
				<EducationItems
					items={aboutProfile.education}
					className="about-education"
				/>
			</div>

			<div className="about-mobile">
				<p className="about-label">{aboutProfile.mobileLabel.toUpperCase()}</p>
				<AboutHeading />
				<p className="about-mobile-intro">{aboutProfile.intro}</p>

				<DossierRows
					rows={aboutProfile.dossier}
					className="about-mobile-dossier"
				/>
				<EducationItems
					items={aboutProfile.education}
					className="about-mobile-education"
				/>
			</div>
		</section>
	);
}
