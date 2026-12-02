"use client";
import FAQInterface from "@/types/FAQInterface";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

function FAQItem({ title, content }: FAQInterface) {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<article className={`faq-card faq-card-compact ${isOpen ? "is-open" : ""}`}>
			<button
				type="button"
				className="faq-trigger"
				aria-expanded={isOpen}
				onClick={() => setIsOpen((open) => !open)}
			>
				<span>{title}</span>
				<FontAwesomeIcon
					icon={faChevronDown}
					className={`faq-chevron ${isOpen ? "is-open" : ""}`}
					aria-hidden="true"
				/>
			</button>
			<div className={`faq-answer ${isOpen ? "is-open" : ""}`} aria-hidden={!isOpen}>
				<p>{content}</p>
			</div>
		</article>
	);
}

export default FAQItem;
