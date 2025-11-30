import Image from "next/image";
import Button from "../ui/Button";

const Hero = () => {
	return (
		<div className="max-w-7xl mx-auto flex flex-col justify-center items-center py-20">
			<h1 className="text-5xl text-center">
				Increase your productivity <br />
				<span className="text-teal-500 mt-1">
					Customer relationship simplified
				</span>
			</h1>
			<p className="w-1/2 mt-4 text-gray-500">
				With seamless integrations, power analytics, and advanced
				marketing tools, you can take your business to the next level
				and create sustainable growth with NovaCRM
			</p>
			<Button className="mt-4 text-white px-8"> Get Started</Button>
			<div>
				<Image
					width={800}
					height={500}
					alt="Dashboard"
					className=""
					src="/images/web/dashboard.png"
				/>
			</div>
		</div>
	);
};

export default Hero;
