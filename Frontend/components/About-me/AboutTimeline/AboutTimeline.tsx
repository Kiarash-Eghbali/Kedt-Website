"use client";

import Timeline from "./Timeline";

function AboutTimeline() {
    return (
        <section className="timeline-list flex items-start mt-5 justify-center gap-5 flex-col">
            <Timeline
                year={1403}
                title="شروع مسیر با WordPress"
                content="در سال ۱۴۰۳ یادگیری طراحی وب را با WordPress به‌صورت جدی آغاز کردم و با ساختار مدیریت محتوا و راه‌اندازی وب‌سایت آشنا شدم."
            />
            <Timeline
                year={1404}
                title="ساختن پایه‌های توسعه وب"
                content="در سال ۱۴۰۴ سراغ HTML، CSS و JavaScript رفتم، پروژه‌های تمرینی ساختم و نسخه اولیه وب‌سایت KEDT را با همین فناوری‌ها توسعه دادم."
            />
            <Timeline
                year={1405}
                title="گسترش مهارت‌ها و ورود به بک‌اند"
                content="در سال ۱۴۰۵ یادگیری TypeScript، React، Next.js و پایگاه داده را جدی‌تر دنبال کردم و توسعه سمت سرور با Node.js و Express.js را به مسیرم اضافه کردم."
            />
        </section>
    );
}

export default AboutTimeline;
