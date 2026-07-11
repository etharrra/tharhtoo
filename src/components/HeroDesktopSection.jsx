import { useEffect, useState } from "react";

function HeroLink({ label, href }) {
	return (
		<a className="hero-link" href={href} rel="noreferrer" target="_blank">
			<span>{label.toUpperCase()}</span>
			<span aria-hidden="true">↗</span>
		</a>
	);
}

export default function HeroDesktopSection({ hero, navItems }) {
	const [isScrolled, setIsScrolled] = useState(false);

	useEffect(() => {
		const updateScrolledState = () => setIsScrolled(window.scrollY > 8);

		updateScrolledState();
		window.addEventListener("scroll", updateScrolledState, { passive: true });
		return () => window.removeEventListener("scroll", updateScrolledState);
	}, []);

	return (
		<section className="hero hero-desktop" id="home" aria-labelledby="hero-title">
			<div className="hero-grid-line hero-grid-line-left" />
			<div className="hero-grid-line hero-grid-line-right" />
			<div className="hero-grid-line hero-grid-line-bottom" />

			<nav
				className="hero-nav"
				aria-label="Primary navigation"
				data-scrolled={isScrolled}
			>
				<a className="hero-wordmark" href="/#home">
					THAR HTOO / BACKEND
				</a>
				<div className="hero-nav-links">
					{navItems.map((item) => (
						<a key={item} href={`/#${item.toLowerCase()}`}>
							{item.toUpperCase()}
						</a>
					))}
				</div>
			</nav>

			<div className="hero-heading-block">
				<p className="hero-kicker">BACKEND SPECIALIST / 5+ YEARS</p>
				<h1 id="hero-title">
					<span>{hero.name}</span>
					<span>{hero.role}</span>
				</h1>
			</div>

			<div className="hero-portrait" aria-label="Portrait of Thar Htoo" />
			<div className="hero-bronze-marker" aria-hidden="true" />

			<div className="hero-intro">
				<p className="hero-lead">{hero.lead}</p>
				<p className="hero-support">
					My work sits behind product surfaces: APIs that stay predictable,
					jobs that keep moving, imports that survive messy data, and
					infrastructure that makes complex systems practical for teams.
				</p>
			</div>

			<div className="hero-meta" aria-label="Profile metadata">
				{hero.meta.map((item) => (
					<span key={item}>{item}</span>
				))}
			</div>

			<div className="hero-links" aria-label="Contact links">
				{hero.links.map((link) => (
					<HeroLink key={link.label} {...link} />
				))}
			</div>
		</section>
	);
}
