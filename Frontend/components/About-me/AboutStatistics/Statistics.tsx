"use client";
import { useThemeContext } from "@/contexts/ThemeContext";
import StatisticsInterface from "@/types/StatisticsInterface";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Statistics({ icon, name, content, className, classIcon, classTitle, classContent }: StatisticsInterface) {
    const { isDark } = useThemeContext();
    return (
        <>
            <div className={`stat-card group border-b ${className ? className : ""} ${isDark ? "border-[#252525]" : "border-gray-300"} hover:scale-110 transition-all duration-150 py-2 px-5 mt-5 flex items-center justify-center flex-col gap-2 `}>
                <FontAwesomeIcon
                    icon={icon}
                    className={`${classIcon ? classIcon : ""} text-2xl`}
                />
                <h3 className={` ${classTitle ? classTitle : ""} transition-all  duration-150  text-lg font-bold ${isDark ? "text-gray-300" : "text-gray-700"} `}>{name}</h3>
                <h2 className={` ${classContent ? classContent : ""} ${isDark ? "text-gray-100" : "text-[#252525]"}`}>{content}</h2>
            </div>
        </>
    )
};

export default Statistics;