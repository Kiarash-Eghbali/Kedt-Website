import Image from "next/image";
import Link from "next/link";
import profilePhoto from "@/public/kiarash-profile.webp";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faCode, faLayerGroup, faWandMagicSparkles } from "@fortawesome/free-solid-svg-icons";

function AboutBox() {
    return (
        <section className="about-hero" aria-labelledby="about-hero-title">
            <div className="about-hero-copy">
                <span className="about-eyebrow">
                    <span className="about-eyebrow-dot" />
                    THE PERSON BEHIND KEDT
                </span>
                <p className="about-overline">سلام، من کیارشم</p>
                <h1 id="about-hero-title">
                    ایده‌ها را به
                    <span> تجربه‌های دیجیتال </span>
                    تبدیل می‌کنم.
                </h1>
                <p className="about-hero-description">
                    من کیارش اقبالی هستم؛ توسعه‌دهنده وب و سازنده KEDT. روی طراحی و توسعه
                    وب‌سایت‌های مدرن، فروشگاه‌های اینترنتی و قابلیت‌های اختصاصی کار می‌کنم.
                    برای من یک محصول خوب، ترکیبی از ظاهر دقیق، تجربه کاربری روان و کدی است
                    که بتوان در آینده آن را توسعه داد.
                </p>
                <div className="about-hero-focus" aria-label="حوزه‌های تمرکز">
                    <span><FontAwesomeIcon icon={faCode} /> توسعه وب</span>
                    <span><FontAwesomeIcon icon={faLayerGroup} /> فروشگاه اینترنتی</span>
                    <span><FontAwesomeIcon icon={faWandMagicSparkles} /> تجربه کاربری</span>
                </div>
                <div className="about-hero-actions">
                    <Link href="/contact-me" className="about-primary-action">
                        شروع یک همکاری
                        <FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" />
                    </Link>
                    <Link href="/#portfolio" className="about-secondary-action">
                        دیدن پروژه‌ها
                    </Link>
                </div>
                <div className="about-hero-signature">
                    <span className="about-signature-line" />
                    <span>طراحی با دقت؛ توسعه با هدف</span>
                </div>
            </div>

            <div className="about-hero-visual" aria-label="تصویر و معرفی کیارش اقبالی">
                <div className="about-visual-orbit about-visual-orbit-one" />
                <div className="about-visual-orbit about-visual-orbit-two" />
                <div className="about-visual-grid" />
                <div className="about-portrait-card">
                    <div className="about-portrait-topline">
                        <span>KEDT / PROFILE</span>
                        <span className="about-live-dot" />
                    </div>
                    <div className="about-portrait-frame">
                        <Image
                            src={profilePhoto}
                            alt="پرتره کیارش اقبالی"
                            width={848}
                            height={1264}
                            priority
                            unoptimized
                            sizes="(max-width: 767px) 210px, (max-width: 1100px) 250px, 300px"
                        />
                    </div>
                    <div className="about-portrait-caption">
                        <div>
                            <strong>کیارش اقبالی</strong>
                            <span>Web Developer · KEDT</span>
                        </div>
                        <span className="about-portrait-mark">K.</span>
                    </div>
                </div>
                <div className="about-floating-card about-floating-code">
                    <span className="about-floating-icon"><FontAwesomeIcon icon={faCode} /></span>
                    <span><strong>Full-stack mindset</strong><small>From interface to API</small></span>
                </div>
                <div className="about-floating-card about-floating-build">
                    <span className="about-build-symbol">✳</span>
                    <span><strong>Build with purpose</strong><small>Useful · Clear · Scalable</small></span>
                </div>
                <span className="about-visual-index">01 — 04</span>
            </div>
        </section>
    );
}

export default AboutBox;
