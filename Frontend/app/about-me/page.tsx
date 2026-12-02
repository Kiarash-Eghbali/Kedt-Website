import type { Metadata } from "next";
import AboutBox from "@/components/About-me/AboutInfo/AboutBox";
import AboutSkill from "@/components/About-me/AboutSkill/AboutSkill";
import AboutStatisticsBox from "@/components/About-me/AboutStatistics/AboutStatisticsBox";
import AboutTimelineBox from "@/components/About-me/AboutTimeline/AboutTimelineBox";

export const metadata: Metadata = {
	title: "درباره کیارش اقبالی",
	description: "با مسیر یادگیری، مهارت‌ها، تجربه‌ها و فعالیت‌های کیارش اقبالی در زمینه طراحی و توسعه وب آشنا شوید.",
	alternates: { canonical: "/about-me" },
};

export default function AboutMePage() {
	return (
		<main className="page-main inner-page about-page">
			<AboutBox />
			<AboutStatisticsBox />
			<AboutTimelineBox />
			<AboutSkill />
		</main>
	);
}
