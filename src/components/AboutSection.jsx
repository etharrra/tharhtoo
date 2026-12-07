import { portfolioContent } from "../content.js";

const aboutProfile = portfolioContent.about;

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

function AboutCopy() {
	return (
		<>
			<h2>{aboutProfile.heading}</h2>
			{aboutProfile.paragraphs.map((paragraph) => (
				<p className="about-intro" key={paragraph}>{paragraph}</p>
			))}
		</>
	);
}

export default function AboutSection() {
	return (
		<section className="about-section" id="about" aria-label="About">
			<div className="about-desktop">
				<div className="about-copy">
					<AboutCopy />
				</div>

				<DossierRows rows={aboutProfile.dossier} className="about-dossier" />
				<EducationItems
					items={aboutProfile.education}
					className="about-education"
				/>
			</div>

			<div className="about-mobile">
				<AboutCopy />

				<DossierRows
					rows={aboutProfile.dossier}
					className="about-mobile-dossier"
				/>
				<EducationItems
					items={aboutProfile.education}
					className="about-mobile-education"
				/>
			</div>
			<div className="about-certifications">
				<h3>Technical certifications</h3>
				<ul>
					{aboutProfile.certifications.map(({ label, href }) => (
						<li key={href}><a href={href}>{label} ↗</a></li>
					))}
				</ul>
			</div>
		</section>
	);
}
