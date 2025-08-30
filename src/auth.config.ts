import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import { loginSchema } from "./utils/schemaValidation";
import bcrypt from "bcryptjs";
import { prisma } from "./lib/prisma";

export default {
  providers: [
    Credentials({
      async authorize(data) {
        const res = loginSchema.safeParse(data);
        if (!res.success) return null;
        const user = await prisma.user.findFirst({
          where: {
            OR: [
              { email: res.data.identifier },
              { username: res.data.identifier },
            ],
          },
        });
        if (!user || !user.password) return null;
        const isPasswordValid = await bcrypt.compare(
          res.data.password,
          user.password
        );
        if (!isPasswordValid) return null;
        return {
          id: user.id,
          name: user.username,
          email: user.email,
        };
      },
    }),
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
} satisfies NextAuthConfig;
