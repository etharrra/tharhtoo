import { portfolioContent } from "../content.js";

const { contact, cv, hero } = portfolioContent;

export default function ContactSection() {
	return (
		<section className="contact-section" id="contact" aria-labelledby="contact-title">
			<div className="contact-content">
				<p className="contact-label">CONTACT / OPEN TO OPPORTUNITIES</p>
				<h2 id="contact-title">{contact.heading}</h2>
				<p className="contact-closing">{contact.closing}</p>
				<div className="contact-links">
					{contact.links.map(({ label, href }) => (
						<a className="contact-link-row" href={href} key={href}>
							<span>{label}</span><span aria-hidden="true">↗</span>
						</a>
					))}
					<a className="contact-link-row" href={cv.href} download>
						<span>{cv.label}</span><span aria-hidden="true">↓</span>
					</a>
					<p className="contact-link-row"><span>{contact.location}</span><span aria-hidden="true">•</span></p>
				</div>
				<p className="contact-footer">{hero.name} / {hero.role}</p>
			</div>
		</section>
	);
}
