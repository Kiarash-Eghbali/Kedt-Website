"use client";

import Skill from "./Skill";
import {
    SiHtml5, SiCss3, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiTailwindcss,
    SiNodedotjs, SiExpress, SiMysql, SiMongodb, SiWordpress, SiWoocommerce,
} from "react-icons/si";
import { FaSearch } from "react-icons/fa";

const skillGroups = [
    {
        id: "frontend",
        title: "توسعه فرانت‌اند",
        description: "ساخت رابط‌های کاربری مدرن، سریع و واکنش‌گرا",
        skills: [
            { name: "HTML5", icon: SiHtml5, color: "skill-color-html" },
            { name: "CSS3", icon: SiCss3, color: "skill-color-css" },
            { name: "JavaScript", icon: SiJavascript, color: "skill-color-js" },
            { name: "TypeScript", icon: SiTypescript, color: "skill-color-ts" },
            { name: "React", icon: SiReact, color: "skill-color-react" },
            { name: "Next.js", icon: SiNextdotjs, color: "skill-color-next" },
            { name: "Tailwind CSS", icon: SiTailwindcss, color: "skill-color-tailwind" },
        ],
    },
    {
        id: "backend",
        title: "توسعه بک‌اند",
        description: "طراحی منطق سمت سرور و APIهای قابل توسعه",
        skills: [
            { name: "Node.js", icon: SiNodedotjs, color: "skill-color-node" },
            { name: "Express.js", icon: SiExpress, color: "skill-color-express" },
        ],
    },
    {
        id: "database",
        title: "پایگاه داده",
        description: "مدیریت و سازمان‌دهی داده‌های پروژه",
        skills: [
            { name: "MySQL", icon: SiMysql, color: "skill-color-mysql" },
            { name: "MongoDB", icon: SiMongodb, color: "skill-color-mongo" },
        ],
    },
    {
        id: "cms-commerce",
        title: "سیستم مدیریت محتوا و فروشگاه",
        description: "راه‌اندازی وب‌سایت و فروشگاه اینترنتی",
        skills: [
            { name: "WordPress", icon: SiWordpress, color: "skill-color-wordpress" },
            { name: "WooCommerce", icon: SiWoocommerce, color: "skill-color-woo" },
        ],
    },
    {
        id: "seo",
        title: "بهینه‌سازی برای موتورهای جستجو",
        description: "بهبود ساختار فنی و قابلیت دیده‌شدن در جستجو",
        skills: [
            { name: "SEO", icon: FaSearch, color: "skill-color-seo" },
        ],
    },
];

export default function SkillInfo() {
    return (
        <div className="skill-groups-grid" aria-label="مهارت‌های فنی کیارش اقبالی">
            {skillGroups.map((group) => (
                <section className="skill-group-card" key={group.title} aria-labelledby={`skill-group-${group.id}`}>
                    <header className="skill-group-heading">
                        <div>
                            <h3 id={`skill-group-${group.id}`}>{group.title}</h3>
                            <p>{group.description}</p>
                        </div>
                        <span className="skill-group-count">{String(group.skills.length).padStart(2, "0")}</span>
                    </header>
                    <div className="skill-group-items">
                        {group.skills.map((skill) => (
                            <Skill key={skill.name} icon={skill.icon} name={skill.name} classIcon={skill.color} />
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
}
