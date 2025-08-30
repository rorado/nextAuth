"use client";

import React from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { registerSchema } from "@/utils/schemaValidation";
import { IoEyeSharp } from "react-icons/io5";
import { FaEyeSlash } from "react-icons/fa6";
import Spinner from "@/shared/spinner";
import { Register_action } from "@/server/auth_action";
import { useRouter } from "next/navigation";
import SocialProviders from "@/components/SocialProviders";

const RegisterForm = () => {
  const [formData, setFormData] = React.useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = React.useState(false);
  const [errors, setErrors] = React.useState<{
    username?: string[];
    email?: string[];
    password?: string[];
    confirmPassword?: string[];
  }>({});

  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = registerSchema.safeParse(formData);
    setLoading(true);
    if (res.success) {
      await Register_action(res.data).then((result) => {
        if (result.success) {
          toast.success("Successfully logged in!, check your email", {
            duration: 2000,
          });
          setErrors({});
          router.push("/login");
        } else {
          setErrors({
            username: result.error?.username?._errors,
            email: result.error?.email?._errors,
            password: result.error?.password?._errors,
            confirmPassword: result.error?.confirmPassword?._errors,
          });
          toast.error("Validation error!", { duration: 2000 });
        }
      });
    } else {
      const formatted = res.error.format();
      console.log(formatted);
      setErrors({
        username: formatted.username?._errors,
        email: formatted.email?._errors,
        confirmPassword: formatted.confirmPassword?._errors,
        password: formatted.password?._errors,
      });
      toast.error("Validation error!", { duration: 2000 });
    }
    setLoading(false);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
        Register
      </h2>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <div>
          <input
            id="username"
            type="text"
            name="username"
            value={formData.username}
            placeholder="Enter your username"
            className="w-full px-4 py-2 border rounded focus:border-[var(--prime_color)] focus:ring-2 focus:ring-blue-200 transition"
            required
            autoComplete="username"
            onChange={handleChange}
          />
          {errors.username && (
            <p className="text-sm text-red-500 mt-1">
              {errors.username.join(", ")}
            </p>
          )}
        </div>

        <div>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-2 border rounded focus:border-[var(--prime_color)] focus:ring-2 focus:ring-blue-200 transition"
            required
            autoComplete="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && (
            <p className="text-sm text-red-500 mt-1">
              {errors.email.join(", ")}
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
            className=" absolute right-2 top-3 text-xl text-gray-500 cursor-pointer"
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
        <div className="relative">
          <input
            id="confirmPassword"
            type={showConfirm ? "text" : "password"}
            placeholder="Enter your confirm password"
            className="w-full px-4 py-2 border rounded focus:border-[var(--prime_color)] focus:ring-2 focus:ring-blue-200 transition pr-10"
            required
            autoComplete="new-password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          <button
            type="button"
            className=" absolute right-2 top-3 text-xl text-gray-500 cursor-pointer"
            onClick={() => setShowConfirm((prev) => !prev)}
            tabIndex={-1}
          >
            {showConfirm ? <FaEyeSlash /> : <IoEyeSharp />}
          </button>
          {errors.confirmPassword && (
            <p className="text-sm text-red-500 mt-1">
              {errors.confirmPassword.join(", ")}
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
            "Register"
          )}
        </button>

        <SocialProviders />
        <div>
          <p className="text-sm text-gray-500 mt-4 text-center">
            Already have an account?{" "}
            <Link href="/login" className="text-blue-600 hover:underline">
              Login
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default RegisterForm;
