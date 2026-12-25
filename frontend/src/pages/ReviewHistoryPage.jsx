
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  History,
  FileCode2,
  CalendarDays,
  ChevronDown,
  Eye,
  Trash2,
  X,
  AlertCircle,
  Clock,
  ArrowUpDown,
  Code2,
  Bug,
  ShieldAlert,
  Gauge,
  Copy,
  Check,
  RotateCcw,
} from "lucide-react";

import api from "../api/axios";

// Normalize backend review data for the existing UI
const normalizeReview = (item, fallbackProject = null) => {
  const issues = item.issues || [];

  return {
    id: item._id || item.id,
    title: `Code Review - ${item.language}`,
    language: item.language,
    project:
      item.project?.name ||
      fallbackProject ||
      "Standalone Review",
    date: item.createdAt,
    score: item.score,
    status: "Completed",
    issueCount: issues.length,

    critical: issues.filter(
      (issue) => issue.severity?.toLowerCase() === "critical"
    ).length,

    high: issues.filter(
      (issue) => issue.severity?.toLowerCase() === "high"
    ).length,

    medium: issues.filter(
      (issue) => issue.severity?.toLowerCase() === "medium"
    ).length,

    low: issues.filter(
      (issue) => issue.severity?.toLowerCase() === "low"
    ).length,

    summary: item.summary || "",
    issues: issues.map((issue) => ({
      ...issue,
      severity:
        issue.severity?.charAt(0).toUpperCase() +
        issue.severity?.slice(1).toLowerCase(),
    })),

    improvedCode: item.improvedCode || "",
  };
};

const severityStyles = {
  Critical: "bg-red-500/10 text-red-400 border-red-500/20",
  High: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  Medium: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  Low: "bg-blue-500/10 text-blue-400 border-blue-500/20",
};

function getScoreColor(score) {
  if (score >= 85) return "text-green-400";
  if (score >= 65) return "text-yellow-400";
  return "text-red-400";
}

function formatDate(date) {
  if (!date) return "Not available";

  return new Date(date).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function StatCard({ title, value, description, icon: Icon }) {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900 p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-400">{title}</p>
        <Icon size={19} className="text-indigo-400" />
      </div>

      <p className="mt-3 text-2xl font-bold text-white">{value}</p>

      <p className="mt-1 text-xs text-gray-500">{description}</p>
    </div>
  );
}

