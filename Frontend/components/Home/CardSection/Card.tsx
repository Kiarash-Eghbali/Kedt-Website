import CardInterFace from "@/types/CardInterFace";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Card({ icon, title, body, className }: CardInterFace) {
	return (
		<article className={`glass-card service-card ${className ?? ""}`}>
			<div className="service-card-icon">
				<FontAwesomeIcon icon={icon} />
			</div>
			<h3>{title}</h3>
			<p>{body}</p>
		</article>
	);
}

export default Card;
