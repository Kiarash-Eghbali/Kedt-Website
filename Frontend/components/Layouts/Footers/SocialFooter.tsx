"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithubSquare, faLinkedin, faTelegram } from "@fortawesome/free-brands-svg-icons";

function SocialFooter() {
	return (
		<div className="social-footer-column p-2 w-[90%] h-full md:w-full mx-auto pb-5 md:pb-1 border-b md:border-none">
			<h2 className="text-sm pt-3 md:text-lg font-bold">شبکه های اجتماعی</h2>
			<div className="social-links">
				<Link
					href="https://t.me/KiarashEgh"
					className="social-link group"
					aria-label="تلگرام کیارش اقبالی"
					target="_blank"
					rel="noopener noreferrer"
				>
					<FontAwesomeIcon icon={faTelegram} className="text-2xl" />
				</Link>
				<Link
					href="https://www.linkedin.com/in/kiarash-eghbali-07968442b/"
					className="social-link group"
					aria-label="لینکدین کیارش اقبالی"
					target="_blank"
					rel="noopener noreferrer"
				>
					<FontAwesomeIcon icon={faLinkedin} className="text-2xl" />
				</Link>
				<Link
					href="https://github.com/Kiarash-Eghbali"
					className="social-link group"
					aria-label="گیت‌هاب کیارش اقبالی"
					target="_blank"
					rel="noopener noreferrer"
				>
					<FontAwesomeIcon icon={faGithubSquare} className="text-2xl" />
				</Link>
			</div>
		</div>
	);
}

export default SocialFooter;
