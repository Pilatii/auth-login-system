import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
	try {
		const { email, password } = await req.json();

		const existingUser = await prisma.user.findUnique({
			where: { email },
		});

		if (existingUser) {
			return NextResponse.json(
				{ error: "Email já cadastrado" },
				{ status: 400 }
			);
		}

		const hashed = await bcrypt.hash(password, 10);

		const user = await prisma.user.create({
			data: { email, password: hashed },
		});

		return NextResponse.json({ message: "User created", user });
	} catch (error) {
		return NextResponse.json(
			{ error: "Erro ao criar usuário" },
			{ status: 500 }
		);
	}
}