import AboutTimeline from "./AboutTimeline";

function AboutTimelineBox() {
    return (
        <>
            <section className={`timeline-section mt-10 flex items-center justify-center flex-col`}>
                <h2 className="section-heading">مسیر یادگیری</h2>
                <AboutTimeline />
            </section>
        </>
    )
};

export default AboutTimelineBox;