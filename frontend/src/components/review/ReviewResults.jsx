
import { ClipboardCheck } from "lucide-react";
import ReviewSummary from "./ReviewSummary";
import IssueCard from "./IssueCard";

function ReviewResults({ review }) {
  // Empty State
  if (!review) {
    return (
      <div className="flex min-h-[320px] flex-col items-center justify-center rounded-xl border border-gray-800 bg-[#111827] p-5 text-center sm:min-h-[400px] sm:p-6">

        <div className="rounded-full bg-indigo-500/10 p-4 sm:p-5">
          <ClipboardCheck
            size={32}
            className="text-indigo-400 sm:h-9 sm:w-9"
          />
        </div>

        <h3 className="mt-5 text-base font-semibold text-white sm:text-lg">
          Ready to review your code?
        </h3>

        <p className="mt-2 max-w-xs text-sm leading-relaxed text-gray-500">
          Submit your code to receive AI-powered feedback,
          bug detection, and improvement suggestions.
        </p>

      </div>
    );
  }

  return (
    <div className="min-w-0 space-y-5 sm:space-y-6">

      {/* Review Summary */}
      <div className="min-w-0">
        <ReviewSummary review={review} />
      </div>

      {/* Detected Issues */}
      <div className="min-w-0">

        <h3 className="mb-3 text-base font-semibold text-white sm:mb-4 sm:text-lg">
          Detected Issues
        </h3>

        <div className="space-y-3 sm:space-y-4">
          {review.issues?.map((issue, index) => (
            <IssueCard
              key={issue.id || `${issue.title}-${index}`}
              issue={issue}
            />
          ))}
        </div>

      </div>

    </div>
  );
}

export default ReviewResults;
