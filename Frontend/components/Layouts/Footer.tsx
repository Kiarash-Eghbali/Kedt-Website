import InfoFooter from "./Footers/InfoFooter";
import LinkFooter from "./Footers/LinkFooter";
import SocialFooter from "./Footers/SocialFooter";

function Footer() {
    return (
        <footer className="site-footer pt-5 mt-30 border-t w-full grid grid-cols-1 md:grid-cols-3 items-center justify-center">
            <InfoFooter />
            <LinkFooter />
            <SocialFooter />
            <div className="py-3 md:col-span-3">
                <h2 className="text-xs md:text-base font-bold pt-3 text-center">طراحی شده توسط کیارش اقبالی {new Date().getFullYear()} ©</h2>
            </div>
        </footer>
    );
}

export default Footer;
