"use client";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

const ViewContext = createContext<number | null>(null);

export function ViewProvider({ children }: { children: ReactNode }) {
	const [views, setViews] = useState<number>(0);
	const apiBase = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");

	useEffect(() => {
		if (!apiBase) return;
		const controller = new AbortController();

		async function getViews() {
			try {
				const response = await fetch(`${apiBase}/reaction`, {
					credentials: "include",
					signal: controller.signal,
				});
				if (!response.ok) return;
				const data = await response.json();
				const count = Number(data?.values?.views);
				if (Number.isFinite(count)) setViews(count);
			} catch {
				// Analytics are optional; the page should work if the API is offline.
			}
		}

		void getViews();
		return () => controller.abort();
	}, [apiBase]);

	return <ViewContext.Provider value={views}>{children}</ViewContext.Provider>;
}

export function useViewContext() {
	const context = useContext(ViewContext);
	if (context === null) {
		throw new Error("ViewContext must be used within ViewProvider");
	}
	return context;
}
