
import { useEffect, useState } from "react";
import {
  Code2,
  FolderKanban,
  Bug,
  TrendingUp,
} from "lucide-react";

import api from "../api/axios";

import StatCard from "../components/common/StatCard";
import RecentReviews from "../components/dashboard/RecentReviews";
import RecentProjects from "../components/dashboard/RecentProjects";

function DashboardPage() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/dashboard");

        setDashboard(response.data.dashboard);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Failed to load dashboard data."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-700 border-t-indigo-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center">
        <p className="text-red-400">{error}</p>

        <button
          onClick={() => window.location.reload()}
          className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-500"
        >
          Retry
        </button>
      </div>
    );
  }

  const stats = dashboard.stats;

  return (
    <div className="min-h-screen w-full min-w-0 p-4 sm:p-6 lg:p-8">

      {/* Welcome Section */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-xl font-bold text-white sm:text-2xl">
          Welcome to CodeSense AI 👋
        </h1>

        <p className="mt-2 text-sm text-gray-500 sm:text-base">
          Monitor your code quality and manage your projects.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">

        <StatCard
          title="Total Reviews"
          value={stats.totalReviews}
          icon={Code2}
          color="bg-indigo-600"
          description="All code reviews"
        />

        <StatCard
          title="Total Projects"
          value={stats.totalProjects}
          icon={FolderKanban}
          color="bg-blue-600"
          description="Your active projects"
        />

        <StatCard
          title="Issues Detected"
          value={stats.issuesDetected}
          icon={Bug}
          color="bg-red-600"
          description="Issues identified by AI"
        />

        <StatCard
          title="Average Score"
          value={`${stats.averageScore}%`}
          icon={TrendingUp}
          color="bg-green-600"
          description="Across reviewed code"
        />

      </div>

      {/* Recent Activities */}
      <div className="mt-6 grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-2 sm:mt-8 sm:gap-6">

        <div className="min-w-0">
          <RecentReviews reviews={dashboard.recentReviews} />
        </div>

        <div className="min-w-0">
          <RecentProjects projects={dashboard.recentProjects} />
        </div>

      </div>

    </div>
  );
}

export default DashboardPage;
