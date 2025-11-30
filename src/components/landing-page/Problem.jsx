import Image from "next/image";

const Problem = () => {
	return (
		<div className="max-w-7xl mx-auto flex">
			<div className="w-3/12">
				<Image
					src="/images/web/vector.png"
					alt="vector image"
					width={200}
					height={200}
					className="w-full"
				/>
			</div>
			<div className="w-9/12 space-y-4">
				<p>THE PROBLEM</p>
				<h3 className="text-3xl font-semibold">
					The struggle of streamlining customer interactions
				</h3>
				<p className="text-lg">
					In today’s digital age, customers expect seamless and
					personalized experiences. However, businesses often struggle
					to manage customer interactions across multiple channels,
					resulting in disjointed, inefficient, and frustrating
					interactions. This can lead to dissatisfied customers and a
					poor brand reputation.
				</p>
			</div>
		</div>
	);
};

export default Problem;
