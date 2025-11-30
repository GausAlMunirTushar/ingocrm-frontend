import { MdDashboard } from "react-icons/md";
import { RiDashboard2Fill } from "react-icons/ri";
import Link from "next/link";

const DashboardSidebar = () => {
	return (
		<aside className=" h-screen">
			<h1 className="text-3xl font-bold my-6 text-center">
				<span className="text-teal-500">Nova</span>CRM
			</h1>
			<div>
				<ul>
					<li>
						<Link
							className="flex gap-2 items-center text-xl bg-gray-100 py-2 my-2 mx-2 px-2 rounded"
							href="/dashboard"
						>
							{" "}
							<MdDashboard /> Dashboard
						</Link>
					</li>
					<li>
						<Link
							className="flex gap-2 items-center text-xl bg-gray-100 py-2 my-2 mx-2 px-2 rounded"
							href="/insights"
						>
							{" "}
							<RiDashboard2Fill /> Insights
						</Link>
					</li>
				</ul>
			</div>
		</aside>
	);
};

export default DashboardSidebar;
