import Link from "next/link";
import Image from "next/image";
import { FcGoogle } from "react-icons/fc";
import Input from "../ui/Input";
import Button from "../ui/Button";

const LoginForm = () => {
	return (
		<section className="max-w-7xl mx-auto bg-white flex rounded-lg">
			<div className="w-1/2 p-4 flex flex-col">
				<div className="flex justify-between">
					<h1 className=" font-bold">
						<span className="text-teal-500">Nova</span>CRM
					</h1>
					<p>
						{`Don't have account ?`}{" "}
						<Link href="/register">Register </Link>
					</p>
				</div>
				<div className="py-12">
					<div className="px-2">
						<h1 className="text-2xl text-center font-semibold">
							Welcome to NovaCRM!
						</h1>
						<p className="text-gray-400 mb-3 text-center">
							Best tool for business management
						</p>
						<button className="flex text-md gap-4 items-center justify-center border border-gray-300 rounded-lg w-full px-4 py-2">
							<FcGoogle />
							<p>Sigin in with Google</p>
						</button>
					</div>
					<div>
						<Input
							label="Email"
							type="email"
							placeholder="email@example.com"
						/>
						<Input
							label="Password"
							type="password"
							placeholder="*********"
						/>
						<div className="px-2 my-4">
							<Button className="w-full rounded-lg text-white">
								Sign In
							</Button>
						</div>
					</div>
				</div>
			</div>
			<div className="w-1/2">
				<Image
					src="/images/auth/register-poster.png"
					alt="Register Poster"
					width={400}
					height={1000}
					className="rounded-r-lg"
				/>
			</div>
		</section>
	);
};

export default LoginForm;
