import WebHeader from "@/components/layout/WebHeader";

const WebLayout = ({ children }) => {
	return (
		<div>
			<WebHeader />
			{children}
		</div>
	);
};
export default WebLayout;
