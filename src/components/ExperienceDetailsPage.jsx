import { useEffect, useMemo, useRef, useState } from "react";
import ContactSection from "./ContactSection.jsx";
import DetailBreadcrumbs from "./DetailBreadcrumbs.jsx";
import { setPageMetadata } from "../pageMetadata.js";
import ThemeToggle from "./ThemeToggle.jsx";
import {
	experienceCompanyLinks,
	experienceDetailContext,
	experienceProjects,
	portfolioContent,
	resumeExperienceDetails,
} from "../content.js";

const detailNav = ["Projects", "About", "Experience", "Contact"];

function buildExperienceHash(number) {
	return `/experience-details/${encodeURIComponent(number)}`;
}

function getNavHref(item) {
	return `/#${item.toLowerCase()}`;
}

function ExperienceDetailsNav({ isScrolled }) {
	return (
		<nav className="hero-nav hero-nav--detail" aria-label="Experience details navigation" data-scrolled={isScrolled}>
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

function ExperienceDetailsMobileHeader({ isMenuOpen, onToggle }) {
	return (
		<header className="hero-mobile" style={{ display: "block", padding: "0 0 0" }}>
			<nav className="hero-mobile-nav" aria-label="Experience menu">
				<a className="hero-mobile-wordmark" href="/">
					THAR HTOO
				</a>
				<div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
					<a className="detail-mobile-cv" href={portfolioContent.cv.href} download>{portfolioContent.cv.label.toUpperCase()}</a>
					<ThemeToggle />
					<button
						aria-controls="experience-details-mobile-menu"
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
				<div className="hero-mobile-menu" id="experience-details-mobile-menu">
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

function ExperienceIndex({
	activeNumber,
	mobile = false,
	roles,
	onSelect,
}) {
	return (
		<div
			className={
				mobile ? "experience-details-mobile-index" : "experience-details-index"
			}
		>
			{mobile ? (
				<p className="experience-details-index-label">More experience</p>
			) : null}
			{roles.map((role) => {
				const isActive = role.number === activeNumber;
				// ponytail: sidebar is cleaner with first period only; detail keeps full dual
				const firstPeriod = role.period.split(" / ")[0].trim();
				const firstMeta = role.mobileIndexMeta.split(" / ")[0].trim();

				return (
					<button
						className="experience-details-index-row"
						aria-current={isActive ? "page" : undefined}
						data-active={isActive}
						key={role.number}
						onClick={() => onSelect(role.number)}
						type="button"
					>
						{mobile ? (
							<>
								<span>{role.number}</span>
								<div>
									<p>{role.mobileCompany ?? role.company}</p>
									<small>{firstMeta}</small>
								</div>
							</>
						) : (
							<>
								<small>{firstPeriod}</small>
								<p>{role.company}</p>
							</>
						)}
					</button>
				);
			})}
		</div>
	);
}

function ExperienceCase({ mobile = false, role, headingRef }) {
	const responsibilities = mobile
		? role.mobileResponsibilities ?? role.responsibilities
		: role.responsibilities;
	const tools = mobile ? role.mobileTools ?? role.tools : role.tools;

	return (
		<article
			className={
				mobile ? "experience-details-mobile-case" : "experience-details-case"
			}
		>
			<div className="experience-details-case-header">
				<p>{role.number}</p>
				<div>
					<h2 ref={headingRef} tabIndex={mobile ? -1 : undefined}>{role.title}</h2>
					{experienceCompanyLinks[role.company] ? (
						<a
							className="experience-details-company-link"
							href={experienceCompanyLinks[role.company]}
							target="_blank"
							rel="noreferrer noopener"
						>
							VISIT COMPANY ↗
						</a>
					) : null}
					<p className="experience-details-case-meta">
						{role.meta.includes(" / ")
							? role.meta.split(" / ").map((part, i) => (
									<span key={i} style={{ display: "block" }}>
										{part.trim()}
									</span>
								))
							: role.meta}
					</p>
				</div>
			</div>

			<div className="experience-details-case-block">
				<h3 className="experience-details-case-label">Contributions</h3>
				<ul className="experience-details-responsibilities">
					{responsibilities.map((item, idx) => (
						<li key={`${role.number}-resp-${idx}`}>{item}</li>
					))}
				</ul>
			</div>

			{experienceProjects[role.company] && (
				<div className="experience-details-case-block">
					<h3 className="experience-details-case-label">Selected projects</h3>
					<ul className="experience-project-links">
						{experienceProjects[role.company].map(({ id, label }) => (
							<li key={id}><a href={`/project-details/${id}`}>{label} →</a></li>
						))}
					</ul>
				</div>
			)}

			<div className="experience-details-case-block">
				<h3 className="experience-details-case-label">Technologies</h3>
				<p className="experience-details-tools">{tools}</p>
			</div>
		</article>
	);
}

export default function ExperienceDetailsPage({ initialRoleNumber = "" }) {
	const roles = useMemo(
		() =>
			resumeExperienceDetails.map((role) => ({
				...role,
				title: `${role.role} - ${role.company}`,
				tools: experienceDetailContext[role.company] ?? role.tools,
			})),
		[]
	);
	const firstRoleNumber = roles[0]?.number ?? "01";
	const [activeNumber, setActiveNumber] = useState(
		initialRoleNumber || firstRoleNumber
	);
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [isScrolled, setIsScrolled] = useState(false);
	const mobileHeading = useRef(null);
	const activeRole =
		roles.find((role) => role.number === activeNumber) ?? roles[0];

	useEffect(() => {
		const updateScrolled = () => setIsScrolled(window.scrollY > 8);
		updateScrolled();
		window.addEventListener("scroll", updateScrolled, { passive: true });
		return () => window.removeEventListener("scroll", updateScrolled);
	}, []);

	useEffect(() => {
		if (!initialRoleNumber) {
			return;
		}

		setActiveNumber((current) =>
			current === initialRoleNumber ? current : initialRoleNumber
		);
	}, [initialRoleNumber]);

	useEffect(() => {
		if (!activeRole) return;
		setPageMetadata(`${activeRole.title} — ${portfolioContent.pageTitle}`, activeRole.summary);
	}, [activeRole]);

	useEffect(() => {
		if (!activeRole) {
			return;
		}

		const nextPath = buildExperienceHash(activeRole.number);
		if (window.location.pathname !== nextPath) {
			const isInitial = initialRoleNumber && window.location.pathname === buildExperienceHash(initialRoleNumber);
			if (isInitial) window.history.replaceState(null, "", nextPath);
			else window.history.pushState(null, "", nextPath);
		}
	}, [activeRole, initialRoleNumber]);

	useEffect(() => {
		const onPopState = () => {
			const parts = window.location.pathname.split("/").filter(Boolean);
			if (parts[0] === "experience-details" && parts[1]) {
				const num = decodeURIComponent(parts[1]);
				if (roles.some((r) => r.number === num)) setActiveNumber(num);
			}
		};
		window.addEventListener("popstate", onPopState);
		return () => window.removeEventListener("popstate", onPopState);
	}, [roles]);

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
				className="experience-details-page"
				aria-label="Professional Experience"
			>
				<div className="experience-details-desktop">
					<ExperienceDetailsNav isScrolled={isScrolled} />

					<DetailBreadcrumbs section="Experience" current={activeRole?.company} />
					<h1>Professional Experience</h1>
					<div className="experience-details-content-rule" />

					<ExperienceIndex
						activeNumber={activeRole?.number}
						roles={roles}
						onSelect={setActiveNumber}
					/>
					{activeRole ? <ExperienceCase role={activeRole} /> : null}
				</div>

				<div className="experience-details-mobile">
					<ExperienceDetailsMobileHeader
						isMenuOpen={isMenuOpen}
						onToggle={() => setIsMenuOpen((open) => !open)}
					/>

					<div className="experience-details-mobile-hero">
						<DetailBreadcrumbs section="Experience" current={activeRole?.company} />
						<h1>Professional Experience</h1>
					</div>

					{activeRole ? <ExperienceCase mobile role={activeRole} headingRef={mobileHeading} /> : null}
					<ExperienceIndex
						mobile
						activeNumber={activeRole?.number}
						roles={roles}
						onSelect={(roleNumber) => {
							setActiveNumber(roleNumber);
							requestAnimationFrame(() => mobileHeading.current?.focus());
						}}
					/>
				</div>
			</section>

			<ContactSection />
		</>
	);
}
