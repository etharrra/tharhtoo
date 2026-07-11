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
const mobileMetaRows = [
	(heroMeta) => heroMeta[0],
	(heroMeta) =>
		`${heroMeta[1]} / ${heroMeta[2]} / ${heroMeta[3]} / ${heroMeta[4]}`
];

function readLocation() {
	return {
		pathname: window.location.pathname || "/",
		hash: window.location.hash || "#home",
	};
}

function parseDetailPath(pathname) {
	const segments = pathname.split("/").filter(Boolean);

	if (segments[0] === "project-details") {
		return {
			route: "project-details",
			selectedId: decodeURIComponent(segments[1] ?? ""),
		};
	}

	if (segments[0] === "experience-details") {
		return {
			route: "experience-details",
			selectedId: decodeURIComponent(segments[1] ?? ""),
		};
	}

	return {
		route: "home",
		selectedId: "",
	};
}

export default function App() {
	const { hero } = portfolioContent;
	const mobileMeta = mobileMetaRows.map((formatRow) => formatRow(hero.meta));
	const [locationState, setLocationState] = useState(readLocation);
	const { pathname, hash } = locationState;
	const { route, selectedId } = parseDetailPath(pathname);

	useEffect(() => {
		const handleLocationChange = () => setLocationState(readLocation());
		window.addEventListener("popstate", handleLocationChange);
		window.addEventListener("hashchange", handleLocationChange);

		return () => {
			window.removeEventListener("popstate", handleLocationChange);
			window.removeEventListener("hashchange", handleLocationChange);
		};
	}, []);

	useEffect(() => {
		if (route !== "home") {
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

	if (route === "project-details") {
		return (
			<main className="app">
				<ProjectDetailsPage initialProjectNumber={selectedId} />
			</main>
		);
	}

	if (route === "experience-details") {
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
