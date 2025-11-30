import DashboardHeader from "@/components/layout/DashboardHeader";
import DashboardSidebar from "@/components/layout/DashboardSidebar";

const DashboardLayout = ({ children }) => {
	return (
		<div className="flex">
			<div className="w-60">
				<DashboardSidebar />
			</div>
			<div className="w-full">
				<DashboardHeader />
				<div className="bg-gray-100">{children}</div>
			</div>
		</div>
	);
};

export default DashboardLayout;
