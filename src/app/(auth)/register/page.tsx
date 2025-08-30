import React from "react";
import RegisterForm from "./_components/registerForm";

const RegisterPage = () => {
  return (
    <section className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-100 to-blue-300">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-sm">
        <RegisterForm />
      </div>
    </section>
  );
};

export default RegisterPage;
