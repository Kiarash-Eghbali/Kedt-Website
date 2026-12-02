"use client";
import Image from "next/image";
import profilePhoto from "@/public/kiarash-profile.webp";

function AboutProfile() {
	return (
		<div className="about-profile about-profile-minimal flex items-center justify-center flex-col">
			<div className="about-profile-photo-frame">
				<Image
					src={profilePhoto}
					alt="عکس پرتره کیارش اقبالی"
					width={848}
					height={1264}
					className="about-profile-photo"
					sizes="112px"
					loading="lazy"
				/>
			</div>
			<h1 className="text-lg font-bold mt-3">کیارش اقبالی</h1>
			<h2 className="text-sm pt-1">توسعه‌دهنده فول‌استک</h2>
		</div>
	);
}

export default AboutProfile;
