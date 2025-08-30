"use server";
import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma";

export const verifyEmailAction = async (token: string) => {
  try {
    const verificationToken = await prisma.verificationToken.findFirst({
      where: { token },
    });
    if (!verificationToken)
      return { success: false, error: "Invalid or expired token" };

    const isExpired = verificationToken.expires < new Date();
    if (isExpired) {
      await prisma.verificationToken.delete({
        where: { id: verificationToken.id },
      });
      return { success: false, error: "Invalid or expired token" };
    }
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: verificationToken.identifier },
          { username: verificationToken.identifier },
        ],
      },
    });
    if (!user) return { success: false, error: "Invalid or expired token" };
    await prisma.user.update({
      where: { id: user.id },
      data: { emailVerified: new Date() },
    });
    return { success: true };
  } catch {
    return { success: false, error: "Invalid or expired token" };
  }
};

export const verifyResetPasswordAction = async (
  token: string,
  password: string
) => {
  try {
    const verificationToken = await prisma.verificationToken.findFirst({
      where: { token },
    });
    if (!verificationToken)
      return { success: false, error: "Invalid or expired token" };

    const isExpired = verificationToken.expires < new Date();
    if (isExpired) {
      await prisma.verificationToken.delete({
        where: { id: verificationToken.id },
      });
      return { success: false, error: "Invalid or expired token" };
    }
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: verificationToken.identifier },
          { username: verificationToken.identifier },
        ],
      },
    });
    if (!user) return { success: false, error: "Invalid or expired token" };
    const hashPassword = await bcrypt.hash(password, 10);
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashPassword },
    });
    return { success: true };
  } catch {
    return { success: false, error: "Invalid or expired token" };
  }
};
