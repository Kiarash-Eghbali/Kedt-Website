
import dynamic from "next/dynamic";

const SkillInfo = dynamic(() => import("./SkillInfo"), {
    ssr: false,
});

function SkillInfoBox() {
    return (
        <>
            <section className={`skills-section flex items-center justify-center flex-col mt-5`}>
                <h2 className="section-heading">مهارت‌های من</h2>
                <SkillInfo />
            </section>
        </>
    )
};

export default SkillInfoBox;

