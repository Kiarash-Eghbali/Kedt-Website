"use client";
import { useThemeContext } from "@/contexts/ThemeContext";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import Social from "./Social";
import { faInstagram, faLinkedin, faTelegram } from "@fortawesome/free-brands-svg-icons";


function Info() {
	const { isDark } = useThemeContext();
	return (
		<>
            <div className="contact-grid w-[90%] mx-auto md:w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 items-stretch justify-center gap-4">
                <Social 
                    icon={faEnvelope}
                    content="king.game.live89@gmail.com"
                    href="mailto:king.game.live89@gmail.com"
                    className={isDark ? "text-red-400" : "text-pink-400"}
                />
                <Social
                    icon={faTelegram}
                    content="KiarashEgh@"
                    href="https://t.me/KiarashEgh"
                    className={isDark ? "text-blue-400" : "text-blue-500"}
                />
                <Social
                    icon={faLinkedin}
                    content="KiarashEghbali@"
                    href="https://www.linkedin.com/in/kiarash-eghbali-07968442b/"
                    className={isDark ? "text-blue-500" : "text-blue-600"}
                />
                <Social
                    icon={faInstagram}
                    content="KiarashJson@"
                    href="https://www.instagram.com/KiarashJson/"
                    className={isDark ? "text-pink-600" : "text-pink-600"}
                />
            </div>
		</>
	);
}

export default Info;
