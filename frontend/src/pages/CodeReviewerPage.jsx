
import { useState } from "react";
import { Code2, Sparkles } from "lucide-react";

import api from "../api/axios";

import CodeEditor from "../components/editor/CodeEditor";
import ReviewToolbar from "../components/editor/ReviewToolbar";
import ReviewResults from "../components/review/ReviewResults";

const initialCode = `function calculateTotal(price, quantity) {
  let total = price * quantity;

  if (total > 1000) {
    total = total - 100;
  }

  return total;
}

console.log(calculateTotal(500, 3));`;

function CodeReviewerPage() {
  const [code, setCode] = useState(initialCode);
  const [language, setLanguage] = useState("JavaScript");
  const [review, setReview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleReview = async () => {
    if (!code.trim()) return;

    try {
      setIsLoading(true);
      setError("");
      setReview(null);

      const response = await api.post("/reviews", {
        code,
        language,
      });

      setReview(response.data.review);
    } catch (err) {
      console.error("Code review failed:", err);

      setError(
        err.response?.data?.message ||
        "Failed to review code. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setCode("");
    setReview(null);
    setError("");
  };

  const handleCodeChange = (value) => {
    setCode(value);
    setReview(null);
    setError("");
  };

  return (
    <div className="min-h-screen p-5 md:p-8">

      {/* Page Header */}
      <div className="mb-7">

        <div className="flex items-center gap-2 mb-2">
          <Sparkles size={20} className="text-indigo-400" />

          <span className="text-indigo-400 text-sm font-medium">
            AI Powered Analysis
          </span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-white">
          Code Reviewer
        </h1>

        <p className="text-gray-400 text-sm mt-2">
          Analyze your code, identify potential bugs, and
          improve code quality with AI.
        </p>

      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Editor Section */}
        <div className="min-w-0 bg-[#111827] border border-gray-800 rounded-xl overflow-hidden">

          <ReviewToolbar
            language={language}
            setLanguage={setLanguage}
            onReview={handleReview}
            onClear={handleClear}
            isLoading={isLoading}
            hasCode={Boolean(code.trim())}
          />

          <div className="p-3">
            <CodeEditor
              code={code}
              setCode={handleCodeChange}
              language={language}
            />
          </div>

          <div className="px-4 pb-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-gray-500 text-xs">
              <Code2 size={14} />
              {language}
            </div>

            <p className="text-gray-500 text-xs">
              {code.split("\n").length} lines
            </p>
          </div>

        </div>

        {/* Results Section */}
        <div className="min-w-0">

          {error && (
            <div className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
              {error}
            </div>
          )}

          <ReviewResults review={review} />

        </div>

      </div>

    </div>
  );
}

export default CodeReviewerPage;
