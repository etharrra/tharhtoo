import { useEffect, useMemo, useState } from "react";
import ContactSection from "./ContactSection.jsx";
import { resumeProjectDetails } from "../content.js";

const detailNav = ["Home", "About", "Experience", "Contact"];

function buildProjectHash(number) {
	return `#project-details/${encodeURIComponent(number)}`;
}

function ProjectDetailsNav() {
	return (
		<nav className="project-details-nav" aria-label="Project details navigation">
			{detailNav.map((item) => (
				<a key={item} href={`#${item.toLowerCase()}`}>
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
				<a href="#home">THAR HTOO</a>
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
						<a href={`#${item.toLowerCase()}`} key={item} onClick={onToggle}>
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

function ProjectIndex({ mobile = false, projects, activeProjectNumber, onSelect }) {
	return (
		<div className={mobile ? "project-details-mobile-index" : "project-details-index"}>
			{mobile ? <p className="project-details-index-label">More projects</p> : null}
			{projects.map((project) => {
				const isActive = project.number === activeProjectNumber;
				return (
					<button
						className="project-details-index-row"
						data-active={isActive}
						key={project.number}
						onClick={() => onSelect(project.number)}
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
					{project.responsibilities.map((item) => (
						<li key={item}>- {item}</li>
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
	const firstProjectNumber = projects[0]?.number ?? "01";
	const [activeProjectNumber, setActiveProjectNumber] = useState(
		initialProjectNumber || firstProjectNumber
	);
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const activeProject =
		projects.find((project) => project.number === activeProjectNumber) ?? projects[0];

	useEffect(() => {
		if (!initialProjectNumber) {
			return;
		}

		setActiveProjectNumber((current) =>
			current === initialProjectNumber ? current : initialProjectNumber
		);
	}, [initialProjectNumber]);

	useEffect(() => {
		if (!activeProject) {
			return;
		}

		const nextHash = buildProjectHash(activeProject.number);
		if (window.location.hash !== nextHash) {
			window.history.replaceState(null, "", nextHash);
		}
	}, [activeProject]);

	return (
		<>
			<section
				className="project-details-page"
				aria-labelledby="project-details-title"
			>
				<div className="project-details-desktop">
					<a className="project-details-brand" href="#home">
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
						activeProjectNumber={activeProject?.number}
						onSelect={setActiveProjectNumber}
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
						activeProjectNumber={activeProject?.number}
						onSelect={(projectNumber) => {
							setActiveProjectNumber(projectNumber);
							setIsMenuOpen(false);
						}}
					/>
				</div>
			</section>

			<ContactSection />
		</>
	);
}
