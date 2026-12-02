
// SkillInfo is already a Client Component (it uses the theme context).
// Importing it directly preserves the client boundary and avoids using
// `ssr: false` from this Server Component.
import SkillInfo from "./SkillInfo";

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

