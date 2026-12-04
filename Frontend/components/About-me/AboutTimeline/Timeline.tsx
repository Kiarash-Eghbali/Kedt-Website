import TimelineInterface from "@/types/TimelineInterface";

function Timeline({ year, title, content, className, classYear, classTitle, classContent }: TimelineInterface) {
    return (
        <div className={`timeline-card w-[95%] mx-auto flex md:w-[80%] items-center px-1 py-3 rounded-md flex-col ${className ?? ""}`}>
            <div className="self-start w-full flex items-center gap-3 px-1">
                <div className="timeline-year-badge px-2 py-3 pt-4 md:px-4 md:py-5 md:pt-6 flex items-center justify-center">
                    <span className={`${classYear ?? ""} md:text-xl font-bold`}>{year}</span>
                </div>
                <div className="grid grid-cols-1 w-full">
                    <h3 className={`${classTitle ?? ""} text-xs md:text-xl`}>{title}</h3>
                    <p className={`${classContent ?? ""} hidden md:block md:min-h-20 text-sm pt-2`}>{content}</p>
                </div>
            </div>
            <div className="w-[90%] md:hidden">
                <p className={`w-full px-1 mx-auto text-xs mt-2 ${classContent ?? ""}`}>{content}</p>
            </div>
        </div>
    );
}

export default Timeline;
