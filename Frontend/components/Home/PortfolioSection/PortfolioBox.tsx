import Portfolio from "./Portfolio";
import morvarid from "@/public/Screenshot (13).webp";
import kedt_old from "@/public/Screenshot (17).webp";
import kedt_new from "@/public/kedt-current-site.webp";

function PortfolioBox() {
    return (
        <section id="portfolio" className="portfolio-section pt-5 scroll-mt-30 flex items-center justify-center flex-col">
            <h2 className="section-heading">نمونه کارها</h2>
            <section className="portfolio-cards-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 mb-5 items-center w-full justify-center">
                <Portfolio image={morvarid} title="شیرالات مروارید" body="یک فروشگاه آنلاین شیرالات ساخته‌شده با WordPress و WooCommerce برای یک کسب‌وکار. شامل کاتالوگ محصولات، سفارش آنلاین و طراحی واکنش‌گرا." link="https://morvarid.top" languages={["Wordpress", "JavaScript", "Elementor"]} className="portfolio-card" classLang="portfolio-language-tag" classBody="portfolio-card-copy" />
                <Portfolio image={kedt_old} title="Kedt نسخه قدیمی" body="یک وبسایت ساده و واکنش‌گرا ساخته‌شده با HTML، CSS، JavaScript و Tailwind CSS در ۵ روز. طراحی‌شده به‌عنوان صفحه اصلی تیم با UI ساده و ریسپانسیو." link="https://legacy.kedt.ir" languages={["Html", "Css", "JavaScript", "Tailwindcss"]} className="portfolio-card" classLang="portfolio-language-tag" classBody="portfolio-card-copy" />
                <Portfolio image={kedt_new} title="نسخه جدید Kedt" body="یک وبسایت مدرن ساخته‌شده با Next.js، TypeScript و Tailwind CSS. شامل قابلیت تغییر تم تاریک/روشن، طراحی واکنش‌گرا و انیمیشن‌های روان." link="https://kedt.ir" languages={["Next Js", "Express Js", "Tailwindcss", "TypeScript", "React Js", "Node Js"]} className="portfolio-card portfolio-card-kedt" classLang="portfolio-language-tag" classBody="portfolio-card-copy" />
            </section>
        </section>
    );
}

export default PortfolioBox;
