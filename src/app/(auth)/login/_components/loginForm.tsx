"use client";

import React from "react";
import Link from "next/link";
import { loginSchema } from "@/utils/schemaValidation";
import { toast } from "react-hot-toast";
import { IoEyeSharp } from "react-icons/io5";
import { FaEyeSlash } from "react-icons/fa6";
import Spinner from "@/shared/spinner";
import { Login_action } from "@/server/auth_action";
import SocialProviders from "@/components/SocialProviders";

const LoginForm = () => {
  const [formData, setFormData] = React.useState({
    identifier: "",
    password: "",
  });

  const [errors, setErrors] = React.useState<{
    identifier?: string[];
    password?: string[];
  }>({});

  const [loading, setLoading] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = loginSchema.safeParse(formData);
    setLoading(true);
    if (validation.success) {
      await Login_action(validation.data).then((result) => {
        if (result.success) {
          toast.success("Successfully logged in!", { duration: 2000 });
          setErrors({});
        } else {
          if (result.warning) toast(result.warning);
          else {
            setErrors({
              identifier: result.error?.identifier?._errors,
              password: result.error?.password?._errors,
            });
            toast.error(result.error as string, { duration: 2000 });
          }
          setLoading(false);
        }
      });
    } else {
      const formatted = validation.error.format();
      setErrors({
        identifier: formatted.identifier?._errors,
        password: formatted.password?._errors,
      });
      toast.error("Validation error!", { duration: 2000 });
    }
    setLoading(false);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
        Login
      </h2>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <div>
          <input
            name="identifier"
            id="identifier"
            type="text"
            placeholder="Enter your identifier"
            className="w-full px-4 py-2 border rounded focus:border-[var(--prime_color)] focus:ring-2 focus:ring-blue-200 transition"
            required
            autoComplete="identifier"
            value={formData.identifier}
            onChange={handleChange}
          />
          {errors.identifier && (
            <p className="text-sm text-red-500 mt-1">
              {errors.identifier.join(", ")}
            </p>
          )}
        </div>
        <div className="relative">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            className="w-full px-4 py-2 border rounded focus:border-[var(--prime_color)] focus:ring-2 focus:ring-blue-200 transition pr-10"
            required
            autoComplete="new-password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
          <button
            type="button"
            className="absolute right-2 top-3 text-xl text-gray-500 cursor-pointer"
            onClick={() => setShowPassword((prev) => !prev)}
            tabIndex={-1}
          >
            {showPassword ? <FaEyeSlash /> : <IoEyeSharp />}
          </button>
          {errors.password && (
            <p className="text-sm text-red-500 mt-1">
              {errors.password.join(", ")}
            </p>
          )}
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
            "Sing in"
          )}
        </button>

        <SocialProviders />
        <div>
          <Link
            href="/forgot-password"
            className="text-blue-600 hover:underline text-sm"
          >
            Forgot password?
          </Link>
        </div>
        <div>
          <p className="text-sm text-gray-500 mt-1">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-blue-600 hover:underline">
              Register
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;
