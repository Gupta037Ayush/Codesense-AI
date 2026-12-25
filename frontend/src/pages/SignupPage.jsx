
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Code2,
  ArrowRight,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

import api from "../api/axios";
import { validateSignup } from "../utils/authValidation";

function SignupPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setServerError("");
    setSuccess("");
  };

  // Handle signup form submission
  const handleSubmit = async (event) => {
    event.preventDefault();

    setServerError("");
    setSuccess("");

    const validationErrors = validateSignup(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/auth/signup", {
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
      });

      if (response.data.success) {
        setSuccess("Account created successfully! Redirecting to login...");

        setTimeout(() => {
          navigate("/login", { replace: true });
        }, 1500);
      } else {
        setServerError(
          response.data.message ||
            "Unable to create your account."
        );
      }
    } catch (error) {
      const responseData = error.response?.data;

      if (responseData?.errors?.length) {
        setServerError(
          responseData.errors.map((item) => item.msg).join(", ")
        );
      } else {
        setServerError(
          responseData?.message ||
            "Unable to create your account. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-950 px-4 py-10 text-white">

      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-gray-800 bg-gray-900 shadow-2xl lg:grid-cols-2">

        {/* Left Side - Branding */}
        <div className="hidden flex-col justify-between bg-gradient-to-br from-indigo-950 via-gray-900 to-gray-950 p-12 lg:flex">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600">
              <Code2 size={25} />
            </div>

            <span className="text-xl font-bold">
              CodeSense AI
            </span>
          </div>

          <div>
            <h1 className="text-4xl font-bold leading-tight">
              Build better code.
              <span className="block text-indigo-400">
                Start with CodeSense AI.
              </span>
            </h1>

            <p className="mt-5 max-w-md text-sm leading-7 text-gray-400">
              Create your account and experience AI-powered
              code reviews, intelligent debugging, and
              codebase understanding.
            </p>
          </div>

          <p className="text-xs text-gray-500">
            © 2026 CodeSense AI. All rights reserved.
          </p>
        </div>

        {/* Right Side - Signup Form */}
        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12">

          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <div className="mb-7 flex items-center gap-3 lg:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600">
                <Code2 size={23} />
              </div>

              <span className="text-xl font-bold">
                CodeSense AI
              </span>
            </div>

            {/* Heading */}
            <div className="mb-7">
              <h2 className="text-3xl font-bold">
                Create an account
              </h2>

              <p className="mt-2 text-sm text-gray-400">
                Get started with your CodeSense AI account.
              </p>
            </div>

            {/* Signup Form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-4"
              noValidate
            >

              {/* Full Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Full Name
                </label>

                <div
                  className={`flex items-center gap-3 rounded-lg border bg-gray-950 px-3 transition focus-within:border-indigo-500 ${
                    errors.name ? "border-red-500" : "border-gray-700"
                  }`}
                >
                  <User size={18} className="shrink-0 text-gray-500" />

                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-600"
                  />
                </div>

                {errors.name && (
                  <p className="mt-2 flex items-center gap-1 text-xs text-red-400">
                    <AlertCircle size={13} />
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Email Address
                </label>

                <div
                  className={`flex items-center gap-3 rounded-lg border bg-gray-950 px-3 transition focus-within:border-indigo-500 ${
                    errors.email ? "border-red-500" : "border-gray-700"
                  }`}
                >
                  <Mail size={18} className="shrink-0 text-gray-500" />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-600"
                  />
                </div>

                {errors.email && (
                  <p className="mt-2 flex items-center gap-1 text-xs text-red-400">
                    <AlertCircle size={13} />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Password
                </label>

                <div
                  className={`flex items-center gap-3 rounded-lg border bg-gray-950 px-3 transition focus-within:border-indigo-500 ${
                    errors.password ? "border-red-500" : "border-gray-700"
                  }`}
                >
                  <Lock size={18} className="shrink-0 text-gray-500" />

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-600"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-gray-500 transition hover:text-gray-300"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p className="mt-2 flex items-center gap-1 text-xs text-red-400">
                    <AlertCircle size={13} />
                    {errors.password}
                  </p>
                )}

                <p className="mt-2 text-xs text-gray-500">
                  Minimum 8 characters, including uppercase,
                  lowercase, and a number.
                </p>
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Confirm Password
                </label>

                <div
                  className={`flex items-center gap-3 rounded-lg border bg-gray-950 px-3 transition focus-within:border-indigo-500 ${
                    errors.confirmPassword
                      ? "border-red-500"
                      : "border-gray-700"
                  }`}
                >
                  <Lock size={18} className="shrink-0 text-gray-500" />

                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-600"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword((prev) => !prev)
                    }
                    className="text-gray-500 transition hover:text-gray-300"
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>

                {errors.confirmPassword && (
                  <p className="mt-2 flex items-center gap-1 text-xs text-red-400">
                    <AlertCircle size={13} />
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              {/* Server Error */}
              {serverError && (
                <div className="flex items-start gap-2 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                  <AlertCircle size={17} className="mt-0.5 shrink-0" />
                  <p>{serverError}</p>
                </div>
              )}

              {/* Success Message */}
              {success && (
                <div className="flex items-start gap-2 rounded-lg border border-green-500/20 bg-green-500/10 p-3 text-sm text-green-400">
                  <CheckCircle size={17} className="mt-0.5 shrink-0" />
                  <p>{success}</p>
                </div>
              )}

              {/* Signup Button */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight size={17} />
                  </>
                )}
              </button>

            </form>

            {/* Login Link */}
            <p className="mt-7 text-center text-sm text-gray-400">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-medium text-indigo-400 transition hover:text-indigo-300"
              >
                Sign in
              </Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;
