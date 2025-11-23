"use client"

import { useRouter } from "next/navigation";

export default function dashboard() {

	const router = useRouter();

	async function logout() {
		try {
			const res = await fetch("/api/auth/logout", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				}
			});

			const result = await res.json();

			if (!res.ok) {
				console.log(result.error)

			} else {
				router.push("/");
			}

		} catch (err) {
			console.error("Erro:", err);
		}
	}

	return (
		<div className="min-h-screen flex items-center justify-center">
			<div className="bg-white p-8 rounded-lg shadow-md border border-black flex flex-col gap-4 items-center justify-center">
				<h1 className="text-2xl font-semibold text-gray-800">
					Você está logado
				</h1>
				<button onClick={() => logout()} className="py-2 px-8 rounded-2xl bg-blue-500 hover:bg-blue-600 text-white">
					Sair
				</button>
			</div>
		</div>
	);
}