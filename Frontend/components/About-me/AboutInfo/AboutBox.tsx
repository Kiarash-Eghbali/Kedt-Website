"use client";
import AboutProfile from "./AboutProfile";
import AboutParagraph from "./AboutParagraph";


function AboutBox() {
	return (
		<>
			<section className={`about-intro mt-10 lg:w-[80%] xl:w-[90%] md:mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-center justify-center`}>
				<AboutProfile />
				<AboutParagraph />
			</section>
		</>
	);
}

export default AboutBox;
