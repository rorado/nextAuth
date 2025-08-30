import React from "react";
import LoginForm from "./_components/loginForm";

const LoginPage = () => {
  return (
    <section className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-100 to-blue-300">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-sm">
        <LoginForm />
      </div>
    </section>
  );
};

export default LoginPage;
