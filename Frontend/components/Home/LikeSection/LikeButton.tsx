"use client";
import { useReactionContext } from "@/contexts/ReactionContext";
import { useThemeContext } from "@/contexts/ThemeContext";
import { faThumbsDown, faThumbsUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


function LikeButton() {
	const { isDark } = useThemeContext();
	const { likeFn, dislikeFn } = useReactionContext();

	return (
		<>
            <h2 className={`text-lg font-bold ${isDark ? "text-[#888888]" : "text-gray-600"} `}>آیا از عملکرد سایت راضی بودید ؟</h2>
			<div className={`mt-5 flex items-center justify-center h-10 w-60  gap-15`}>
				<button
					className={`group ${isDark ? "bg-[#252525] px-3 py-3 hover:scale-110 transition-all duration-150  rounded-md flex items-center justify-center border border-[#252525]" : "bg-white px-3 py-3 hover:scale-110 transition-all duration-150 rounded-md flex items-center justify-center border border-[#999999]"} `}
					aria-label="likeButton"
					onClick={likeFn}
				>
					<span className={`hidden group-hover:inline-block transition-all duration-150 ${isDark ? "" : "text-gray-600"}`}>راضی بودم</span>
					<FontAwesomeIcon
						icon={faThumbsUp}
						className={` text-xl group-hover:text-green-500 transition-all duration-150 ${isDark ? "" : "text-[#444444]"} `}
					/>
				</button>
				<button
					className={`group ${isDark ? "bg-[#252525] px-3 py-3 hover:scale-110 transition-all duration-150 rounded-md flex items-center justify-center border border-[#252525]" : "bg-white px-3 py-3 hover:scale-110 transition-all duration-150 rounded-md flex items-center justify-center border border-[#999999]"} `}
					aria-label="disLikeButton"
					onClick={dislikeFn}
				>
					<span className={`hidden group-hover:inline-block transition-all duration-150 ${isDark ? "" : "text-gray-600"}`}>راضی نبودم</span>
					<FontAwesomeIcon
						icon={faThumbsDown}
						className={` text-xl group-hover:text-red-500 group-hover:animate-pulse transition-all duration-150 ${isDark ? "" : "text-[#444444]"} `}
					/>
				</button>
			</div>
		</>
	);
};

export default LikeButton;