// Review details modal
function ReviewDetailsModal({ review, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!review) return null;

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(review.improvedCode || "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      console.error("Unable to copy code:", error);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-gray-800 bg-gray-950 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-gray-800 p-5">
          <div className="min-w-0">
            <p className="text-xs font-medium text-indigo-400">
              REVIEW DETAILS · {review.id}
            </p>

            <h2 className="mt-2 text-lg font-semibold text-white">
              {review.title}
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              {review.project} · {review.language} · {formatDate(review.date)}
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-800 hover:text-white"
            aria-label="Close review details"
          >
            <X size={19} />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-5">
          {/* Score and Summary */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[120px_1fr]">
            <div className="flex flex-col items-center justify-center rounded-xl border border-gray-800 bg-gray-900 p-4">
              <span className={`text-3xl font-bold ${getScoreColor(review.score)}`}>
                {review.score}
              </span>

              <span className="mt-1 text-xs text-gray-500">
                Review score / 100
              </span>
            </div>

            <div className="rounded-xl border border-gray-800 bg-gray-900 p-4">
              <h3 className="mb-2 text-sm font-semibold text-white">
                Review Summary
              </h3>

              <p className="text-sm leading-6 text-gray-400">
                {review.summary}
              </p>
            </div>
          </div>

          {/* Issue Summary */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">
              Issues identified ({review.issueCount})
            </h3>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {["Critical", "High", "Medium", "Low"].map((severity) => (
                <div
                  key={severity}
                  className="rounded-lg border border-gray-800 bg-gray-900 p-3"
                >
                  <p className="text-xs text-gray-500">{severity}</p>

                  <p className="mt-1 text-xl font-semibold text-white">
                    {review[severity.toLowerCase()]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Detailed Issues */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">
              Detailed findings
            </h3>

            {review.issues.length === 0 ? (
              <p className="rounded-lg border border-gray-800 bg-gray-900 p-4 text-sm text-gray-400">
                No issues were identified in this review.
              </p>
            ) : (
              <div className="space-y-3">
                {review.issues.map((issue, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-gray-800 bg-gray-900 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-medium text-gray-200">
                        {issue.title}
                      </h4>

                      <span
                        className={`rounded-full border px-2 py-1 text-xs ${
                          severityStyles[issue.severity] || ""
                        }`}
                      >
                        {issue.severity}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-gray-500">
                      {issue.category} · Line {issue.lineNumber ?? "N/A"}
                    </p>

                    <p className="mt-3 text-sm leading-6 text-gray-400">
                      {issue.description}
                    </p>

                    <div className="mt-3 rounded-lg border border-indigo-500/20 bg-indigo-500/5 p-3">
                      <p className="mb-1 text-xs font-medium text-indigo-400">
                        Suggested improvement
                      </p>

                      <p className="text-sm leading-6 text-gray-300">
                        {issue.suggestion}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Improved Code */}
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-white">
                Suggested improved code
              </h3>

              <button
                onClick={copyCode}
                disabled={!review.improvedCode}
                className="flex items-center gap-1.5 rounded-lg border border-gray-700 px-3 py-2 text-xs text-gray-300 hover:bg-gray-800 disabled:opacity-50"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "Copied" : "Copy code"}
              </button>
            </div>

            <pre className="overflow-x-auto rounded-xl border border-gray-800 bg-gray-900 p-4 font-mono text-xs leading-6 text-gray-300">
              <code>
                {review.improvedCode || "No improved code was provided."}
              </code>
            </pre>
          </div>
        </div>

        <div className="flex justify-end border-t border-gray-800 p-4">
          <button
            onClick={onClose}
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-500"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function ReviewHistoryPage() {
  const [reviews, setReviews] = useState([]);

  const [search, setSearch] = useState("");
  const [languageFilter, setLanguageFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");

  const [selectedReview, setSelectedReview] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Fetch actual review history from backend
  const fetchReviews = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/reviews", {
        params: {
          page: 1,
          limit: 100,
          sort: "newest",
        },
      });

      setReviews(
        (response.data.reviews || []).map((item) =>
          normalizeReview(item)
        )
      );
    } catch (err) {
      console.error("Failed to fetch review history:", err);

      setError(
        err.response?.data?.message ||
        "Failed to load review history."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // Calculate statistics
  const totalReviews = reviews.length;

  const averageScore = totalReviews
    ? Math.round(
        reviews.reduce((sum, review) => sum + review.score, 0) /
          totalReviews
      )
    : 0;

  const totalIssues = reviews.reduce(
    (sum, review) => sum + review.issueCount,
    0
  );

  const highPriorityIssues = reviews.reduce(
    (sum, review) => sum + review.critical + review.high,
    0
  );

  // Search, filter and sort reviews
  const filteredReviews = useMemo(() => {
    let result = [...reviews];

    if (search.trim()) {
      const term = search.toLowerCase();

      result = result.filter(
        (review) =>
          review.title.toLowerCase().includes(term) ||
          review.project.toLowerCase().includes(term) ||
          review.language.toLowerCase().includes(term) ||
          review.id.toLowerCase().includes(term)
      );
    }

    if (languageFilter !== "All") {
      result = result.filter(
        (review) => review.language === languageFilter
      );
    }

    if (dateFilter !== "All") {
      const now = new Date();

      result = result.filter((review) => {
        const reviewDate = new Date(review.date);
        const difference = now - reviewDate;
        const days = difference / (1000 * 60 * 60 * 24);

        if (dateFilter === "7days") return days >= 0 && days <= 7;
        if (dateFilter === "30days") return days >= 0 && days <= 30;
        if (dateFilter === "90days") return days >= 0 && days <= 90;

        return true;
      });
    }

    result.sort((a, b) =>
      sortOrder === "newest"
        ? new Date(b.date) - new Date(a.date)
        : new Date(a.date) - new Date(b.date)
    );

    return result;
  }, [reviews, search, languageFilter, dateFilter, sortOrder]);

  // Fetch complete review when View Details is clicked
  const handleViewReview = async (review) => {
    try {
      setDetailsLoading(true);
      setActionError("");

      const response = await api.get(`/reviews/${review.id}`);

      const fullReview = normalizeReview(
        response.data.review,
        review.project
      );

      setSelectedReview(fullReview);
    } catch (err) {
      console.error("Failed to fetch review details:", err);

      setActionError(
        err.response?.data?.message ||
        "Unable to load review details."
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  // Delete review from backend
  const handleDeleteReview = async () => {
    if (!deleteTarget) return;

    try {
      setDeleteLoading(true);
      setActionError("");

      await api.delete(`/reviews/${deleteTarget.id}`);

      setReviews((previous) =>
        previous.filter(
          (review) => review.id !== deleteTarget.id
        )
      );

      if (selectedReview?.id === deleteTarget.id) {
        setSelectedReview(null);
      }

      setDeleteTarget(null);
    } catch (err) {
      console.error("Failed to delete review:", err);

      setActionError(
        err.response?.data?.message ||
        "Failed to delete review."
      );
    } finally {
      setDeleteLoading(false);
    }
  };

  const clearFilters = () => {
    setSearch("");
    setLanguageFilter("All");
    setDateFilter("All");
    setSortOrder("newest");
  };

  const hasActiveFilters =
    search !== "" ||
    languageFilter !== "All" ||
    dateFilter !== "All";

  return (
    <div className="min-h-full bg-gray-950 p-4 text-white sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-indigo-400">
              <History size={20} />
              <span className="text-xs font-semibold uppercase tracking-wider">
                CodeSense AI
              </span>
            </div>

            <h1 className="text-2xl font-bold sm:text-3xl">
              Review History
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              View, search, and manage your previous code reviews.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-gray-800 bg-gray-900 px-3 py-2 text-xs text-gray-400">
            <Clock size={15} />
            Live review history
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Reviews"
            value={totalReviews}
            description="All saved code reviews"
            icon={History}
          />

          <StatCard
            title="Average Score"
            value={`${averageScore}/100`}
            description="Average review score"
            icon={Gauge}
          />

          <StatCard
            title="Issues Identified"
            value={totalIssues}
            description="Across all reviews"
            icon={Bug}
          />

          <StatCard
            title="High Priority Issues"
            value={highPriorityIssues}
            description="Critical and high severity"
            icon={ShieldAlert}
          />
        </div>

        {/* Search and Filters */}
        <div className="rounded-xl border border-gray-800 bg-gray-900 p-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center">

            {/* Search */}
            <div className="relative min-w-0 flex-1">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by review, project, language or ID..."
                className="w-full rounded-lg border border-gray-700 bg-gray-950 py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-gray-500 focus:border-indigo-500"
              />
            </div>

            {/* Language Filter */}
            <div className="relative">
              <Code2
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <select
                value={languageFilter}
                onChange={(event) => setLanguageFilter(event.target.value)}
                className="w-full appearance-none rounded-lg border border-gray-700 bg-gray-950 py-3 pl-9 pr-9 text-sm text-gray-300 outline-none focus:border-indigo-500 sm:w-44"
              >
                <option value="All">All Languages</option>
                <option value="JavaScript">JavaScript</option>
                <option value="Python">Python</option>
                <option value="Java">Java</option>
                <option value="C++">C++</option>
                <option value="TypeScript">TypeScript</option>
                <option value="HTML">HTML</option>
                <option value="CSS">CSS</option>
                <option value="JSON">JSON</option>
              </select>

              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
            </div>

            {/* Date Filter */}
            <div className="relative">
              <CalendarDays
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <select
                value={dateFilter}
                onChange={(event) => setDateFilter(event.target.value)}
                className="w-full appearance-none rounded-lg border border-gray-700 bg-gray-950 py-3 pl-9 pr-9 text-sm text-gray-300 outline-none focus:border-indigo-500 sm:w-40"
              >
                <option value="All">All Time</option>
                <option value="7days">Last 7 Days</option>
                <option value="30days">Last 30 Days</option>
                <option value="90days">Last 90 Days</option>
              </select>

              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
            </div>

            {/* Sort */}
            <button
              onClick={() =>
                setSortOrder((previous) =>
                  previous === "newest" ? "oldest" : "newest"
                )
              }
              className="flex items-center justify-center gap-2 rounded-lg border border-gray-700 bg-gray-950 px-4 py-3 text-sm text-gray-300 transition hover:bg-gray-800"
            >
              <ArrowUpDown size={15} />
              {sortOrder === "newest" ? "Newest" : "Oldest"}
            </button>
          </div>

          {hasActiveFilters && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-gray-800 pt-3">
              <p className="text-xs text-gray-500">
                Showing {filteredReviews.length} of {reviews.length} reviews
              </p>

              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300"
              >
                <RotateCcw size={13} />
                Clear filters
              </button>
            </div>
          )}
        </div>

        {/* Action Errors */}
        {actionError && (
          <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
            {actionError}
            <button
              onClick={() => setActionError("")}
              className="ml-3 underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Review Records */}
        <div className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900">
          <div className="flex flex-col justify-between gap-2 border-b border-gray-800 p-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-semibold text-white">
                Previous Reviews
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                {filteredReviews.length} review records found
              </p>
            </div>

            <span className="text-xs text-gray-500">
              Sorted by {sortOrder === "newest" ? "newest first" : "oldest first"}
            </span>
          </div>

          {loading ? (
            <div className="flex items-center justify-center px-5 py-16 text-sm text-gray-400">
              Loading review history...
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
              <AlertCircle size={28} className="text-red-400" />

              <p className="mt-3 text-sm text-red-400">{error}</p>

              <button
                onClick={fetchReviews}
                className="mt-4 rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-300 hover:bg-gray-800"
              >
                Retry
              </button>
            </div>
          ) : filteredReviews.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gray-800">
                <Search size={25} className="text-gray-500" />
              </div>

              <h3 className="text-base font-semibold text-white">
                No reviews found
              </h3>

              <p className="mt-2 max-w-sm text-sm text-gray-500">
                No reviews match your current search or filters.
                Try changing your search criteria.
              </p>

              <button
                onClick={clearFilters}
                className="mt-5 rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-300 hover:bg-gray-800"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-left">
                  <thead className="border-b border-gray-800 bg-gray-950/50">
                    <tr className="text-xs uppercase tracking-wider text-gray-500">
                      <th className="px-5 py-4 font-medium">Review</th>
                      <th className="px-5 py-4 font-medium">Language</th>
                      <th className="px-5 py-4 font-medium">Date</th>
                      <th className="px-5 py-4 font-medium">Score</th>
                      <th className="px-5 py-4 font-medium">Issues</th>
                      <th className="px-5 py-4 font-medium">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-800">
                    {filteredReviews.map((review) => (
                      <tr
                        key={review.id}
                        className="transition hover:bg-gray-800/40"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10">
                              <FileCode2
                                size={19}
                                className="text-indigo-400"
                              />
                            </div>

                            <div className="min-w-0">
                              <p className="max-w-[230px] truncate text-sm font-medium text-gray-200">
                                {review.title}
                              </p>

                              <p className="mt-1 text-xs text-gray-500">
                                {review.project} · {review.id}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <span className="rounded-md border border-gray-700 bg-gray-950 px-2 py-1 text-xs text-gray-300">
                            {review.language}
                          </span>
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-xs text-gray-400">
                          {formatDate(review.date)}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`text-sm font-semibold ${getScoreColor(review.score)}`}
                          >
                            {review.score}/100
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex flex-col gap-1">
                            <span className="text-sm text-gray-300">
                              {review.issueCount} issues
                            </span>

                            <span className="text-xs text-gray-500">
                              {review.critical + review.high} high priority
                            </span>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleViewReview(review)}
                              disabled={detailsLoading}
                              className="rounded-lg border border-gray-700 p-2 text-gray-400 transition hover:border-indigo-500 hover:text-indigo-400 disabled:opacity-50"
                              title="View review"
                            >
                              <Eye size={16} />
                            </button>

                            <button
                              onClick={() => setDeleteTarget(review)}
                              className="rounded-lg border border-gray-700 p-2 text-gray-400 transition hover:border-red-500 hover:text-red-400"
                              title="Delete review"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="space-y-3 p-3 md:hidden">
                {filteredReviews.map((review) => (
                  <div
                    key={review.id}
                    className="rounded-xl border border-gray-800 bg-gray-950 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10">
                          <FileCode2 size={19} className="text-indigo-400" />
                        </div>

                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-medium text-gray-200">
                            {review.title}
                          </h3>

                          <p className="mt-1 text-xs text-gray-500">
                            {review.project}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 text-sm font-semibold ${getScoreColor(review.score)}`}
                      >
                        {review.score}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-gray-500">
                      <span className="rounded-md border border-gray-700 px-2 py-1">
                        {review.language}
                      </span>
                      <span>{review.issueCount} issues</span>
                      <span>{formatDate(review.date)}</span>
                    </div>

                    <div className="mt-4 flex gap-2 border-t border-gray-800 pt-3">
                      <button
                        onClick={() => handleViewReview(review)}
                        disabled={detailsLoading}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-700 py-2 text-xs text-gray-300 hover:bg-gray-800 disabled:opacity-50"
                      >
                        <Eye size={14} />
                        View Details
                      </button>

                      <button
                        onClick={() => setDeleteTarget(review)}
                        className="rounded-lg border border-gray-700 px-3 py-2 text-gray-400 hover:border-red-500 hover:text-red-400"
                        title="Delete review"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-600">
          CodeSense AI · Review History
        </p>
      </div>

      {/* Review Details Modal */}
      {selectedReview && (
        <ReviewDetailsModal
          review={selectedReview}
          onClose={() => setSelectedReview(null)}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4"
          onClick={() => !deleteLoading && setDeleteTarget(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-950 p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10">
              <AlertCircle size={24} className="text-red-400" />
            </div>

            <h2 className="text-lg font-semibold text-white">
              Delete this review?
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-400">
              Are you sure you want to delete{" "}
              <span className="font-medium text-gray-200">
                {deleteTarget.title}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                disabled={deleteLoading}
                className="rounded-lg border border-gray-700 px-4 py-2.5 text-sm text-gray-300 hover:bg-gray-800 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteReview}
                disabled={deleteLoading}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-500 disabled:opacity-50"
              >
                {deleteLoading ? "Deleting..." : "Delete Review"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ReviewHistoryPage;
