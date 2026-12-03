import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faStore,
    faGlobe,
    faCode,
    faArrowLeft,
    faCheck,
} from "@fortawesome/free-solid-svg-icons";

const services = [
    {
        icon: faStore,
        number: "01",
        title: "فروشگاه اینترنتی",
        description:
            "راه‌اندازی فروشگاه آنلاین با صفحه محصول حرفه‌ای، دسته‌بندی منظم و مسیر خرید ساده؛ مناسب کسب‌وکارهایی که می‌خواهند فروششان را آنلاین کنند.",
        technologies: ["WordPress", "WooCommerce"],
        featured: true,
    },
    {
        icon: faGlobe,
        number: "02",
        title: "وب‌سایت شرکتی و خدماتی",
        description:
            "طراحی وب‌سایتی سریع و واکنش‌گرا برای معرفی برند، خدمات و نمونه‌کارها؛ با ساختاری روشن که بازدیدکننده را به مشتری بالقوه تبدیل کند.",
        technologies: ["WordPress", "Next.js", "React"],
        featured: false,
    },
    {
        icon: faCode,
        number: "03",
        title: "توسعه اختصاصی و API",
        description:
            "پیاده‌سازی قابلیت‌های اختصاصی، پنل‌ها و ارتباط بین سرویس‌ها برای زمانی که یک قالب آماده پاسخ‌گوی نیاز پروژه نیست.",
        technologies: ["Node.js", "Express.js", "TypeScript"],
        featured: false,
    },
];

const process = [
    "گفت‌وگو و شناخت نیاز پروژه",
    "توافق روی مسیر اجرا و زمان‌بندی",
    "طراحی، توسعه و تحویل",
];

export default function ProjectCTASection() {
    return (
        <section className="project-cta-section" aria-labelledby="project-cta-title">
            <div className="project-cta-heading">
                <span className="project-cta-eyebrow">LET'S BUILD SOMETHING USEFUL</span>
                <h2 id="project-cta-title" className="section-heading">
                    برای کسب‌وکارت چه چیزی بسازیم؟
                </h2>
                <p>
                    اگر برای معرفی کسب‌وکارت، فروش آنلاین یا توسعه یک ایده به وب‌سایت نیاز داری،
                    می‌توانیم از یک گفت‌وگوی کوتاه شروع کنیم.
                </p>
            </div>

            <div className="project-service-grid">
                {services.map((service) => (
                    <article
                        className={`project-service-card glass-card${service.featured ? " project-service-card-featured" : ""}`}
                        key={service.number}
                    >
                        <div className="project-service-topline">
                            <span className="project-service-number">{service.number}</span>
                            <span className="project-service-icon">
                                <FontAwesomeIcon icon={service.icon} aria-hidden="true" />
                            </span>
                        </div>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                        <div className="project-service-tags" aria-label="فناوری‌های مرتبط">
                            {service.technologies.map((technology) => (
                                <span key={technology}>{technology}</span>
                            ))}
                        </div>
                        <div className="project-service-note">
                            <FontAwesomeIcon icon={faCheck} aria-hidden="true" />
                            <span>متناسب با نیاز واقعی پروژه</span>
                        </div>
                    </article>
                ))}
            </div>

            <div className="project-cta-bottom">
                <div className="project-process" aria-label="مراحل همکاری">
                    {process.map((step, index) => (
                        <div className="project-process-step" key={step}>
                            <span>{String(index + 1).padStart(2, "0")}</span>
                            <p>{step}</p>
                        </div>
                    ))}
                </div>
                <div className="project-cta-action">
                    <div>
                        <h3>ایده‌ای برای شروع داری؟</h3>
                        <p>جزئیات پروژه‌ات را بفرست تا درباره بهترین راه اجرا صحبت کنیم.</p>
                    </div>
                    <div className="project-cta-buttons">
                        <Link href="/contact-me" className="project-primary-button">
                            درخواست همکاری
                            <FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" />
                        </Link>
                        <Link href="#portfolio" className="project-secondary-button">
                            دیدن نمونه‌کارها
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
