import solutionData from "@/data/solution";
import React from "react";
import SolutionCard from "./SolutionCard";

const Solution = () => {
	return (
		<section className="max-w-7xl mx-auto py-10 ">
			<p className="text-center uppercase">The Solution</p>
			<h3 className="text-center text-2xl font-semibold">
				NovaCRM makes customer interactions easy
			</h3>
			<div className="flex flex-wrap">
				{solutionData.map((item) => (
					<SolutionCard
						key={item.id}
						name={item.name}
						description={item.description}
						icon={item.icon}
					/>
				))}
			</div>
		</section>
	);
};

export default Solution;
