import type { Metadata } from "next";
import FAQBox from "@/components/Contact-me/ContactFAQ/FAQBox";
import ContactInfoBox from "@/components/Contact-me/ContactInfo/ContactInfoBox";

export const metadata: Metadata = {
	title: "تماس با کیارش اقبالی",
	description: "برای ثبت پروژه طراحی سایت، دریافت مشاوره و همکاری با کیارش اقبالی از راه‌های ارتباطی موجود استفاده کنید.",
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
