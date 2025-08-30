import { User } from "@prisma/client";
import { Resend } from "resend";

interface IsendMailProps {
  user: User;
  subject?: string;
  template?: React.ReactNode;
}

const resend = new Resend(process.env.RESEND_API_KEY!);

export const sendMail = async ({
  user,
  subject = "Verify your email address",
  template,
}: IsendMailProps) => {
  try {
    resend.emails.send({
      from: "onboarding@resend.dev",
      to: user.email,
      subject: subject!,
      react: template,
    });
    return { success: true };
  } catch {
    return { success: false };
  }
};
