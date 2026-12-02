"use client";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import ThemeContextType from "@/types/ThemeContextType";

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
	const [isDark, setIsDark] = useState<boolean>(false);
	const [hasLoadedTheme, setHasLoadedTheme] = useState(false);

	useEffect(() => {
		try {
			const savedTheme = window.localStorage.getItem("kedt-theme");
			if (savedTheme === "dark") setIsDark(true);
			if (savedTheme === "light") setIsDark(false);
		} catch {
			// The site remains usable when browser storage is unavailable.
		} finally {
			setHasLoadedTheme(true);
		}
	}, []);

	useEffect(() => {
		if (!hasLoadedTheme) return;
		try {
			window.localStorage.setItem("kedt-theme", isDark ? "dark" : "light");
		} catch {
			// Theme switching still works for the current session.
		}
	}, [hasLoadedTheme, isDark]);

	return (
		<body className="site-shell" data-theme={isDark ? "dark" : "light"}>
			<ThemeContext.Provider value={{ isDark, setIsDark }}>
				{children}
			</ThemeContext.Provider>
		</body>
	);
}

export function useThemeContext(): ThemeContextType {
	const context = useContext(ThemeContext);
	if (!context) {
		throw new Error("useThemeContext must be used within ThemeProvider");
	}
	return context;
}
