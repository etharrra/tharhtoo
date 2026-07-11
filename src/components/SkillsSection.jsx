const skillConsole = [
	"languages: JavaScript, PHP, SQL, Go",
	"frameworks: Laravel, Node.js, Gin",
	"data: MySQL, MongoDB, Redis",
	"ops: AWS, Nginx, Shell Script"
];

const skillGroups = [
	{
		title: "Languages and Databases",
		detail:
			"JavaScript, PHP, SQL, Go / MySQL, MongoDB, Redis, SQLite, PostgreSQL",
		tone: "bronze"
	},
	{
		title: "Frameworks",
		detail:
			"Laravel, Symfony, Yii, PrestaShop, Node.js, Express.js, Strapi, Jquery, Gin, Go Fiber, Hugo",
		tone: "slate"
	},
	{
		title: "DevOps, Tools, Others",
		detail:
			"AWS (EC2, Light Sail, Lambda, API Gateway, IAM), Nginx, Apache Supervisor, Shell Script / WebSockets, PHPUnit, REST, GraphQL",
		tone: "bronze"
	}
];

function SkillsConsole({ className }) {
	return (
		<div className={className} aria-label="Skills console">
			{skillConsole.map((line) => (
				<p key={line}>{line}</p>
			))}
		</div>
	);
}

function SkillCapability({ group, index }) {
	const displayIndex = String(index + 1).padStart(2, "0");

	return (
		<article className="skill-capability">
			<p className={`skill-index skill-index-${group.tone}`}>{displayIndex}</p>
			<div>
				<h3>{group.title}</h3>
				<p>{group.detail}</p>
			</div>
		</article>
	);
}

function SkillMobileGroup({ group }) {
	return (
		<article className="skill-mobile-group">
			<h3>{group.title}</h3>
			<p>{group.detail}</p>
		</article>
	);
}

export default function SkillsSection() {
	return (
		<section className="skills-section" id="skills" aria-labelledby="skills-title">
			<div className="skills-desktop">
				<div className="skills-copy">
					<p className="skills-label">SKILLS VARIATION B / SYSTEMS CONSOLE</p>
					<h2 id="skills-title">A backend toolkit with real production range.</h2>
					<SkillsConsole className="skills-console" />
				</div>

				<div className="skills-capabilities">
					{skillGroups.map((group, index) => (
						<SkillCapability key={group.title} group={group} index={index} />
					))}
				</div>
			</div>

			<div className="skills-mobile">
				<p className="skills-label">SKILLS / SYSTEMS CONSOLE</p>
				<h2>A backend toolkit with real production range.</h2>
				<SkillsConsole className="skills-mobile-console" />
				<div className="skills-mobile-groups">
					{skillGroups.map((group) => (
						<SkillMobileGroup key={group.title} group={group} />
					))}
				</div>
			</div>
		</section>
	);
}
