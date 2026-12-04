import type { Metadata } from "next";
import AboutBox from "@/components/About-me/AboutInfo/AboutBox";
import AboutApproach from "@/components/About-me/AboutApproach/AboutApproach";
import AboutTimelineBox from "@/components/About-me/AboutTimeline/AboutTimelineBox";
import AboutSkill from "@/components/About-me/AboutSkill/AboutSkill";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title: "درباره کیارش اقبالی",
    description: "با کیارش اقبالی، سازنده KEDT و توسعه‌دهنده وب آشنا شوید؛ از رویکرد کاری و مسیر یادگیری تا مهارت‌های فرانت‌اند، بک‌اند و فروشگاه اینترنتی.",
    alternates: { canonical: "/about-me" },
};

export default function AboutMePage() {
    return (
        <main className="page-main inner-page about-page about-page-redesigned">
            <AboutBox />
            <AboutApproach />
            <AboutTimelineBox />
            <AboutSkill />
        </main>
    );
}
