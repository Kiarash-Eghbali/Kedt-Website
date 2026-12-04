import Link from "next/link";

function LinkFooter() {
    return (
        <div className="footer-links-column p-2 w-[90%] h-full md:w-full mx-auto pb-5 md:pb-1 border-b md:border-none">
            <h2 className="text-sm pt-3 font-bold md:text-lg">لینک‌های مهم</h2>
            <nav aria-label="لینک‌های فوتر" className="flex items-start pt-4 gap-1 justify-center flex-col">
                <Link href="/">خانه</Link>
                <Link href="/about-me">درباره من</Link>
                <Link href="/blog">وبلاگ</Link>
                <Link href="/contact-me">تماس با من</Link>
            </nav>
        </div>
    );
}

export default LinkFooter;
