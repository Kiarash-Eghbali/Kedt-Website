function InfoParagraph() {
	const projectTypes = ["سایت شرکتی", "فروشگاه اینترنتی", "وب‌سایت شخصی و نمونه‌کار", "قابلیت اختصاصی و API"];
	const checklist = [
		"نوع پروژه یا هدف اصلی سایت",
		"نمونه سایت یا سبک موردنظر",
		"امکانات مهمی که نیاز داری",
		"بودجه تقریبی و زمان مدنظر برای تحویل",
	];
	const steps = [
		{
			title: "گفت‌وگوی اولیه",
			description: "در مورد هدف پروژه، نیازها و مسیر مناسب اجرا صحبت می‌کنیم.",
		},
		{
			title: "جمع‌بندی و پیشنهاد",
			description: "براساس نیاز پروژه، ساختار اجرا و راه‌حل مناسب بهت پیشنهاد می‌دم.",
		},
		{
			title: "شروع همکاری",
			description: "بعد از تأیید، توسعه پروژه با روند مشخص و ارتباط منظم آغاز می‌شود.",
		},
	];

	return (
		<div className="contact-content-stack flex flex-col gap-5">
			<div className="contact-story-card">
				<div className="contact-story-head">
					<h2>برای همکاری چه چیزی در انتظارت است؟</h2>
					<p>
						هدف من فقط ساختن یک صفحه زیبا نیست؛ می‌خواهم خروجی نهایی برای کسب‌وکار تو
						کاربردی، سریع و قابل توسعه باشد. از همان ابتدای صحبت، تلاش می‌کنم نیاز واقعی
						پروژه مشخص شود تا مسیر اجرا روشن، حرفه‌ای و بدون ابهام باشد.
					</p>
				</div>

				<div className="contact-mini-grid" aria-label="مزیت‌های ارتباط با من">
					<article>
						<h3>ارتباط مستقیم</h3>
						<p>بدون واسطه درباره جزئیات پروژه صحبت می‌کنیم تا تصمیم‌گیری سریع‌تر باشد.</p>
					</article>
					<article>
						<h3>تمرکز روی نتیجه</h3>
						<p>از طراحی تا اجرا، اولویت با سایتی است که برای هدف کسب‌وکارت مفید باشد.</p>
					</article>
					<article>
						<h3>مسیر شفاف همکاری</h3>
						<p>از شروع تا تحویل، روند کار مرحله‌به‌مرحله و شفاف با تو هماهنگ می‌شود.</p>
					</article>
				</div>
			</div>

			<div className="contact-detail-grid">
				<div className="contact-checklist-card">
					<h3>برای اینکه سریع‌تر جواب بگیری، این موارد را بفرست</h3>
					<ul>
						{checklist.map((item) => (
							<li key={item}>{item}</li>
						))}
					</ul>
				</div>

				<div className="contact-projects-card">
					<h3>نوع پروژه‌هایی که می‌توانیم روی آن‌ها کار کنیم</h3>
					<div className="contact-project-tags">
						{projectTypes.map((item) => (
							<span key={item}>{item}</span>
						))}
					</div>
				</div>
			</div>

			<div className="contact-process-card">
				<div className="contact-process-head">
					<h3>روند همکاری</h3>
					<p>از اولین پیام تا شروع اجرا، این مسیر را باهم طی می‌کنیم.</p>
				</div>
				<div className="contact-process-list">
					{steps.map((step, index) => (
						<div className="contact-process-step" key={step.title}>
							<span>{String(index + 1).padStart(2, "0")}</span>
							<div>
								<h4>{step.title}</h4>
								<p>{step.description}</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

export default InfoParagraph;
