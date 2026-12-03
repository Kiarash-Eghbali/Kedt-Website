"use client";

import type ReactionContextType from "@/types/ReactionContextType";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useThemeContext } from "./ThemeContext";

const ReactionContext = createContext<ReactionContextType | null>(null);

export function ReactionProvider({ children }: { children: ReactNode }) {
	const apiBase = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");
	const [views, setViews] = useState<number>(0);
	const [likes, setLike] = useState<number>(0);
	const [dislikes, setDislike] = useState<number>(0);
	const { isDark } = useThemeContext();

	useEffect(() => {
		if (!apiBase) return;
		const controller = new AbortController();

		async function getCounts() {
			try {
				const response = await fetch(`${apiBase}/reaction`, {
					method: "GET",
					cache: "no-store",
					signal: controller.signal,
				});
				if (!response.ok) return;

				const data = await response.json();
				const nextViews = Number(data?.values?.views);
				const nextLikes = Number(data?.values?.likes);
				const nextDislikes = Number(data?.values?.dislikes);
				if (Number.isFinite(nextViews)) setViews(nextViews);
				if (Number.isFinite(nextLikes)) setLike(nextLikes);
				if (Number.isFinite(nextDislikes)) setDislike(nextDislikes);
			} catch {
				// Counters are progressive enhancement; they must never block page rendering.
			}
		}

		void getCounts();
		return () => controller.abort();
	}, [apiBase]);

	async function submitReaction(type: "like" | "dislike") {
		if (!apiBase) {
			toast.info("ثبت نظر در حال حاضر در دسترس نیست", { theme: isDark ? "dark" : "light" });
			return;
		}

		try {
			const response = await fetch(`${apiBase}/reaction/${type}`, { method: "POST" });
			if (!response.ok) throw new Error("Reaction request failed");
			const data = await response.json();

			if (data.code === "LIKED_OR_DISLIKE_BEFORE") {
				toast.warning("قبلاً نظرت رو ثبت کردی", { theme: isDark ? "dark" : "light" });
				return;
			}

			const nextCount = type === "like" ? Number(data?.value?.likes) : Number(data?.value?.dislikes);
			if (Number.isFinite(nextCount)) {
				if (type === "like") setLike(nextCount);
				else setDislike(nextCount);
			}
			toast.success(type === "like" ? "لایکت ثبت شد" : "نظرت ثبت شد", { theme: isDark ? "dark" : "light" });
		} catch {
			toast.error("ارتباط با سرور برقرار نشد؛ لطفاً دوباره تلاش کن", { theme: isDark ? "dark" : "light" });
		}
	}

	return (
		<ReactionContext.Provider value={{ views, likes, dislikes, likeFn: () => submitReaction("like"), dislikeFn: () => submitReaction("dislike") }}>
			{children}
		</ReactionContext.Provider>
	);
}

export function useReactionContext() {
	const context = useContext(ReactionContext);
	if (context === null) throw new Error("useReactionContext must be used within ReactionProvider");
	return context;
}
