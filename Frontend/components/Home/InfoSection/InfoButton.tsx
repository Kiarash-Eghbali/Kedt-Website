import Link from "next/link";

function InfoButton() {
    return (
        <div className="hero-actions mt-4">
            <Link href="/contact-me" className="hero-cta-primary">درخواست پروژه</Link>
            <Link href="#portfolio" className="hero-cta-secondary">نمونه کارها</Link>
        </div>
    );
}

export default InfoButton;
