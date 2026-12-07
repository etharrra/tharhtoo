import { useEffect, useMemo, useRef, useState } from "react";
import ContactSection from "./ContactSection.jsx";
import DetailBreadcrumbs from "./DetailBreadcrumbs.jsx";
import { setPageMetadata } from "../pageMetadata.js";
import ThemeToggle from "./ThemeToggle.jsx";
import { resumeProjectDetails, featuredProjectIds, signatureFitoutCaseStudy, portfolioContent } from "../content.js";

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
				THAR HTOO
			</a>
			<div className="hero-nav-links">
				{detailNav.map((item) => (
					<a key={item} href={getNavHref(item)}>
						{item.toUpperCase()}
					</a>
				))}
				<a href={portfolioContent.cv.href} download>{portfolioContent.cv.label.toUpperCase()}</a>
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
					<a className="detail-mobile-cv" href={portfolioContent.cv.href} download>{portfolioContent.cv.label.toUpperCase()}</a>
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
	const groups = [
		["Engineering projects", projects.filter((project) => !project.category)],
		["Personal projects", projects.filter((project) => project.category)],
	];
	return (
		<div className={mobile ? "project-details-mobile-index" : "project-details-index"}>
			{groups.map(([label, entries]) => (
				<div key={label} className="project-index-group">
					<h2 className="project-details-index-label">{label}</h2>
					{entries.map((project) => {
						const isActive = project.id === activeProjectId;
						return (
							<button
								aria-current={isActive ? "page" : undefined}
								className="project-details-index-row"
								data-active={isActive}
								key={project.id}
								onClick={() => onSelect(project.id)}
								type="button"
							>
								{project.number && <span>{project.number}</span>}
								<p>{project.title}</p>
							</button>
						);
					})}
				</div>
			))}
		</div>
	);
}

function CaseStudy({ project, mobile = false, headingRef }) {
	const study = project.id === featuredProjectIds.signatureFitout ? signatureFitoutCaseStudy : null;
	return (
		<article className={mobile ? "project-details-mobile-case" : "project-details-case"}>
			<div className="project-details-case-header">
				{project.number && <p>{project.number}</p>}
				<h2 ref={headingRef} tabIndex={mobile ? -1 : undefined}>{project.title}</h2>
			</div>

			<div className="project-details-case-block">
				<h3 className="project-details-case-label">{project.category ? "Project goal" : "Business problem"}</h3>
				<p className="project-details-objective">{study?.problem ?? project.objective}</p>
			</div>

			{study && (
				<figure className="project-details-case-block case-workflow">
					<figcaption className="project-details-case-label">System overview · Conceptual workflow</figcaption>
					<ol>
						{study.workflow.map((step) => <li key={step}>{step}</li>)}
					</ol>
				</figure>
			)}

			<div className="project-details-case-block">
				<h3 className="project-details-case-label">My contributions</h3>
				<ul className="project-details-responsibilities">
					{project.responsibilities.map((item, idx) => (
						<li key={`${project.id}-resp-${idx}`}>{item}</li>
					))}
				</ul>
			</div>

			<div className="project-details-case-block">
				<h3 className="project-details-case-label">Technology stack</h3>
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
	const mobileHeading = useRef(null);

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
		setPageMetadata(`${activeProject.title} — ${portfolioContent.pageTitle}`, activeProject.objective);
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
				aria-label="Engineering Case Studies"
			>
				<div className="project-details-desktop">
					<ProjectDetailsNav isScrolled={isScrolled} />

					<DetailBreadcrumbs section="Projects" current={activeProject?.title} />
					<h1>Engineering Case Studies</h1>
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
						<DetailBreadcrumbs section="Projects" current={activeProject?.title} />
						<h1>Engineering Case Studies</h1>
					</div>

					{activeProject ? <CaseStudy mobile project={activeProject} headingRef={mobileHeading} /> : null}
					<ProjectIndex
						mobile
						projects={projects}
						activeProjectId={activeProject?.id}
						onSelect={(projectId) => {
							setActiveProjectId(projectId);
							requestAnimationFrame(() => mobileHeading.current?.focus());
						}}
					/>
				</div>
			</section>

			<ContactSection />
		</>
	);
}
