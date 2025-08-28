import { PrismaAdapter } from "@next-auth/prisma-adapter";
import GithubProvider from "next-auth/providers/github";
import { prisma } from "@/lib/prisma";
import { NextAuthOptions } from "next-auth";

export const authOptions: NextAuthOptions = {
	adapter: PrismaAdapter(prisma),
	providers: [
		GithubProvider({
			clientId: process.env.GITHUB_ID!,
			clientSecret: process.env.GITHUB_SECRET!,
		}),
		// Add more providers as needed
	],
	session: { strategy: "database" },
	callbacks: {
		async session({ session, user }) {
			if (session.user && user && typeof user === "object") {
				const u = user as { id?: string; role?: string };
				(session.user as { id?: string }).id = u.id;
				(session.user as { role?: string }).role = u.role;
			}
			return session;
		},
		async signIn({ user }) {
			const u = user as { id: string; role?: string };
			if (!u.role) {
				await prisma.user.update({ where: { id: u.id }, data: { role: "USER" } });
			}
			return true;
		},
	},
	secret: process.env.NEXTAUTH_SECRET,
	pages: {
		signIn: "/auth/signin",
		error: "/auth/error",
	},
};
