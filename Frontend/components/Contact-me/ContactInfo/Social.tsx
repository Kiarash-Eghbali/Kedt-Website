"use client";
import { useThemeContext } from "@/contexts/ThemeContext";
import ContactSocialInterface from "@/types/ContactSocialInterface";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Social({ icon, content, href, className }: ContactSocialInterface) {
	const { isDark } = useThemeContext();
	return (
		<a
			href={href}
			target={href?.startsWith("http") ? "_blank" : undefined}
			rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
			className="contact-chip flex items-start justify-start md:items-center"
		>
			<div className={`px-3 py-3 flex items-center justify-center rounded-xl ${isDark ? "bg-[#252525]" : "bg-white border border-[#999999]"}`}>
				<FontAwesomeIcon icon={icon} className={`${className ?? ""} text-2xl`} />
			</div>
			<div className="flex min-w-0 px-3 py-3 items-center justify-center">
				<span className={`text-sm md:text-xs break-all ${isDark ? "" : "text-gray-700 font-bold"}`}>{content}</span>
			</div>
		</a>
	);
}

export default Social;
