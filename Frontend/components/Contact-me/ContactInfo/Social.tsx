"use client";
import ContactSocialInterface from "@/types/ContactSocialInterface";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";

function Social({ icon, content, href, className }: ContactSocialInterface) {
	const platform = href?.startsWith("mailto:")
		? "email"
		: href?.includes("t.me")
			? "telegram"
			: href?.includes("linkedin")
				? "linkedin"
				: href?.includes("instagram")
					? "instagram"
					: "default";

	return (
		<a
			href={href}
			target={href?.startsWith("http") ? "_blank" : undefined}
			rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
			aria-label={`ارتباط از طریق ${content}`}
			className={`contact-chip contact-social-card contact-social-${platform}`}
		>
			<span className={`contact-social-icon ${className ?? ""}`} aria-hidden="true">
				<FontAwesomeIcon icon={icon} />
			</span>
			<span className="contact-social-content">
				<span className="contact-social-label" dir="auto">{content}</span>
				<span className="contact-social-hint">برای ارتباط کلیک کنید</span>
			</span>
			<FontAwesomeIcon
				icon={faArrowUpRightFromSquare}
				className="contact-social-arrow"
				aria-hidden="true"
			/>
		</a>
	);
}

export default Social;
