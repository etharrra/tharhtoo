import { portfolioContent } from "../content.js";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle.jsx";

function HeroActions({ mobile = false }) {
	const { cv } = portfolioContent;
	const className = mobile ? "hero-mobile-cta" : "hero-link";

	return (
		<div className={mobile ? "hero-mobile-actions" : "hero-links"}>
			<a className={className} href="/#projects">
				<span>View Projects</span><span aria-hidden="true">→</span>
			</a>
			<a className={`${className} cv-action`} href={cv.href} download>
				<span>{cv.label}</span><span aria-hidden="true">↓</span>
			</a>
		</div>
	);
}

function getNavHref(item) {
	return `/#${item.toLowerCase()}`;
}

export default function HeroSection({ hero, navItems = [] }) {
	const [isScrolled, setIsScrolled] = useState(false);
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	useEffect(() => {
		const updateScrolledState = () => setIsScrolled(window.scrollY > 8);

		updateScrolledState();
		window.addEventListener("scroll", updateScrolledState, { passive: true });
		return () => window.removeEventListener("scroll", updateScrolledState);
	}, []);

	useEffect(() => {
		if (!isMenuOpen) return;
		const onKey = (e) => { if (e.key === "Escape") setIsMenuOpen(false); };
		window.addEventListener("keydown", onKey);
		const prev = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			window.removeEventListener("keydown", onKey);
			document.body.style.overflow = prev;
		};
	}, [isMenuOpen]);

	return (
		<section className="hero-section" id="home" aria-label="Introduction">
			<div className="hero hero-desktop" aria-labelledby="hero-title">
				<div className="hero-grid-line hero-grid-line-left" />
				<div className="hero-grid-line hero-grid-line-right" />
				<div className="hero-grid-line hero-grid-line-bottom" />

				<nav
					className="hero-nav"
					aria-label="Primary navigation"
					data-scrolled={isScrolled}
				>
					<a className="hero-wordmark" href="/">
						{hero.name.toUpperCase()}
					</a>
					<div className="hero-nav-links">
						{navItems.map((item) => (
							<a key={item} href={getNavHref(item)}>
								{item.toUpperCase()}
							</a>
						))}
						<ThemeToggle />
					</div>
				</nav>

				<div className="hero-heading-block">
					<p className="hero-kicker">{hero.kicker.toUpperCase()}</p>
					<h1 id="hero-title">
						<span>{hero.name}</span>
						<span>{hero.role}</span>
					</h1>
				</div>

				<div className="hero-portrait" role="img" aria-label="Portrait of Thar Htoo" />
				<div className="hero-bronze-marker" aria-hidden="true" />

				<div className="hero-intro">
					<p className="hero-lead">{hero.lead}</p>
					<p className="hero-stack">{hero.stack.join(" · ")}</p>
					<p className="hero-support">{hero.intro}</p>
				</div>

				<div className="hero-meta" aria-label="Profile metadata">
					{hero.meta.map((item) => (
						<span key={item}>{item}</span>
					))}
				</div>

				<HeroActions />
			</div>

			<div className="hero-mobile" aria-labelledby="hero-mobile-title">
				<nav className="hero-mobile-nav" aria-label="Mobile identity">
					<a className="hero-mobile-wordmark" href="/">
						THAR HTOO
					</a>
					<div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
						<ThemeToggle />
						<button
							aria-controls="hero-mobile-menu"
							aria-expanded={isMenuOpen}
							className="hero-mobile-menu-button"
							onClick={() => setIsMenuOpen((open) => !open)}
							type="button"
						>
							{isMenuOpen ? "CLOSE" : "MENU"}
						</button>
					</div>
				</nav>

				{isMenuOpen ? (
					<div className="hero-mobile-menu" id="hero-mobile-menu">
						{navItems.map((item) => (
							<a
								href={getNavHref(item)}
								key={item}
								onClick={() => setIsMenuOpen(false)}
							>
								<span>{item.toUpperCase()}</span>
								<span>-&gt;</span>
							</a>
						))}
					</div>
				) : null}

				<p className="hero-mobile-kicker">{hero.kicker.toUpperCase()}</p>

				<div className="hero-mobile-heading">
					<h1 id="hero-mobile-title">{hero.name}</h1>
					<p>{hero.role}</p>
				</div>

				<p className="hero-mobile-lead">{hero.lead}</p>
				<p className="hero-stack">{hero.stack.join(" · ")}</p>
				<HeroActions mobile />

				<div className="hero-mobile-portrait" role="img" aria-label="Portrait of Thar Htoo" />

				<div className="hero-mobile-meta" aria-label="Profile metadata">
					{hero.meta.map((item) => (
						<div key={item} className="hero-mobile-meta-row">
							{item}
						</div>
					))}
				</div>
			</div>
			<dl className="professional-highlights" aria-label="Professional highlights">
				{portfolioContent.highlights.map(([value, label]) => (
					<div key={label}>
						<dt>{label}</dt>
						<dd>{value}</dd>
					</div>
				))}
			</dl>
		</section>
	);
}
