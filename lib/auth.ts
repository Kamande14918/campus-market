// lib/auth.ts
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import NextAuthOptions from "next-auth"; // for type only if TS complains import differently
import CredentialsProvider from "next-auth/providers/credentials";
import GithubProvider from "next-auth/providers/github";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export const authOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) return null;
        const user = await prisma.user.findUnique({ where: { email: credentials.email } });
        if (!user || !user.password) return null;
        const valid = await bcrypt.compare(credentials.password, user.password);
        if (!valid) return null;
        return { id: user.id, name: user.name ?? undefined, email: user.email };
      },
    }),
    // keep GitHub (or other providers) if you want OAuth as well
    GithubProvider({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
    }),
  ],
  session: { strategy: "database" },
  callbacks: {
    async session({ session, user }) {
      // attach user id and role to session
      (session as any).user.id = user.id;
      (session as any).user.role = (user as any).role;
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};
