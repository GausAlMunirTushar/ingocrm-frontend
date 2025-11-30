const Button = ({ children, className }) => {
	return (
		<div>
			<button className={` bg-teal-500 py-2 px-4 rounded ${className}`}>
				{children}
			</button>
		</div>
	);
};

export default Button;
