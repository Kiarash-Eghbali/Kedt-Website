"use client";
import { useThemeContext } from "@/contexts/ThemeContext";
import { faEnvelope, faPaperPlane, faClock, faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import Social from "./Social";
import { faInstagram, faLinkedin, faTelegram } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Info() {
	const { isDark } = useThemeContext();
	return (
		<div className="contact-side-stack flex flex-col gap-5">
            <div className="contact-primary-cta">
                <span className="contact-primary-badge">READY TO TALK?</span>
                <h3>راه‌های ارتباطی</h3>
                <p>
                    راحت‌ترین راه برای شروع، ارسال پیام از طریق ایمیل یا اینستاگرام است.
                    اگر توضیحات پروژه را همان ابتدا کامل بفرستی، سریع‌تر می‌توانم راهنمایی‌ات کنم.
                </p>
                <div className="contact-primary-links">
                    <a href="mailto:Kiarash.Eghbali.Work@gmail.com" className="contact-primary-link">
                        <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />
                        <span>Kiarash.Eghbali.Work@gmail.com</span>
                    </a>
                    <a href="https://www.instagram.com/KiarashEgh/" target="_blank" rel="noopener noreferrer" className="contact-primary-link contact-primary-link-instagram">
                        <FontAwesomeIcon icon={faInstagram} aria-hidden="true" />
                        <span>@KiarashEgh</span>
                    </a>
                </div>
                <div className="contact-primary-meta">
                    <div>
                        <FontAwesomeIcon icon={faClock} aria-hidden="true" />
                        <span>پاسخ‌گویی در اولین فرصت</span>
                    </div>
                    <div>
                        <FontAwesomeIcon icon={faPaperPlane} aria-hidden="true" />
                        <span>ارسال جزئیات پروژه = شروع سریع‌تر</span>
                    </div>
                </div>
            </div>

            <div className="contact-grid w-full grid grid-cols-1 items-stretch justify-center gap-4">
                <Social 
                    icon={faEnvelope}
                    content="Kiarash.Eghbali.Work@gmail.com"
                    href="mailto:Kiarash.Eghbali.Work@gmail.com"
                    className={isDark ? "text-red-400" : "text-pink-500"}
                />
                <Social
                    icon={faInstagram}
                    content="@KiarashEgh"
                    href="https://www.instagram.com/KiarashEgh/"
                    className={isDark ? "text-pink-500" : "text-pink-600"}
                />
                <Social
                    icon={faTelegram}
                    content="@KiarashEgh"
                    href="https://t.me/KiarashEgh"
                    className={isDark ? "text-blue-400" : "text-blue-500"}
                />
                <Social
                    icon={faLinkedin}
                    content="Kiarash Eghbali"
                    href="https://www.linkedin.com/in/kiarash-eghbali-07968442b/"
                    className={isDark ? "text-blue-500" : "text-blue-600"}
                />
            </div>

            <div className="contact-encourage-card">
                <div>
                    <h3>برای شروع فقط یک پیام کافی است</h3>
                    <p>
                        اگر هنوز درباره ساختار پروژه مطمئن نیستی هم مشکلی نیست؛
                        ایده‌ات را بفرست تا باهم بهترین مسیر اجرا را پیدا کنیم.
                    </p>
                </div>
                <a href="mailto:Kiarash.Eghbali.Work@gmail.com" className="contact-encourage-button">
                    ارسال ایمیل
                    <FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" />
                </a>
            </div>
		</div>
	);
}

export default Info;
