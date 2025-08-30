"use client";

import { resetPassword } from "@/server/auth_action";
import Spinner from "@/shared/spinner";
import { PasswordSchema } from "@/utils/schemaValidation";
import { useRouter } from "next/navigation";
import React from "react";
import toast from "react-hot-toast";
import { FaEyeSlash } from "react-icons/fa6";
import { IoEyeSharp } from "react-icons/io5";

interface Ipop {
  token: string;
  email: string;
}

const ResetPasswordForm = ({ token, email }: Ipop) => {
  const [formData, setFormData] = React.useState({
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = React.useState<{
    password?: string[];
    confirmPassword?: string[];
  }>({});

  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = PasswordSchema.safeParse(formData);
    setLoading(true);
    if (validation.success) {
      await resetPassword(token, email, formData.password).then((result) => {
        if (result.success) {
          toast.success("Successfully reset password!", { duration: 2000 });
          router.replace("/login");
          setErrors({});
        } else {
          toast.error(result.error as string, { duration: 2000 });
          setLoading(false);
        }
      });
    } else {
      const formatted = validation.error.format();
      setErrors({
        password: formatted.password?._errors,
        confirmPassword: formatted.confirmPassword?._errors,
      });
      toast.error("Validation error!", { duration: 2000 });
    }
    setLoading(false);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
        Reset Password
      </h2>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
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
            placeholder="Enter password again"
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
            "Reset Password"
          )}
        </button>
      </form>
    </div>
  );
};

export default ResetPasswordForm;
