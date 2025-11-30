import Image from "next/image";

const SolutionCard = ({ name, description, icon }) => {
	return (
		<div className="max-w-52 border">
			<h3 className="">{name}</h3>
			<p className="">{description}</p>
			<Image src={icon} alt="Icon" height={100} width={100} />
		</div>
	);
};

export default SolutionCard;
