import type { Metadata } from "next";
import FAQBox from "@/components/Contact-me/ContactFAQ/FAQBox";
import ContactInfoBox from "@/components/Contact-me/ContactInfo/ContactInfoBox";

export const dynamic = "force-static";

export const metadata: Metadata = {
	title: "تماس با کیارش اقبالی",
	description: "برای شروع همکاری، ثبت پروژه طراحی سایت، ساخت فروشگاه اینترنتی یا توسعه راهکارهای اختصاصی با کیارش اقبالی از این صفحه استفاده کنید.",
	alternates: { canonical: "/contact-me" },
};

export default function ContactMePage() {
	return (
		<main className="page-main inner-page contact-page">
			<ContactInfoBox />
			<FAQBox />
		</main>
	);
}
