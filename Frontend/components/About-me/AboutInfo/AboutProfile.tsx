"use client";
import Image from "next/image";
import profilePhoto from "@/public/kiarash-profile.webp";

function AboutProfile() {
	return (
		<div className="about-profile flex items-center justify-center flex-col">
			<div className="about-profile-photo-frame">
				<Image
					src={profilePhoto}
					alt="عکس پرتره کیارش اقبالی"
					width={848}
					height={1264}
					className="about-profile-photo"
					sizes="(max-width: 767px) 170px, 190px"
					loading="lazy"
				/>
			</div>
			<h1 className="text-xl md:text-2xl font-bold mt-4">کیارش اقبالی</h1>
			<h2 className="text-md pt-1">برنامه نویس فول استک</h2>
			<p className="text-sm text-center mt-2">
				طراح و توسعه دهنده وبسایت های واکنش گرا، فروشگاهی و فول استک
			</p>
		</div>
	);
}

export default AboutProfile;
