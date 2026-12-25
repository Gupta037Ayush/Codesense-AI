
import { CheckCircle2, AlertCircle } from "lucide-react";

function ReviewSummary({ review }) {
  const issueCount = review.issues?.length ?? 0;

  return (
    <div className="min-w-0 rounded-xl border border-gray-800 bg-[#111827] p-4 sm:p-5">

      {/* Header */}
      <div className="flex items-center justify-between gap-3">

        <h3 className="text-base font-semibold text-white sm:text-lg">
          Review Summary
        </h3>

        <CheckCircle2
          size={20}
          className="shrink-0 text-green-400"
        />

      </div>

      {/* Summary Description */}
      <p className="mt-3 break-words text-sm leading-relaxed text-gray-400">
        {review.summary}
      </p>

      {/* Statistics */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">

        {/* Quality Score */}
        <div className="rounded-lg bg-[#1f2937] p-4">

          <p className="text-xs text-gray-400">
            Quality Score
          </p>

          <p className="mt-2 text-2xl font-bold text-green-400">
            {review.score}/100
          </p>

          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-gray-700">
            <div
              className="h-full rounded-full bg-green-500 transition-all duration-500"
              style={{
                width: `${Math.max(0, Math.min(100, Number(review.score) || 0))}%`,
              }}
            />
          </div>

        </div>

        {/* Issues Found */}
        <div className="rounded-lg bg-[#1f2937] p-4">

          <p className="text-xs text-gray-400">
            Issues Found
          </p>

          <div className="mt-2 flex items-center gap-2">

            <AlertCircle
              size={19}
              className="shrink-0 text-orange-400"
            />

            <p className="text-2xl font-bold text-white">
              {issueCount}
            </p>

          </div>

          <p className="mt-2 text-xs text-gray-500">
            Identified in your code
          </p>

        </div>

      </div>

    </div>
  );
}

export default ReviewSummary;
