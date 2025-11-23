import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import bcrypt from "bcryptjs";
import { signAccessToken } from "../../../lib/auth";

export async function POST(req: Request) {
	try {
		const { email, password } = await req.json();

		const user = await prisma.user.findUnique({
			where: { email },
		});

		if (!user) {
			return NextResponse.json(
				{ error: "Email ou senha inválido" },
				{ status: 400 }
			);
		}

		const match = await bcrypt.compare(password, user.password);

		if (!match) {
			return NextResponse.json(
				{ error: "Email ou senha inválidos" },
				{ status: 400 }
			);
		}

		const token = signAccessToken({ id: user.id, email: user.email });
		const res = NextResponse.json({ message: "Logado com sucesso" });

		res.cookies.set("accessToken", token, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "strict",
			path: "/",
			maxAge: 60 * 60 * 24 * 7,
		});

		return res;

	} catch (error) {
		return NextResponse.json(
			{ error: "Erro interno ao fazer login" },
			{ status: 500 }
		);
	}
}