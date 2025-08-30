"use client";

import React from "react";
import Link from "next/link";
import { forgotPasswordSchema } from "@/utils/schemaValidation";
import Spinner from "@/shared/spinner";
import { forgotPasswordAction } from "@/server/auth_action";
import toast from "react-hot-toast";

const ForgetPassword = () => {
  const [email, setEmail] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setEmail(value);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = forgotPasswordSchema.safeParse({ email });
    setLoading(true);
    if (validation.success) {
      await forgotPasswordAction(email).then((result) => {
        if (result.success) {
          toast.success("Successfully sending mail !", { duration: 2000 });
        } else {
          toast.error(result.error as string, { duration: 2000 });
          setLoading(false);
        }
      });
    } else {
      toast.error("Validation error!", { duration: 2000 });
    }
    setLoading(false);
  };

  return (
    <section className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-100 to-blue-300">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-sm">
        <div>
          <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
            Forgot password
          </h2>
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div>
              <input
                name="email"
                id="email"
                type="text"
                placeholder="Enter your email"
                className="w-full px-4 py-2 border rounded focus:border-[var(--prime_color)] focus:ring-2 focus:ring-blue-200 transition"
                required
                autoComplete="email"
                value={email}
                onChange={handleChange}
              />
            </div>
            <button
              type="submit"
              className={` ${
                loading ? "opacity-70 cursor-not-allowed" : "cursor-pointer"
              } w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition font-semibold`}
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <Spinner color="white" /> <p>loading</p>
                </div>
              ) : (
                "Send mail"
              )}
            </button>

            <div>
              <p className="text-sm text-gray-500 mt-1">
                Don&apos;t have an account?{" "}
                <Link
                  href="/register"
                  className="text-blue-600 hover:underline"
                >
                  Register
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ForgetPassword;
