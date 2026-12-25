import { Bot, Code2, ShieldCheck, Zap } from "lucide-react";
import { Link } from "react-router-dom";

function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen bg-[#0b1120] flex">

      {/* Left section */}
      <div className="hidden lg:flex w-1/2 flex-col justify-between p-12 bg-[#111827] border-r border-gray-800">

        <Link to="/" className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-xl">
            <Bot size={28} className="text-white" />
          </div>

          <h1 className="text-2xl font-bold text-white">
            CodeSense <span className="text-indigo-400">AI</span>
          </h1>
        </Link>

        <div className="max-w-lg">

          <h2 className="text-4xl font-bold text-white leading-tight">
            Write better code.
            <span className="text-indigo-400"> Build smarter.</span>
          </h2>

          <p className="text-gray-400 mt-5 leading-relaxed">
            Analyze your code, identify potential bugs, and
            improve your coding practices with AI-powered
            code reviews.
          </p>

          <div className="mt-10 space-y-5">

            <div className="flex gap-4 items-center">
              <Code2 className="text-indigo-400" size={22} />
              <span className="text-gray-300">
                Intelligent code analysis
              </span>
            </div>

            <div className="flex gap-4 items-center">
              <ShieldCheck className="text-indigo-400" size={22} />
              <span className="text-gray-300">
                Identify potential security issues
              </span>
            </div>

            <div className="flex gap-4 items-center">
              <Zap className="text-indigo-400" size={22} />
              <span className="text-gray-300">
                AI-powered suggestions
              </span>
            </div>

          </div>
        </div>

        <p className="text-gray-600 text-sm">
          © 2026 CodeSense AI. All rights reserved.
        </p>

      </div>

      {/* Right section */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">

        <div className="w-full max-w-md">

          <div className="lg:hidden flex justify-center mb-10">
            <Link to="/" className="flex items-center gap-2">
              <Bot className="text-indigo-400" size={30} />
              <span className="text-xl font-bold text-white">
                CodeSense AI
              </span>
            </Link>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white">
              {title}
            </h2>

            <p className="text-gray-400 mt-2">
              {subtitle}
            </p>
          </div>

          {children}

        </div>

      </div>

    </div>
  );
}

export default AuthLayout;