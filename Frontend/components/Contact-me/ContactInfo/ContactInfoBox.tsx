import ContactInfo from "./ContactInfo";

function ContactInfoBox() {
    return (
        <section className="contact-section w-full lg:w-[90%] md:w-[95%] mt-10 flex items-center justify-center flex-col gap-6">
            <div className="contact-page-hero">
                <span className="contact-page-eyebrow">START YOUR PROJECT</span>
                <h1 className="section-heading contact-page-title">تماس با من</h1>
                <p className="contact-page-subtitle">
                    اگر برای کسب‌وکارت به وب‌سایت، فروشگاه اینترنتی یا توسعه یک قابلیت اختصاصی نیاز داری،
                    این صفحه دقیقاً برای شروع گفت‌وگو با تو ساخته شده است.
                </p>
                <div className="contact-hero-chips" aria-label="ویژگی‌های همکاری">
                    <span>مشاوره اولیه</span>
                    <span>پاسخ‌گویی شفاف</span>
                    <span>اجرای متناسب با نیاز پروژه</span>
                </div>
            </div>
            <ContactInfo />
        </section>
    );
}

export default ContactInfoBox;
