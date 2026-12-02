"use client";
import { useReactionContext } from "@/contexts/ReactionContext";
import { useThemeContext } from "@/contexts/ThemeContext";
import { useViewContext } from "@/contexts/ViewContext";
import { faThumbsDown, faThumbsUp, faEye } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { Poppins } from "next/font/google";
const poppins = Poppins({ subsets: ["latin"], variable: "--font-poppins", weight: ["500"] });;

function LikeCountBox() {
	const { isDark } = useThemeContext();
	const views = useViewContext();
	const { likes, dislikes } = useReactionContext();

	return (
		<>
			<div className={`glass-chip flex items-center justify-center gap-2 px-3 py-2  ${isDark ? "bg-[#252525] rounded-xl" : "border border-[#dadada] bg-white rounded-xl"}`}>
				<div className={`flex  items-center justify-center gap-1`}>
					<FontAwesomeIcon
						icon={faThumbsUp}
						className={` ${isDark ? "text-xl text-green-500" : "text-xl text-green-500"} `}
					/>
				</div>
				<span className={`text-xl ${poppins.className} ${isDark ? "" : "text-gray-600"}`}>{likes}</span>
			</div>
			<div className={`glass-chip flex items-center justify-center gap-2 px-3 py-2  ${isDark ? "bg-[#252525] rounded-xl" : "border border-[#d1d1d1] bg-white rounded-xl"}`}>
				<div className={`flex items-center justify-center gap-1`}>
					<FontAwesomeIcon
						icon={faThumbsDown}
						className={` ${isDark ? "text-xl text-red-500" : "text-xl text-red-500"} `}
					/>
				</div>
				<span className={`text-xl ${poppins.className} ${isDark ? "" : "text-gray-600"}`}>{dislikes}</span>
			</div>
			<div className={`glass-chip flex items-center justify-center gap-2 px-3 py-2  ${isDark ? "bg-[#252525] rounded-xl" : "border border-[#d1d1d1] bg-white rounded-xl"}`}>
				<div className={`flex items-center justify-center gap-1`}>
					<FontAwesomeIcon
						icon={faEye}
						className={` ${isDark ? "text-xl text-blue-500" : "text-blue-500 text-xl"} `}
					/>
				</div>
				<span className={`text-xl ${poppins.className} ${isDark ? "" : "text-gray-600"}`}>{views}</span>
			</div>
		</>
	);
}

export default LikeCountBox;
