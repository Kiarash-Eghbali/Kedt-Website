import Link from "next/link";
import Image from "next/image";
import logo from "@/public/kedt-logo.webp";
import Navbar from "./Headers/navbar";
import ThemeButton from "./Headers/themeButton";

function Header() {
	return (
		<header className="site-header w-full fixed top-0 z-10 px-8 py-3 flex items-center justify-between">
			<div className="flex items-center justify-center">
				<Link
					href="/"
					aria-label="رفتن به صفحه اصلی KEDT"
					className="site-brand-link flex items-center justify-center"
				>
					<Image
						src={logo}
						alt="لوگوی KEDT"
						width={logo.width}
						height={logo.height}
						priority
						className="site-brand-logo"
						unoptimized
						sizes="(max-width: 768px) 132px, 170px"
					/>
				</Link>
			</div>
			<Navbar />
			<ThemeButton />
		</header>
	);
}

export default Header;
