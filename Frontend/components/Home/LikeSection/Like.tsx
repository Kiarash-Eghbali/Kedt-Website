"use client";
import LikeButton from "./LikeButton";
import LikeCountBox from "./LikeCountBox";

function Like() {
	return (
		<div className="feedback-content">
			<div className="feedback-question">
				<LikeButton />
			</div>
			<div className="feedback-counts">
				<LikeCountBox />
			</div>
		</div>
	);
}

export default Like;
