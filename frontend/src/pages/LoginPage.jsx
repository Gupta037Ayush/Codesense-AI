import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Code2,
  ArrowRight,
  AlertCircle,
} from "lucide-react";

import api from "../api/axios";
import { validateLogin } from "../utils/authValidation";

function LoginPage() {
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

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
  };

  // Handle login form submission
  const handleSubmit = async (event) => {
    event.preventDefault();

    setServerError("");

    const validationErrors = validateLogin(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/auth/login", formData);

      if (response.data.success) {
        await refreshUser();
        navigate("/dashboard", { replace: true });
      } else {
        setServerError(response.data.message || "Unable to log in.");
      }
    } catch (error) {
      setServerError(
        error.response?.data?.message || "Unable to log in. Please try again.",
      );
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

            <span className="text-xl font-bold">CodeSense AI</span>
          </div>

          <div>
            <h1 className="text-4xl font-bold leading-tight">
              Understand your code.
              <span className="block text-indigo-400">
                Improve your development.
              </span>
            </h1>

            <p className="mt-5 max-w-md text-sm leading-7 text-gray-400">
              Your AI-powered coding companion. Review code, discover issues,
              and understand your entire codebase with intelligent AI
              assistance.
            </p>
          </div>

          <p className="text-xs text-gray-500">
            © 2026 CodeSense AI. All rights reserved.
          </p>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12">
          <div className="w-full max-w-md">
            {/* Mobile Logo */}
            <div className="mb-8 flex items-center gap-3 lg:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600">
                <Code2 size={23} />
              </div>

              <span className="text-xl font-bold">CodeSense AI</span>
            </div>

            <div className="mb-8">
              <h2 className="text-3xl font-bold">Welcome back</h2>

              <p className="mt-2 text-sm text-gray-400">
                Sign in to continue to your account.
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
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
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="text-sm font-medium text-gray-300"
                  >
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-xs text-indigo-400 transition hover:text-indigo-300"
                  >
                    Forgot password?
                  </Link>
                </div>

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
                    autoComplete="current-password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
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
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {errors.password && (
                  <p className="mt-2 flex items-center gap-1 text-xs text-red-400">
                    <AlertCircle size={13} />
                    {errors.password}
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

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight size={17} />
                  </>
                )}
              </button>
            </form>

            {/* Signup Link */}
            <p className="mt-8 text-center text-sm text-gray-400">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="font-medium text-indigo-400 transition hover:text-indigo-300"
              >
                Create account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
