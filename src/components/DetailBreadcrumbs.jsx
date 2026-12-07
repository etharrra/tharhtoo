export default function DetailBreadcrumbs({ section, current }) {
	return (
		<nav className="detail-breadcrumbs" aria-label="Breadcrumb">
			<a href="/">Home</a>
			<span aria-hidden="true">/</span>
			<a href={`/#${section.toLowerCase()}`}>{section}</a>
			<span aria-hidden="true">/</span>
			<span aria-current="page">{current}</span>
		</nav>
	);
}
