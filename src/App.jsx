import { useEffect, useState } from "react";
import { portfolioContent } from "./content.js";
import HeroSection from "./components/HeroSection.jsx";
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
	(heroMeta) => heroMeta.slice(1).filter(Boolean).join(" / ")
];

function readDesktopScale() {
	if (window.innerWidth < 768 || window.innerWidth >= 1440) {
		return 1;
	}

	return window.innerWidth / 1440;
}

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
	const [desktopScale, setDesktopScale] = useState(readDesktopScale);
	const { pathname, hash } = locationState;
	const { route, selectedId } = parseDetailPath(pathname);

	useEffect(() => {
		const updateDesktopScale = () => setDesktopScale(readDesktopScale());
		window.addEventListener("resize", updateDesktopScale, { passive: true });

		return () => window.removeEventListener("resize", updateDesktopScale);
	}, []);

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

	useEffect(() => {
		if (route === "project-details") {
			document.title = "Projects — Thar Htoo | Backend Developer";
		} else if (route === "experience-details") {
			document.title = "Experience — Thar Htoo | Backend Developer";
		} else {
			document.title = "Thar Htoo | Backend Developer";
		}
		const desc = document.querySelector('meta[name="description"]');
		if (desc) {
			if (route === "project-details") desc.setAttribute("content", "Detailed project notes for backend-heavy work — Thar Htoo.");
			else if (route === "experience-details") desc.setAttribute("content", "Role history with context — Thar Htoo.");
			else desc.setAttribute("content", "Portfolio of Thar Htoo, a backend developer focused on Laravel, Node.js, Python, production APIs, AI-assisted workflows, and data-intensive systems.");
		}
	}, [route]);

	useEffect(() => {
		const onNotFound = () => {
			if (route !== "home" && route !== "project-details" && route !== "experience-details") {
				window.history.replaceState(null, "", "/");
				setLocationState(readLocation());
			}
		};
		onNotFound();
	}, [route]);

	if (route === "project-details") {
		return (
			<main className="app" style={{ "--desktop-scale": desktopScale }}>
				<ProjectDetailsPage initialProjectNumber={selectedId} />
			</main>
		);
	}

	if (route === "experience-details") {
		return (
			<main className="app" style={{ "--desktop-scale": desktopScale }}>
				<ExperienceDetailsPage initialRoleNumber={selectedId} />
			</main>
		);
	}

	return (
		<main className="app" style={{ "--desktop-scale": desktopScale }}>
			<HeroSection hero={hero} mobileMeta={mobileMeta} navItems={navItems} />
			<ProjectLedgerSection />
			<AboutSection />
			<ExperienceSection />
			<SkillsSection />
			<ContactSection />
		</main>
	);
}
