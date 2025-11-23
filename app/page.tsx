"use client"

import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import Link from "next/link";
import { useState } from "react";
import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod";
import { FormError } from "./components/FormError";
import { useRouter } from "next/navigation";

export default function Home() {

	const router = useRouter();

	// Visibilidade de senha
	const [showPassord, setShowPasswor] = useState<boolean>(false)

	//Zod schema
	const loginSchema = z.object({
		email: z.string().email("E-mail invalido"),
		password: z.string().min(6, "Senha invalida"),
	})

	type loginSchemaType = z.infer<typeof loginSchema>;

	// Configuração de validação de formulario
	const {
		register,
		handleSubmit,
		formState: { errors },
		setError
	} = useForm<loginSchemaType>({
		resolver: zodResolver(loginSchema),
	});

	// Envio do formulario
	async function onSubmit(data: loginSchemaType) {

		try {
			const res = await fetch("/api/auth/login", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(data),
			});

			const result = await res.json();

			if (!res.ok) {
				setError("email", { message: result.error });
				return;
			}

			router.push("/dashboard");

		} catch (error) {
			alert("Erro ao conectar ao servidor");
		}
	}

	return (
		<div className="min-h-screen bg-indigo-50 flex items-center justify-center p-4">
			<form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
				<h1 className="text-3xl font-bold text-center mb-2">
					Bem-vindo!
				</h1>
				<p className="text-center text-gray-500 mb-6">
					Entre na sua conta para continuar
				</p>

				<div className="mb-4">
					<label className="block font-medium text-sm text-gray-700 mb-2">
						E-mail
					</label>
					<div className="relative">
						<Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
						<input type="text"
							className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
							placeholder="seu@email.com"
							{...register("email")} />
					</div>

					{errors.email && <FormError message={errors.email.message} />}
				</div>

				<div className="mb-4">
					<label className="block font-medium text-sm text-gray-700 mb-2">
						Senha
					</label>
					<div className="relative">
						<Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
						<input type={showPassord ? "text" : "password"}
							className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
							placeholder="••••••••"
							{...register("password")} />
						<button
							type="button"
							className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
							onClick={() => setShowPasswor(!showPassord)}
						>
							{showPassord ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
						</button>
					</div>

					{errors.password && <FormError message={errors.password.message} />}
				</div>

				<button className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition shadow-lg hover:shadow-xl">
					Entrar
				</button>

				<div className="mt-6 text-center">
					<p className="text-gray-600">
						Não tem uma conta?
						<Link href="/register" className="ml-2 text-blue-400 hover:text-blue-700 font-semibold">
							Cadastre-se
						</Link>
					</p>
				</div>
			</form>
		</div>
	);
}
