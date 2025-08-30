import { prisma } from "@/lib/prisma";
import { randomUUID } from "node:crypto";

export const generateVerificationToken = async (identifier: string) => {
  const verificationToken = await prisma.verificationToken.findFirst({
    where: { identifier: identifier },
  });
  if (verificationToken) {
    await prisma.verificationToken.delete({
      where: { id: verificationToken.id },
    });
  }
  const newVerificatonToken = await prisma.verificationToken.create({
    data: {
      identifier,
      token: randomUUID(),
      expires: new Date(Date.now() + 60 * 60 * 1000),
    },
  });
  return newVerificatonToken;
};
