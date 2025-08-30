import { verifyEmailAction } from "@/server/verifacition_action";
import Link from "next/link";
import React from "react";
import { GoVerified } from "react-icons/go";
import { VscError } from "react-icons/vsc";

interface IVerifyPage {
  searchParams: Promise<{ token: string }>;
}

const VerifyPage = async ({ searchParams }: IVerifyPage) => {
  const currentSearchParam = await searchParams;
  const verify = await verifyEmailAction(currentSearchParam.token);
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md text-center">
        <h1 className="text-2xl font-bold mb-4 text-gray-800">
          Email Verification
        </h1>
        <div className="text-gray-600 mb-6">
          {verify.success ? (
            <div className="flex items-center gap-4 text-green-600">
              <GoVerified className="text-5xl" />
              <p>
                Your email has been successfully verified! You can now log in to
                your account.
              </p>
            </div>
          ) : (
            <div className="flex items-center gap-4 text-red-600">
              <VscError className="text-5xl" />
              <p>
                Invalid or expired token. Please request a new verification
                email.
              </p>
            </div>
          )}
        </div>
        <Link
          href="/login"
          className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Go to Login
        </Link>
      </div>
    </div>
  );
};

export default VerifyPage;
