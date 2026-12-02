"use client";
import TimelineInterface from "@/types/TimelineInterface";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

function Timeline({ year, title, content }: TimelineInterface) {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<article className={`timeline-card timeline-card-compact ${isOpen ? "is-open" : ""}`}>
			<button
				type="button"
				className="timeline-trigger"
				aria-expanded={isOpen}
				onClick={() => setIsOpen((open) => !open)}
			>
				<span className="timeline-year">{year}</span>
				<span className="timeline-title">{title}</span>
				<span className={`timeline-chevron ${isOpen ? "is-open" : ""}`} aria-hidden="true">
					<FontAwesomeIcon icon={faChevronDown} />
				</span>
			</button>
			<div className={`timeline-detail ${isOpen ? "is-open" : ""}`} aria-hidden={!isOpen}>
				<p>{content}</p>
			</div>
		</article>
	);
}

export default Timeline;
