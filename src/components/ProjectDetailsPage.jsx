import { useEffect, useMemo, useState } from "react";
import ContactSection from "./ContactSection.jsx";
import { resumeProjectDetails, featuredProjectIds } from "../content.js";

const detailNav = ["Home", "About", "Projects", "Experience", "Contact"];

function buildProjectPath(projectId) {
	return `/project-details/${encodeURIComponent(projectId)}`;
}

function ProjectDetailsNav() {
	return (
		<nav className="project-details-nav" aria-label="Project details navigation">
			{detailNav.map((item) => (
				<a key={item} href={`/#${item.toLowerCase()}`}>
					{item.toUpperCase()}
				</a>
			))}
		</nav>
	);
}

function ProjectDetailsMobileHeader({ isMenuOpen, onToggle }) {
	return (
		<header className="project-details-mobile-header">
			<nav className="project-details-mobile-nav" aria-label="Project menu">
				<a href="/#home">THAR HTOO</a>
				<button
					aria-controls="project-details-mobile-menu"
					aria-expanded={isMenuOpen}
					className="project-details-mobile-menu-button"
					onClick={onToggle}
					type="button"
				>
					{isMenuOpen ? "CLOSE" : "MENU"}
				</button>
			</nav>

			{isMenuOpen ? (
				<div
					className="project-details-mobile-menu"
					id="project-details-mobile-menu"
				>
					{detailNav.map((item) => (
						<a href={`/#${item.toLowerCase()}`} key={item} onClick={onToggle}>
							<span>{item.toUpperCase()}</span>
							<span>-&gt;</span>
						</a>
					))}
				</div>
			) : null}

			<div className="project-details-mobile-rule" />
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
						<li key={`${project.id}-resp-${idx}`}>- {item}</li>
					))}
				</ul>
			</div>

			<div className="project-details-case-block">
				<p className="project-details-case-label">TECHNOLOGIES</p>
				<p className="project-details-technologies">{project.technologies}</p>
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
			// ponytail: replace for initial load, push for user nav (back button works)
			const isInitial = initialProjectNumber && window.location.pathname.includes(encodeURIComponent(initialProjectNumber));
			if (isInitial || window.history.length <= 1) {
				window.history.replaceState(null, "", nextPath);
			} else {
				window.history.pushState(null, "", nextPath);
			}
		}
	}, [activeProject, initialProjectNumber]);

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
					<a className="project-details-brand" href="/#home">
						THAR HTOO / PROJECTS
					</a>
					<ProjectDetailsNav />
					<div className="project-details-nav-rule" />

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
