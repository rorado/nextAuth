/* eslint-disable @typescript-eslint/no-unused-vars */
"use server";

import { loginSchema, registerSchema } from "@/utils/schemaValidation";
import z, { email } from "zod";
import { prisma } from "../lib/prisma";
import bcrypt from "bcryptjs";
import { signIn } from "@/auth";
import { signOut } from "@/auth";
import { AuthError } from "next-auth";
import { generateVerificationToken } from "@/utils/generateToken";
import { sendMail } from "@/utils/mailsender";
import { EmailTemplate } from "@/components/mail/EmailTemplate";
import { ResetPasswordTemplate } from "@/components/mail/ResetPasswordTemplate";
import { verifyResetPasswordAction } from "./verifacition_action";

export const Login_action = async (data: z.infer<typeof loginSchema>) => {
  const res = loginSchema.safeParse(data);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (!res.success) return { success: false, error: res.error.message as any };

  try {
    const user = await prisma.user.findFirst({
      where: {
        OR: [{ email: res.data.identifier }, { username: res.data.identifier }],
      },
    });

    if (!user || !user?.password || !user?.email)
      return { success: false, error: "Invalid credencial" };
    const passwordMatch = await bcrypt.compare(
      res.data.password,
      user.password
    );
    if (!passwordMatch)
      return { success: false, error: "Invalid identifier or password" };

    if (!user?.emailVerified) {
      const tokenVerify = await generateVerificationToken(res.data.identifier);
      const token = tokenVerify.token;
      if (!token) {
        return { success: false, error: "Something went wrong" };
      }
      const link = `${process.env.DOMAIN}/verify?token=${token}`;
      const sendMailRes = await sendMail({
        user,
        template: EmailTemplate({
          firstName: user.name || user.username!,
          link,
        }),
        subject: "Verify your email address",
      });
      if (!sendMailRes.success)
        return { success: false, error: "Something went wrong" };

      return {
        success: false,
        warning: "Please verify your email to continue",
      };
    }

    await signIn("credentials", {
      redirectTo: "/profile",
      identifier: res.data.identifier,
      password: res.data.password,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return { success: false, error: "Invalid email or password" };
        default:
          return { success: false, error: "Something went wrong" };
      }
    }
    throw error;
  }

  return { success: true, data: res.data };
};

export const Register_action = async (data: z.infer<typeof registerSchema>) => {
  const res = registerSchema.safeParse(data);
  if (!res.success) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return { success: false, error: res.error.format() as any };
  }
  try {
    const isEmailExists = await prisma.user.findFirst({
      where: { email: res.data.email },
    });
    const isUsernameExists = await prisma.user.findFirst({
      where: { username: res.data.username },
    });

    if (isUsernameExists) {
      return {
        success: false,
        error: { username: { _errors: ["Username already exists"] } },
      };
    } else if (isEmailExists) {
      return {
        success: false,
        error: { email: { _errors: ["Email already exists"] } },
      };
    } else if (!isEmailExists && !isUsernameExists) {
      const { password, confirmPassword, ...data_user } = res.data;
      const hashPassword = await bcrypt.hash(password, 10);
      const user = await prisma.user.create({
        data: {
          email: res.data.email,
          username: res.data.username,
          password: hashPassword,
        },
      });

      const tokenVerify = await generateVerificationToken(res.data.email);
      const token = tokenVerify.token;
      if (!token) {
        return { success: false, error: "Something went wrong" };
      }
      const link = `${process.env.DOMAIN}/verify?token=${token}`;
      const sendMailRes = await sendMail({
        user,
        template: EmailTemplate({
          firstName: user.name || user.username!,
          link,
        }),
        subject: "Verify your email address",
      });
      if (!sendMailRes.success)
        return { success: false, error: "Something went wrong" };

      return { success: true, data_user };
    }
  } catch {
    return { success: false, error: "Something went wrong" };
  }
  return { success: false, error: "Something went wrong" };
};

export const signout_action = async () => {
  await signOut();
};

export const forgotPasswordAction = async (email: string) => {
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return {
        success: false,
        error: "Invalid email",
      };
    }
    const generateToken = await generateVerificationToken(email);
    if (!generateToken) {
      return { success: false, error: "Something went wrong" };
    }
    await sendMail({
      user,
      subject: "Reset password",
      template: ResetPasswordTemplate({
        firstName: user.name || user.username!,
        link: `${process.env.DOMAIN}/reset-password?token=${generateToken.token}&email=${user.email}`,
      }),
    });
    return { success: true };
  } catch {
    return { success: false, error: "Something went wrong" };
  }
};

export const resetPassword = async (
  token: string,
  email: string,
  password: string
) => {
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return { success: false, error: "user not found" };
    const resetPasswordAction = await verifyResetPasswordAction(
      token,
      password
    );
    if (!resetPasswordAction.success)
      return { success: false, error: resetPasswordAction.error };
    return { success: true };
  } catch {
    return { success: false, error: "Something went wrong" };
  }
};

export const toggleTwoStepuAction = async (
  userId: string,
  isTwoStepEnable: boolean
) => {
  try {
    const user = prisma.user.findUnique({ where: { id: userId } });
    if (!user) return { success: false, error: "User not found" };
    await prisma.user.update({
      where: { id: userId },
      data: { isTwoStepEnable },
    });
    return { success: true };
  } catch {
    return { success: false, error: "Some Ting went wrong" };
  }
};
