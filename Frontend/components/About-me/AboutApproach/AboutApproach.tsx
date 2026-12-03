import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCompass, faPenRuler, faCodeBranch } from "@fortawesome/free-solid-svg-icons";

const principles = [
    {
        icon: faCompass,
        number: "01",
        title: "اول، مسئله را می‌فهمم",
        description: "قبل از انتخاب ابزار و شروع کدنویسی، هدف پروژه و نیاز واقعی مخاطب را مشخص می‌کنم.",
    },
    {
        icon: faPenRuler,
        number: "02",
        title: "بعد، تجربه را طراحی می‌کنم",
        description: "ساختار و رابط کاربری باید قابل فهم، منظم و متناسب با هویت کسب‌وکار باشد.",
    },
    {
        icon: faCodeBranch,
        number: "03",
        title: "در نهایت، توسعه می‌دهم",
        description: "با انتخاب فناوری مناسب، روی عملکرد، نگه‌داری‌پذیری و امکان توسعه آینده تمرکز می‌کنم.",
    },
];

export default function AboutApproach() {
    return (
        <section className="about-approach-section" aria-labelledby="about-approach-title">
            <div className="about-section-heading">
                <span>HOW I WORK</span>
                <h2 id="about-approach-title">نگاه من به ساخت یک محصول خوب</h2>
                <p>برای من توسعه وب فقط نوشتن کد نیست؛ ساختن راه‌حلی است که مسئله‌ای واقعی را ساده‌تر کند.</p>
            </div>
            <div className="about-principles-grid">
                {principles.map((item) => (
                    <article className="about-principle-card" key={item.number}>
                        <div className="about-principle-top">
                            <span className="about-principle-icon"><FontAwesomeIcon icon={item.icon} /></span>
                            <span className="about-principle-number">{item.number}</span>
                        </div>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
