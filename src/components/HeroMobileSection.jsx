import { useState } from "react";

function getNavHref(item) {
	return `/#${item.toLowerCase()}`;
}

export default function HeroMobileSection({ hero, mobileMeta, navItems = [] }) {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<section className="hero-mobile" id="home" aria-labelledby="hero-mobile-title">
			<nav className="hero-mobile-nav" aria-label="Mobile identity">
				<a className="hero-mobile-wordmark" href="/#home">
					THAR HTOO
				</a>
				<button
					aria-controls="hero-mobile-menu"
					aria-expanded={isMenuOpen}
					className="hero-mobile-menu-button"
					onClick={() => setIsMenuOpen((open) => !open)}
					type="button"
				>
					{isMenuOpen ? "CLOSE" : "MENU"}
				</button>
			</nav>

			{isMenuOpen && (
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
			)}

			<p className="hero-mobile-kicker">BACKEND SPECIALIST / 5+ YEARS</p>

			<div className="hero-mobile-heading">
				<h1 id="hero-mobile-title">{hero.name}</h1>
				<p>{hero.role}</p>
			</div>

			<p className="hero-mobile-lead">{hero.lead}</p>

			<div
				className="hero-mobile-portrait"
				aria-label="Portrait of Thar Htoo"
			/>

			<div className="hero-mobile-meta" aria-label="Mobile profile metadata">
				{mobileMeta.map((item) => (
					<div key={item} className="hero-mobile-meta-row">
						{item}
					</div>
				))}
			</div>
		</section>
	);
}
