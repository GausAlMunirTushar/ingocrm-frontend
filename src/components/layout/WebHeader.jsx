import Button from "@/components/ui/Button";
import Link from "next/link";

function WebHeader() {
	return (
		<header className="flex max-w-7xl mx-auto justify-between items-center py-6">
			<h1 className="text-3xl font-bold">
				<span className="text-teal-500">Nova</span>CRM
			</h1>

			<ul className="flex gap-10">
				<li>Features</li>
				<li>FAQ</li>
			</ul>
			<div className="flex gap-3">
				<Link href="/login" className="cursor-pointer">
					<Button className="cursor-pointer">Login</Button>
				</Link>
				<Button>Signup</Button>
			</div>
		</header>
	);
}

export default WebHeader;
