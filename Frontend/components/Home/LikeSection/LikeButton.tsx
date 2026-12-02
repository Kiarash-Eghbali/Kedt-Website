"use client";
import { useReactionContext } from "@/contexts/ReactionContext";
import { faThumbsDown, faThumbsUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function LikeButton() {
	const { likeFn, dislikeFn } = useReactionContext();

	return (
		<>
			<h2 className="text-lg font-bold text-[var(--text-soft)]">
				آیا از عملکرد سایت راضی بودید؟
			</h2>
			<div className="reaction-actions mt-5 flex items-center justify-center gap-8">
				<button
					type="button"
					className="reaction-button reaction-like"
					aria-label="از عملکرد سایت راضی بودم"
					onClick={likeFn}
				>
					<FontAwesomeIcon icon={faThumbsUp} aria-hidden="true" />
				</button>
				<button
					type="button"
					className="reaction-button reaction-dislike"
					aria-label="از عملکرد سایت راضی نبودم"
					onClick={dislikeFn}
				>
					<FontAwesomeIcon icon={faThumbsDown} aria-hidden="true" />
				</button>
			</div>
		</>
	);
}

export default LikeButton;
