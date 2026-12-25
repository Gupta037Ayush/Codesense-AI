
import { Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";

function RecentReviews({ reviews = [] }) {
  const navigate = useNavigate();

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    });
  };

  return (
    <div className="min-w-0 rounded-xl border border-gray-800 bg-[#111827] p-4 sm:p-6">

      {/* Header */}
      <div className="mb-5 flex items-center justify-between gap-3 sm:mb-6">
        <h3 className="text-base font-semibold text-white sm:text-lg">
          Recent Code Reviews
        </h3>

        <button
          type="button"
          onClick={() => navigate("/history")}
          className="shrink-0 text-xs text-indigo-400 transition hover:text-indigo-300 sm:text-sm"
        >
          View All
        </button>
      </div>

      {/* Review List */}
      <div className="space-y-4">

        {reviews.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-500">
            No code reviews available yet.
          </p>
        ) : (
          reviews.map((review) => (
            <div
              key={review._id}
              className="flex min-w-0 items-center justify-between gap-3 border-b border-gray-800 pb-4 last:border-0 last:pb-0"
            >

              {/* Review Information */}
              <div className="min-w-0 flex-1">
                <h4 className="break-words text-sm font-medium text-white">
                  {review.summary}
                </h4>

                <p className="mt-1 text-xs text-gray-500">
                  {review.language} · {formatDate(review.createdAt)}
                </p>

                <p className="mt-2 text-xs text-gray-400 sm:hidden">
                  {review.issues?.length || 0} Issues detected
                </p>
              </div>

              {/* Issues */}
              <div className="hidden shrink-0 text-center sm:block">
                <p className="text-sm text-white">
                  {review.issues?.length || 0}
                </p>

                <p className="text-xs text-gray-500">
                  Issues
                </p>
              </div>

              {/* Score */}
              <div className="shrink-0 text-center">
                <p className="text-sm font-semibold text-green-400 sm:text-base">
                  {review.score}/100
                </p>

                <p className="text-xs text-gray-500">
                  Score
                </p>
              </div>

              {/* View History */}
              <button
                type="button"
                aria-label="View review history"
                onClick={() => navigate("/history")}
                className="shrink-0 rounded-lg p-2 text-gray-500 transition hover:bg-gray-800 hover:text-indigo-400"
              >
                <Eye size={18} />
              </button>

            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default RecentReviews;
