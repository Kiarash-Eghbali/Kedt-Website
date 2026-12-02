import AboutStatistics from "./AboutStatistics";

function AboutStatisticsBox() {
    return (
        <>
            <section className={`stats-section mt-10 flex items-center justify-center flex-col`}>
                <h2 className="section-heading">آمار و ارقام</h2>
                <AboutStatistics />
            </section>
        </>
    )
};

export default AboutStatisticsBox;