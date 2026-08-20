import { portfolioContent } from "../content.js";

const contactLinks = [
	{ label: "Email", marker: "↗", href: "mailto:iterdare.2977@gmail.com" },
	{ label: "GitHub", marker: "↗", href: "https://github.com/etharrra" },
	{ label: "LinkedIn", marker: "↗", href: "https://linkedin.com/in/etharrra" },
	{ label: "Resume", marker: "↗", href: portfolioContent.hero.links.find((link) => link.label === "Resume")?.href },
	{ label: "Bangkok, Thailand", marker: "•" }
];

function ContactLinkRow({ item }) {
	const content = (
		<>
			<span>{item.label.toUpperCase()}</span>
			<span aria-hidden="true">{item.marker}</span>
		</>
	);

	if (item.href) {
		const isExternal = item.href.startsWith("http");

		return (
			<a
				aria-label={`${item.label} link`}
				className="contact-link-row"
				data-primary={item.label === "Email" ? "true" : undefined}
				href={item.href}
				{...(isExternal ? { rel: "noreferrer noopener", target: "_blank" } : {})}
			>
				{content}
			</a>
		);
	}

	return <div className="contact-link-row">{content}</div>;
}

export default function ContactSection() {
	return (
		<section className="contact-section" id="contact" aria-labelledby="contact-title">
			<div className="contact-desktop">
				<p className="contact-label">CONTACT</p>
				<h2 id="contact-title">
					Backend-heavy product? Let&apos;s make the complex parts practical.
				</h2>
				<p className="contact-closing">
					If you&apos;re building a backend-heavy product and need someone who
					can make complex systems practical, I&apos;d be glad to talk.
				</p>
				<div className="contact-links" aria-label="Contact links">
					{contactLinks.map((item) => (
						<ContactLinkRow key={item.label} item={item} />
					))}
				</div>
				<p className="contact-footer">THAR HTOO / BACKEND DEVELOPER / 2026</p>
			</div>

			<div className="contact-mobile">
				<p className="contact-label">CONTACT</p>
				<h2>Backend-heavy product? Let&apos;s make the complex parts practical.</h2>
				<p className="contact-closing">
					If you&apos;re building a backend-heavy product and need someone who
					can make complex systems practical, I&apos;d be glad to talk.
				</p>
				<div className="contact-links" aria-label="Mobile contact links">
					{contactLinks.map((item) => (
						<ContactLinkRow key={item.label} item={item} />
					))}
				</div>
				<p className="contact-footer">THAR HTOO / BACKEND DEVELOPER / 2026</p>
			</div>
		</section>
	);
}
