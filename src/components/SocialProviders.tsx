"use client";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { signIn } from "next-auth/react";

type Provider = "google" | "github";

const SocialProviders = () => {
  const socialLoginHandler = (provider: Provider) => {
    signIn(provider, { redirectTo: "/profile" });
  };

  return (
    <div className="flex gap-2 mt-1">
      <button
        onClick={() => socialLoginHandler("google")}
        type="button"
        className="w-full py-2 bg-white border border-gray-300 rounded hover:bg-gray-100 transition
           flex items-center justify-center gap-1 p-2 cursor-pointer"
      >
        <FcGoogle className="text-5xl" />
        Sign in with Google
      </button>
      <button
        onClick={() => socialLoginHandler("github")}
        type="button"
        className="w-full py-2 bg-white border border-gray-300 rounded hover:bg-gray-100 transition
           flex items-center justify-center gap-1 p-2 cursor-pointer"
      >
        <FaGithub className="text-5xl" />
        Sign in with GitHub
      </button>
    </div>
  );
};

export default SocialProviders;
