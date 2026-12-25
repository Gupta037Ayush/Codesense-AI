
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, LockKeyhole, CheckCircle } from "lucide-react";
import { validateEmail } from "../utils/authValidation";

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationError = validateEmail(email);

    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    setLoading(true);

    try {
      // Temporary frontend simulation.
      // Later replace with POST /api/auth/forgot-password.
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setSubmitted(true);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-950 px-4 py-10 text-white">
      <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-900 p-8 shadow-xl">

        <Link
          to="/login"
          className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to Login
        </Link>

        {!submitted ? (
          <>
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-500/10">
              <LockKeyhole size={27} className="text-indigo-400" />
            </div>

            <h1 className="text-2xl font-semibold">
              Forgot your password?
            </h1>

            <p className="mt-2 text-sm leading-6 text-gray-400">
              Enter the email address associated with your account.
              We'll send you instructions to reset your password.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Email address
                </label>

                <div className="flex items-center gap-3 rounded-lg border border-gray-700 bg-gray-950 px-3 focus-within:border-indigo-500">
                  <Mail size={17} className="text-gray-500" />

                  <input
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setError("");
                    }}
                    placeholder="you@example.com"
                    className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-gray-600"
                  />
                </div>

                {error && (
                  <p className="mt-2 text-xs text-red-400">{error}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 py-3 text-sm font-medium transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending instructions..." : "Send Reset Link"}
              </button>
            </form>
          </>
        ) : (
          <div className="py-8 text-center">
            <CheckCircle
              size={54}
              className="mx-auto mb-5 text-green-400"
            />

            <h1 className="text-2xl font-semibold">
              Check your email
            </h1>

            <p className="mt-3 text-sm leading-6 text-gray-400">
              If an account exists for <span className="text-white">{email}</span>,
              you will receive password reset instructions.
            </p>

            <Link
              to="/login"
              className="mt-8 inline-block rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium transition hover:bg-indigo-500"
            >
              Back to Login
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default ForgotPasswordPage;
