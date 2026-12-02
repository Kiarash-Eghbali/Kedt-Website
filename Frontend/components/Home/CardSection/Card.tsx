import CardInterFace from "@/types/CardInterFace";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


function Card({ icon, title, body, className }: CardInterFace) {
	return (
		<>
			<div className={`glass-card service-card ${className ? className : ""} border px-2 py-7 rounded-xl text-center flex items-center justify-center flex-col gap-5 my-10 w-[80%] h-[80%] md:w-[90%] lg:w-[70%] xl:w-[95%]  mx-auto  `}>
				<FontAwesomeIcon
					icon={icon}
					className={`text-4xl xl:text-5xl`}
				/>
				<h3 className={`text-lg font-bold lg:text-sm xl:text-xl`}>{title}</h3>
				<p className={`text-xs m-1 mt-2`}>{body}</p>
			</div>
		</>
	);
}

export default Card;
