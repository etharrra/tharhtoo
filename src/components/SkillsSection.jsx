import { portfolioContent } from "../content.js";

export default function SkillsSection() {
	return (
		<section className="skills-section" id="skills" aria-labelledby="skills-title">
			<div className="skills-layout">
				<div className="skills-copy">
					<p className="skills-label">Production Toolkit</p>
					<h2 id="skills-title">{portfolioContent.skillsHeading}</h2>
					<dl className="skills-console">
						{portfolioContent.skillsOverview.map(([label, detail]) => (
							<div key={label}>
								<dt>{label}:</dt>
								<dd>{detail}</dd>
							</div>
						))}
					</dl>
				</div>
				<div className="skills-capabilities">
					{portfolioContent.skills.map(([title, detail], index) => (
						<div className="skill-capability" key={title}>
							<span className="skill-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
							<div>
								<h3>{title}</h3>
								<p>{detail}</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
