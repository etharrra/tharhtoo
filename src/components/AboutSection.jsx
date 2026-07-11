const aboutProfile = {
	label: "About Variation B / Profile Dossier",
	mobileLabel: "About Me / Profile Dossier",
	heading: "Backend-focused, Product-aware, Data-heavy.",
	intro:
		"I build the server-side systems that make product ideas usable: APIs, imports, authentication, background jobs, reporting flows, deployment paths, and operational scripts.",
	dossier: [
		["Experience", "5+ years"],
		["Core Stack", "Laravel, Node.js, PHP, MySQL, Redis"],
		["Infrastructure", "AWS EC2, S3, Lambda, API Gateway, IAM"],
		["Recent Focus", "Streaming backend and analytics CMS"]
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

export default function AboutSection() {
	return (
		<section className="about-section" id="about" aria-labelledby="about-title">
			<div className="about-desktop">
				<div className="about-copy">
					<p className="about-label">{aboutProfile.label.toUpperCase()}</p>
					<h2 id="about-title">{aboutProfile.heading}</h2>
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
				<h2>{aboutProfile.heading}</h2>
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
