import { useEffect, useState } from "react";

function getInitialTheme() {
	try {
		const stored = localStorage.getItem("theme");
		if (stored === "dark" || stored === "light") return stored;
		return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
	} catch {
		return "light";
	}
}

export default function ThemeToggle({ className = "" }) {
	const [theme, setTheme] = useState(() => {
		if (typeof window === "undefined") return "light";
		const el = document.documentElement.getAttribute("data-theme");
		if (el === "dark" || el === "light") return el;
		return getInitialTheme();
	});

	useEffect(() => {
		document.documentElement.setAttribute("data-theme", theme);
	}, [theme]);

	function toggleTheme() {
		const next = theme === "dark" ? "light" : "dark";
		setTheme(next);
		try {
			localStorage.setItem("theme", next);
		} catch {}
	}

	// keep in sync if system changes and no manual override — manual wins
	useEffect(() => {
		const mql = window.matchMedia("(prefers-color-scheme: dark)");
		const onChange = (e) => {
			try {
				if (!localStorage.getItem("theme")) {
					setTheme(e.matches ? "dark" : "light");
				}
			} catch {}
		};
		if (mql.addEventListener) {
			mql.addEventListener("change", onChange);
			return () => mql.removeEventListener("change", onChange);
		}
		// Safari <14 fallback
		mql.addListener(onChange);
		return () => mql.removeListener(onChange);
	}, []);

	const isDark = theme === "dark";
	return (
		<button
			type="button"
			className={`theme-toggle ${className}`.trim()}
			aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
			aria-pressed={isDark}
			onClick={toggleTheme}
		>
			{isDark ? "LIGHT" : "DARK"}
		</button>
	);
}
