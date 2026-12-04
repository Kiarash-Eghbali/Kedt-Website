import SkillInterface from "@/types/SkillInterface";

function Skill({ icon: Icon, name, className, classIcon, classLabel }: SkillInterface) {
    return (
        <div className={`skill-tile group ${className ?? ""}`} aria-label={name}>
            <span className="skill-icon-wrap">
                <Icon className={`skill-icon ${classIcon ?? ""}`} aria-hidden="true" />
            </span>
            <span className={`skill-label ${classLabel ?? ""}`}>{name}</span>
        </div>
    );
}

export default Skill;
