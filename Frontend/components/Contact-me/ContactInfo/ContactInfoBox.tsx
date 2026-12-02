import ContactInfo from "./ContactInfo";


function ContactInfoBox() {
    return (
        <>  
            <section className={`contact-section w-full lg:w-[90%]  p-1 md:w-[95%] mt-10 flex items-center justify-center md:items-start md:justify-start flex-col`}>
                <h1 className="section-heading">تماس با من</h1>
                <ContactInfo />
            </section>
        </>
    )
};

export default ContactInfoBox;