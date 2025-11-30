import { LuMessageSquareDashed } from "react-icons/lu";
import { IoIosNotificationsOutline } from "react-icons/io";

const DashboardHeader = () => {
	return (
		<header className="py-4 flex justify-between">
			<input
				className="px-4 py-1 border-none bg-gray-200 rounded"
				type="search"
				placeholder="Search..."
			/>
			<div className="flex gap-2">
				<LuMessageSquareDashed />
				<IoIosNotificationsOutline />
			</div>
		</header>
	);
};

export default DashboardHeader;
