import { IconProp } from "@fortawesome/fontawesome-svg-core";

interface ContactSocialInterface {
    icon: IconProp;
    content: string;
    href?: string;
    className?: string;
}

export default ContactSocialInterface;
