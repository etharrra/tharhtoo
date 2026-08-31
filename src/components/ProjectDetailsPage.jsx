import { useEffect, useMemo, useState } from "react";
import ContactSection from "./ContactSection.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import { resumeProjectDetails, featuredProjectIds } from "../content.js";

const detailNav = ["Projects", "About", "Experience", "Contact"];

function buildProjectPath(projectId) {
	return `/project-details/${encodeURIComponent(projectId)}`;
}

function getNavHref(item) {
	return `/#${item.toLowerCase()}`;
}

function ProjectDetailsNav({ isScrolled }) {
	return (
		<nav className="hero-nav hero-nav--detail" aria-label="Project details navigation" data-scrolled={isScrolled}>
			<a className="hero-wordmark" href="/">
				THAR HTOO / BACKEND
			</a>
			<div className="hero-nav-links">
				{detailNav.map((item) => (
					<a key={item} href={getNavHref(item)}>
						{item.toUpperCase()}
					</a>
				))}
				<ThemeToggle />
			</div>
		</nav>
	);
}

function ProjectDetailsMobileHeader({ isMenuOpen, onToggle }) {
	return (
		<header className="hero-mobile" style={{ display: "block", padding: "0 0 0" }}>
			<nav className="hero-mobile-nav" aria-label="Project menu">
				<a className="hero-mobile-wordmark" href="/">
					THAR HTOO
				</a>
				<div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
					<ThemeToggle />
					<button
						aria-controls="project-details-mobile-menu"
						aria-expanded={isMenuOpen}
						className="hero-mobile-menu-button"
						onClick={onToggle}
						type="button"
					>
						{isMenuOpen ? "CLOSE" : "MENU"}
					</button>
				</div>
			</nav>

			{isMenuOpen ? (
				<div className="hero-mobile-menu" id="project-details-mobile-menu">
					{detailNav.map((item) => (
						<a href={getNavHref(item)} key={item} onClick={onToggle}>
							<span>{item.toUpperCase()}</span>
							<span>-&gt;</span>
						</a>
					))}
				</div>
			) : null}
		</header>
	);
}

function ProjectIndex({ mobile = false, projects, activeProjectId, onSelect }) {
	return (
		<div className={mobile ? "project-details-mobile-index" : "project-details-index"}>
			{mobile ? <p className="project-details-index-label">More projects</p> : null}
			{projects.map((project) => {
				const isActive = project.id === activeProjectId;
				return (
					<button
						className="project-details-index-row"
						data-active={isActive}
						key={project.id}
						onClick={() => onSelect(project.id)}
						type="button"
					>
						<span>{project.number}</span>
						<p>{project.title}</p>
					</button>
				);
			})}
		</div>
	);
}

function CaseStudy({ project, mobile = false }) {
	return (
		<article className={mobile ? "project-details-mobile-case" : "project-details-case"}>
			<div className="project-details-case-header">
				<p>{project.number}</p>
				<h2>{project.title}</h2>
			</div>

			<div className="project-details-case-block">
				<p className="project-details-case-label">OBJECTIVE</p>
				<p className="project-details-objective">{project.objective}</p>
			</div>

			<div className="project-details-case-block">
				<p className="project-details-case-label">RESPONSIBILITIES</p>
				<ul className="project-details-responsibilities">
					{project.responsibilities.map((item, idx) => (
						<li key={`${project.id}-resp-${idx}`}>{item}</li>
					))}
				</ul>
			</div>

			<div className="project-details-case-block">
				<p className="project-details-case-label">TECHNOLOGIES</p>
				<p className="project-details-technologies">{project.technologies}</p>
				{project.links?.length ? (
					<div className="project-details-project-links">
						{project.links.map((link) => (
							<a key={link.href} href={link.href} target="_blank" rel="noreferrer noopener">
								{link.label} ↗
							</a>
						))}
					</div>
				) : null}
			</div>
		</article>
	);
}

