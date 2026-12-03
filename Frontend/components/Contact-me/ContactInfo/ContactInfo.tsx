"use client";
import InfoParagraph from "./InfoParagraph";
import Info from "./Info";

function ContactInfo() {
	return (
		<section className="contact-layout-grid grid grid-cols-1 xl:grid-cols-[1.2fr_.8fr] items-start gap-6 w-full">
                <InfoParagraph />
                <Info />
		</section>
	);
}

export default ContactInfo;
