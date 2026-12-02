"use client";
import { faCheck, faClock, faLightbulb, faWallet, faGlobe, faCode } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const projectDetails = [
	{ icon: faCode, title: "نوع وب‌سایت", text: "شخصی، شرکتی، فروشگاهی، نمونه‌کار یا وبلاگ" },
	{ icon: faWallet, title: "بودجه مدنظر", text: "حدود بودجه‌ای که برای اجرای پروژه در نظر گرفته‌اید" },
	{ icon: faClock, title: "زمان تحویل", text: "زمان‌بندی مورد انتظار برای آماده‌شدن وب‌سایت" },
	{ icon: faLightbulb, title: "ایده و نمونه مرجع", text: "طرح اولیه یا لینک سایت‌هایی که سبکشان را می‌پسندید" },
	{ icon: faGlobe, title: "امکانات موردنیاز", text: "عضویت، فروشگاه، پرداخت آنلاین، پنل مدیریت یا قابلیت‌های اختصاصی" },
];

function InfoParagraph() {
	return (
		<div className="contact-copy contact-copy-editorial">
			<div className="contact-copy-heading">
				<span className="contact-copy-kicker">شروع یک همکاری خوب</span>
				<h2>بیایید ایده‌تان را به یک وب‌سایت تبدیل کنیم.</h2>
				<p>
					برای ثبت پروژه یا شروع همکاری، از طریق یکی از راه‌های ارتباطی زیر پیام بدهید.
					بعد از دریافت پیام، در اولین فرصت پاسخ می‌دهم و برای بررسی ایده‌تان یک جلسه مشاوره رایگان هماهنگ می‌کنیم.
				</p>
			</div>
			<div className="contact-copy-checklist">
				<h3><FontAwesomeIcon icon={faCheck} /> برای بررسی دقیق‌تر، این موارد را بفرستید:</h3>
				<div className="contact-detail-grid">
					{projectDetails.map((item) => (
						<div className="contact-detail-item" key={item.title}>
							<span className="contact-detail-icon"><FontAwesomeIcon icon={item.icon} /></span>
							<span className="contact-detail-text">
								<strong>{item.title}</strong>
								<span>{item.text}</span>
							</span>
						</div>
					))}
				</div>
			</div>
			<p className="contact-copy-footer">
				با همین اطلاعات اولیه می‌توانم نیازتان را بهتر بشناسم و راه‌حل و برآورد مناسب‌تری پیشنهاد بدهم.
			</p>
		</div>
	);
}

export default InfoParagraph;
