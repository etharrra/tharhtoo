import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle.jsx";

function HeroLink({ label, href }) {
	const isExternal = href.startsWith("http");

	return (
		<a
			aria-label={`${label} link`}
			className="hero-link"
			href={href}
			{...(isExternal ? { rel: "noreferrer noopener", target: "_blank" } : {})}
		>
			<span>{label.toUpperCase()}</span>
			<span aria-hidden="true">↗</span>
		</a>
	);
}

function getNavHref(item) {
	return `/#${item.toLowerCase()}`;
}

export default function HeroSection({ hero, mobileMeta, navItems = [] }) {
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
					<a className="hero-wordmark" href="/#home">
						THAR HTOO / BACKEND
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
					<p className="hero-kicker">BACKEND SPECIALIST / 5+ YEARS</p>
					<h1 id="hero-title">
						<span>{hero.name}</span>
						<span>{hero.role}</span>
					</h1>
				</div>

				<div className="hero-portrait" aria-label="Portrait of Thar Htoo" />
				<div className="hero-bronze-marker" aria-hidden="true" />

				<div className="hero-intro">
					{(() => {
						const parts = hero.lead.split(" with ");
						const leadText = parts[0] ? `${parts[0]}.` : hero.lead;
						const stackRaw = parts[1] ? parts[1].replace(/\.$/, "") : "";
						const stackItems = stackRaw
							? stackRaw
									.replace(/\s+and\s+/i, ", ")
									.split(",")
									.map((s) => s.trim())
									.filter(Boolean)
							: [];
						return (
							<>
								<p className="hero-lead">{leadText}</p>
								{stackItems.length ? (
									<p className="hero-stack" aria-label="Core stack">
										{stackItems.map((item, i) => (
											<span key={item}>
												{item.toUpperCase()}
												{i < stackItems.length - 1 ? (
													<span aria-hidden="true" className="hero-stack-sep">
														{" "}
														·{" "}
													</span>
												) : null}
											</span>
										))}
									</p>
								) : null}
							</>
						);
					})()}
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
			</div>

			<div className="hero-mobile" aria-labelledby="hero-mobile-title">
				<nav className="hero-mobile-nav" aria-label="Mobile identity">
					<a className="hero-mobile-wordmark" href="/#home">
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

				<p className="hero-mobile-kicker">BACKEND SPECIALIST / 5+ YEARS</p>

				<div className="hero-mobile-heading">
					<h1 id="hero-mobile-title">{hero.name}</h1>
					<p>{hero.role}</p>
				</div>

				<p className="hero-mobile-lead">{hero.mobileLead ?? hero.lead}</p>

				<a className="hero-mobile-cta" href="/#projects">
					<span>VIEW PROJECTS</span>
					<span aria-hidden="true">-&gt;</span>
				</a>

				<img
					className="hero-mobile-portrait"
					src="/th_profile.webp"
					alt="Portrait of Thar Htoo"
					loading="lazy"
					decoding="async"
					fetchPriority="low"
				/>

				<div className="hero-mobile-meta" aria-label="Mobile profile metadata">
					{mobileMeta.map((item) => (
						<div key={item} className="hero-mobile-meta-row">
							{item}
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
