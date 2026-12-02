import InfoButton from "./InfoButton";

function InfoBox() {
	return (
		<section className="hero-section" aria-labelledby="hero-title">
			<div className="hero-card flex items-center justify-center flex-col gap-2">
				<div className="hero-badge border p-2 rounded-xl flex items-center justify-center gap-2">
					<span className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse" aria-hidden="true" />
					<h2 className="text-xs font-[poppins]">Full Stack Developer</h2>
				</div>
				<h1 id="hero-title" className="pt-7 font-[poppins]">Kiarash Eghbali</h1>
				<p className="font-bold md:text-2xl">طراح و توسعه‌دهنده وب‌سایت‌های مدرن</p>
				<p className="text-sm md:text-base mt-5 m-1 w-[70%] text-center">
					من کیارش اقبالی، توسعه‌دهنده فول‌استک ۱۶ ساله از ایرانم. با React، Next.js، TypeScript، Express
					و Laravel کار می‌کنم و عاشق ساختن چیزهای تمیز و مدرنم.
				</p>
				<InfoButton />
			</div>
		</section>
	);
}

export default InfoBox;
