import NextAuth from "next-auth";
import authConfig from "./auth.config";

import { PrismaClient, Role } from "@prisma/client";
import { PrismaAdapter } from "@auth/prisma-adapter";

const prisma = new PrismaClient();

export const runtime = "nodejs";

export const { handlers, auth, signIn, signOut } = NextAuth({
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const userdb = await prisma.user.findUnique({
          where: { id: user.id },
        });
        if (userdb) {
          token.role = userdb.role;
          token.isTwoStepEnable = userdb.isTwoStepEnable;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
        session.user.role = token.role as Role;
        session.user.isTwoStepEnable = token.isTwoStepEnable as boolean;
      }
      return session;
    },
    async signIn({ user, account }) {
      if (account?.provider !== "credentials") return true;

      const userDb = await prisma.user.findUnique({ where: { id: user.id } });
      if (!userDb?.emailVerified) return false;
      return true;
    },
  },
  events: {
    async createUser({ user }) {
      const username = user.name
        ? user.name.replace(/\s+/g, "").toLowerCase()
        : "user" + Date.now();
      await prisma.user.update({
        where: { id: user.id },
        data: { username, role: "USER" },
      });
    },
    async linkAccount({ user }) {
      await prisma.user.update({
        where: { id: user.id },
        data: { emailVerified: new Date() },
      });
    },
  },
  secret: process.env.AUTH_SECRET,
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  ...authConfig,
});
