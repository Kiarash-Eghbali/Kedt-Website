import InfoBox from "@/components/Home/InfoSection/InfoBox";
import CardInfoBox from "@/components/Home/CardSection/CardInfoBox";
import PortfolioBox from "@/components/Home/PortfolioSection/PortfolioBox";
import SkillInfoBox from "@/components/Home/SkillSection/SkillInfoBox";
import ProjectCTASection from "@/components/Home/ProjectCTASection/ProjectCTASection";

export const dynamic = "force-static";

export default function HomePage() {
	return (
		<main className="page-main home-page">
			<InfoBox />
			<CardInfoBox />
			<PortfolioBox />
			<SkillInfoBox />
			<ProjectCTASection />
		</main>
	);
}
