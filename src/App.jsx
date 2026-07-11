import { useEffect, useState } from "react";
import { portfolioContent } from "./content.js";
import HeroDesktopSection from "./components/HeroDesktopSection.jsx";
import HeroMobileSection from "./components/HeroMobileSection.jsx";
import ProjectLedgerSection from "./components/ProjectLedgerSection.jsx";
import AboutSection from "./components/AboutSection.jsx";
import ExperienceSection from "./components/ExperienceSection.jsx";
import SkillsSection from "./components/SkillsSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import ProjectDetailsPage from "./components/ProjectDetailsPage.jsx";
import ExperienceDetailsPage from "./components/ExperienceDetailsPage.jsx";

const navItems = ["Projects", "About", "Experience", "Contact"];
const detailPrefixes = ["#project-details", "#experience-details"];
const mobileMetaRows = [
	(heroMeta) => heroMeta[0],
	(heroMeta) =>
		`${heroMeta[1]} / ${heroMeta[2]} / ${heroMeta[3]} / ${heroMeta[4]}`
];

function parseDetailHash(hash) {
	const [route, selectedId = ""] = hash.split("/");
	return { route, selectedId: decodeURIComponent(selectedId) };
}

export default function App() {
	const { hero } = portfolioContent;
	const mobileMeta = mobileMetaRows.map((formatRow) => formatRow(hero.meta));
	const [hash, setHash] = useState(() => window.location.hash || "#home");
	const { route, selectedId } = parseDetailHash(hash);

	useEffect(() => {
		const handleHashChange = () => setHash(window.location.hash || "#home");
		window.addEventListener("hashchange", handleHashChange);
		return () => window.removeEventListener("hashchange", handleHashChange);
	}, []);

	useEffect(() => {
		if (detailPrefixes.includes(route)) {
			window.scrollTo({ top: 0, left: 0, behavior: "auto" });
			return;
		}

		const targetId = hash.slice(1) || "home";
		const frame = requestAnimationFrame(() => {
			if (targetId === "home") {
				window.scrollTo({ top: 0, left: 0, behavior: "auto" });
				return;
			}

			document.getElementById(targetId)?.scrollIntoView({
				block: "start",
				behavior: "auto",
			});
		});

		return () => cancelAnimationFrame(frame);
	}, [hash, route]);

	if (route === "#project-details") {
		return (
			<main className="app">
				<ProjectDetailsPage initialProjectNumber={selectedId} />
			</main>
		);
	}

	if (route === "#experience-details") {
		return (
			<main className="app">
				<ExperienceDetailsPage initialRoleNumber={selectedId} />
			</main>
		);
	}

	return (
		<main className="app">
			<HeroDesktopSection hero={hero} navItems={navItems} />
			<HeroMobileSection hero={hero} mobileMeta={mobileMeta} navItems={navItems} />
			<ProjectLedgerSection />
			<AboutSection />
			<ExperienceSection />
			<SkillsSection />
			<ContactSection />
		</main>
	);
}
