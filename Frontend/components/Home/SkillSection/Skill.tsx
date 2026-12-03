"use client";

import SkillInterface from "@/types/SkillInterface";
import { useThemeContext } from "@/contexts/ThemeContext";

function Skill({ icon: Icon, name, className, classIcon, classLabel }: SkillInterface) {
    const { isDark } = useThemeContext();
    return (
        <div className={`skill-tile group ${className ?? ""}`} aria-label={name}>
            <span className={`skill-icon-wrap ${isDark ? "skill-icon-wrap-dark" : "skill-icon-wrap-light"}`}>
                <Icon className={`skill-icon ${classIcon ?? ""}`} aria-hidden="true" />
            </span>
            <span className={`skill-label ${isDark ? "skill-label-dark" : "skill-label-light"} ${classLabel ?? ""}`}>{name}</span>
        </div>
    );
}

export default Skill;
