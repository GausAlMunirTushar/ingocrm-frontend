import React from "react";

const Input = ({ type, label, placeholder }) => {
	return (
		<div className="flex flex-col px-2 my-2">
			<label className="font-semibold mb-1" htmlFor="">
				{label}
			</label>
			<input
				type={type}
				className="border border-gray-300 py-2 px-4 rounded-lg"
				placeholder={placeholder}
			/>
		</div>
	);
};

export default Input;
