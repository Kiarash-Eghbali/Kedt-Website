"use client";
import { useReactionContext } from "@/contexts/ReactionContext";
import { useViewContext } from "@/contexts/ViewContext";
import { faThumbsDown, faThumbsUp, faEye } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], variable: "--font-poppins", weight: ["500"] });

function LikeCountBox() {
	const views = useViewContext();
	const { likes, dislikes } = useReactionContext();

	return (
		<>
			<div className="feedback-stat glass-chip">
				<FontAwesomeIcon icon={faThumbsUp} className="text-green-500" aria-hidden="true" />
				<span className={poppins.className}>{likes}</span>
			</div>
			<div className="feedback-stat glass-chip">
				<FontAwesomeIcon icon={faThumbsDown} className="text-red-500" aria-hidden="true" />
				<span className={poppins.className}>{dislikes}</span>
			</div>
			<div className="feedback-stat glass-chip">
				<FontAwesomeIcon icon={faEye} className="text-blue-500" aria-hidden="true" />
				<span className={poppins.className}>{views}</span>
			</div>
		</>
	);
}

export default LikeCountBox;
