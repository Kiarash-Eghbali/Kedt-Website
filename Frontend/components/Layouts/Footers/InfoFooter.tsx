"use client";
import { useThemeContext } from "@/contexts/ThemeContext";

function InfoFooter() {
    const { isDark } = useThemeContext();
	return (
		<>
			<div className={`p-2 w-[90%]  md:w-full mx-auto pb-5 md:pb-1 border-b ${isDark ? "border-[#252525]" : "border-gray-400"} md:border-none`}>
                <h2 className={isDark ? "" : "text-gray-900 font-bold pb-1 "}>کیارش اقبالی</h2>
				<p className={` text-xs ${isDark ? "text-[#555555]" : "text-gray-600"} `}>
					کیارش اقبالی — توسعه‌دهنده فول‌استک و فریلنسر ۱۶ ساله | بیش از ۱ سال تجربه در توسعه وب تخصص در طراحی و توسعه وب‌سایت‌های مدرن با HTML، CSS، JavaScript، TypeScript، React و Next.js در فرانت‌اند و Node.js و Express.js در بک‌اند. آشنا با MySQL، MongoDB، WordPress، WooCommerce و اصول SEO. علاقه‌مند به یادگیری مداوم و تبدیل ایده‌ها به محصولات دیجیتال کاربرپسند.
				</p>
			</div>
		</>
	);
}

export default InfoFooter;
