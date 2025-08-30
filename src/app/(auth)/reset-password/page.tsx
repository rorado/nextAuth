import React from "react";
import ResetPasswordForm from "./_components/ResetPasswordForm";

interface IVerifyPage {
  searchParams: Promise<{ token: string; email: string }>;
}

export const ResetPassword = async ({ searchParams }: IVerifyPage) => {
  const { token, email } = await searchParams;

  return (
    <section className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-100 to-blue-300">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-sm">
        <ResetPasswordForm token={token} email={email} />
      </div>
    </section>
  );
};

export default ResetPassword;
