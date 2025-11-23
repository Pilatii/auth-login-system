"use client"

import { Eye, EyeOff, Mail, Lock, User } from 'lucide-react';
import Link from "next/link";
import { useState } from "react";
import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod";
import { FormError } from "../components/FormError";
import { useRouter } from "next/navigation";

export default function register() {

	const router = useRouter();

	// Visibilidade da senha
	const [showPassord, setShowPasswor] = useState<boolean>(false)
	const [showConfirmPassord, setShowConfirmPasswor] = useState<boolean>(false)

	//Zod schema
	const registerSchema = z.object({
		userName: z.string().min(3, "Nome invalido"),
		email: z.string().email("E-mail invalido"),
		password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
		confirmPassword: z.string().min(6, "A senha deve ter pelo menos 6 caracteres")
	}).refine((data) => data.password === data.confirmPassword, {
		message: "As senhas não coincidem",
		path: ["confirmPassword"]
	})

	type RegisterSchemaType = z.infer<typeof registerSchema>;

	// Configuração de validação de formulario
	const {
		register,
		handleSubmit,
		formState: { errors },
		setError
	} = useForm<RegisterSchemaType>({
		resolver: zodResolver(registerSchema),
	});

	// Envio do formulario
	async function onSubmit(data: RegisterSchemaType) {
		try {
			const res = await fetch("/api/auth/register", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					email: data.email,
					password: data.password,
				}),
			});

			const result = await res.json();

			if (!res.ok) {
				if (result.error.includes("Email")) {
					setError("email", { message: result.error });
				}
			} else {
				alert("Usuário cadastrado com sucesso!");
				router.push("/");
			}


		} catch (err) {
			console.error("Erro:", err);
		}
	}


	return (
		<div className="min-h-screen bg-indigo-50 flex items-center justify-center p-4">
			<form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
				<h1 className="text-3xl font-bold text-center mb-2">
					Bem-vindo!
				</h1>
				<p className="text-center text-gray-500 mb-6">
					Crie sua conta para continuar
				</p>

				<div className="mb-4">
					<label className="block font-medium text-sm text-gray-700 mb-2">
						Nome completo
					</label>
					<div className="relative">
						<User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
						<input type="text"
							className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
							placeholder="Seu nome"
							{...register("userName")} />

					</div>

					{errors.userName && <FormError message={errors.userName.message} />}
				</div>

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

				<div className="mb-8">
					<label className="block font-medium text-sm text-gray-700 mb-2">
						Confirmar senha
					</label>
					<div className="relative">
						<Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
						<input type={showConfirmPassord ? "text" : "password"}
							className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
							placeholder="••••••••"
							{...register("confirmPassword")} />
						<button
							type="button"
							className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
							onClick={() => setShowConfirmPasswor(!showConfirmPassord)}
						>
							{showConfirmPassord ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
						</button>

					</div>

					{errors.confirmPassword && <FormError message={errors.confirmPassword.message} />}
				</div>

				<button className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition shadow-lg hover:shadow-xl">
					Cadastrar
				</button>

				<div className="mt-6 text-center">
					<p className="text-gray-600">
						Ja tem uma conta?
						<Link href="/" className="ml-2 text-blue-400 hover:text-blue-700 font-semibold">
							Entre
						</Link>
					</p>
				</div>
			</form>
		</div>
	)
}