export default function ProjectDetailsPage({ initialProjectNumber = "" }) {
	const projects = useMemo(() => resumeProjectDetails, []);
	const fallbackProjectId =
		initialProjectNumber || featuredProjectIds.signatureFitout;
	const firstProjectId = projects[0]?.id ?? fallbackProjectId;
	const [activeProjectId, setActiveProjectId] = useState(
		fallbackProjectId || firstProjectId
	);
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [isScrolled, setIsScrolled] = useState(false);

	useEffect(() => {
		const updateScrolled = () => setIsScrolled(window.scrollY > 8);
		updateScrolled();
		window.addEventListener("scroll", updateScrolled, { passive: true });
		return () => window.removeEventListener("scroll", updateScrolled);
	}, []);
	const activeProject =
		projects.find((project) => project.id === activeProjectId) ?? projects[0];

	useEffect(() => {
		if (!initialProjectNumber) {
			return;
		}

		setActiveProjectId((current) =>
			current === initialProjectNumber ? current : initialProjectNumber
		);
	}, [initialProjectNumber]);

	useEffect(() => {
		if (!activeProject) return;
		document.title = `${activeProject.title} — Projects | Thar Htoo`;
	}, [activeProject]);

	useEffect(() => {
		if (!activeProject) {
			return;
		}

		const nextPath = buildProjectPath(activeProject.id);
		if (window.location.pathname !== nextPath) {
			const isInitial = initialProjectNumber && window.location.pathname === buildProjectPath(initialProjectNumber);
			if (isInitial) {
				window.history.replaceState(null, "", nextPath);
			} else {
				window.history.pushState(null, "", nextPath);
			}
		}
	}, [activeProject, initialProjectNumber]);

	useEffect(() => {
		const onPopState = () => {
			const parts = window.location.pathname.split("/").filter(Boolean);
			if (parts[0] === "project-details" && parts[1]) {
				const id = decodeURIComponent(parts[1]);
				if (projects.some((p) => p.id === id)) setActiveProjectId(id);
			}
		};
		window.addEventListener("popstate", onPopState);
		return () => window.removeEventListener("popstate", onPopState);
	}, [projects]);

	useEffect(() => {
		if (!isMenuOpen) return;
		const onKey = (e) => { if (e.key === "Escape") setIsMenuOpen(false); };
		window.addEventListener("keydown", onKey);
		document.body.style.overflow = "hidden";
		return () => {
			window.removeEventListener("keydown", onKey);
			document.body.style.overflow = "";
		};
	}, [isMenuOpen]);

	return (
		<>
			<section
				className="project-details-page"
				aria-labelledby="project-details-title"
			>
				<div className="project-details-desktop">
					<ProjectDetailsNav isScrolled={isScrolled} />

					<p className="project-details-label">
						PROJECT DETAILS / CASE STUDY ARCHIVE
					</p>
					<h1 id="project-details-title">
						Detailed project notes for backend-heavy work.
					</h1>
					<p className="project-details-intro">
						Each project is structured for a detail page: objective,
						responsibilities, and technologies. Larger production systems get
						more room than smaller archive work.
					</p>
					<div className="project-details-content-rule" />

					<ProjectIndex
						projects={projects}
						activeProjectId={activeProject?.id}
						onSelect={setActiveProjectId}
					/>
					{activeProject ? <CaseStudy project={activeProject} /> : null}
				</div>

				<div className="project-details-mobile">
					<ProjectDetailsMobileHeader
						isMenuOpen={isMenuOpen}
						onToggle={() => setIsMenuOpen((open) => !open)}
					/>

					<div className="project-details-mobile-hero">
						<p className="project-details-label">PROJECT DETAILS</p>
						<h1>Detailed project notes for backend-heavy work.</h1>
						<p>
							A compact mobile version of the case-study archive. Each project
							keeps the same Objective, Responsibilities, and Technologies
							structure.
						</p>
					</div>

					{activeProject ? <CaseStudy mobile project={activeProject} /> : null}
					<ProjectIndex
						mobile
						projects={projects}
						activeProjectId={activeProject?.id}
						onSelect={(projectId) => {
							setActiveProjectId(projectId);
							setIsMenuOpen(false);
						}}
					/>
				</div>
			</section>

			<ContactSection />
		</>
	);
}
