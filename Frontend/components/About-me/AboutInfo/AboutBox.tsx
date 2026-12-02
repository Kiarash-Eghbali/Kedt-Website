"use client";
import AboutProfile from "./AboutProfile";
import AboutParagraph from "./AboutParagraph";


function AboutBox() {
	return (
		<>
			<section className="about-intro mt-10">
				<AboutProfile />
				<AboutParagraph />
			</section>
		</>
	);
}

export default AboutBox;
