
import { useState } from "react";
import {
  Bell,
  Search,
  Menu,
  User,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Navbar({ onMenuClick }) {
  const location = useLocation();
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const [profileOpen, setProfileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const getPageDetails = () => {
    const path = location.pathname;

    if (path === "/dashboard") {
      return {
        title: "Dashboard",
        description: "Welcome back! Here's your coding overview.",
      };
    }

    if (path === "/code-reviewer") {
      return {
        title: "Code Reviewer",
        description: "Analyze, review, and improve your code with AI.",
      };
    }

    if (path === "/projects") {
      return {
        title: "My Projects",
        description: "Manage and organize your coding projects.",
      };
    }

    if (path.includes("/files")) {
      return {
        title: "Project Files",
        description: "Explore and manage your project files.",
      };
    }

    if (path.includes("/chat")) {
      return {
        title: "AI Assistant",
        description: "Ask questions about your project codebase.",
      };
    }

    if (path === "/history") {
      return {
        title: "Review History",
        description: "View and manage your previous code reviews.",
      };
    }

    if (path === "/settings") {
      return {
        title: "Settings",
        description: "Manage your account and preferences.",
      };
    }

    if (path.startsWith("/projects/")) {
      return {
        title: "Project Details",
        description: "View your project information and activity.",
      };
    }

    return {
      title: "CodeSense AI",
      description: "Your AI-powered coding workspace.",
    };
  };

  const handleLogout = async () => {
    setLoggingOut(true);

    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoggingOut(false);
      setProfileOpen(false);
    }
  };

  const page = getPageDetails();

  const initials = user?.name
    ? user.name.charAt(0).toUpperCase()
    : "U";

  return (
    <header className="sticky top-0 z-30 flex min-h-20 items-center justify-between gap-3 border-b border-gray-800 bg-[#111827] px-4 py-3 sm:px-6 lg:px-8">

      {/* Left Section */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="shrink-0 rounded-lg p-2 text-gray-400 transition hover:bg-gray-800 hover:text-white lg:hidden"
        >
          <Menu size={23} />
        </button>

        <div className="min-w-0">
          <h2 className="truncate text-lg font-semibold text-white sm:text-xl">
            {page.title}
          </h2>

          <p className="hidden text-sm text-gray-500 sm:block">
            {page.description}
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex shrink-0 items-center gap-3 sm:gap-5">

        {/* Search */}
        <div className="hidden items-center rounded-lg bg-[#1f2937] px-4 py-2 md:flex">
          <Search size={18} className="text-gray-500" />

          <input
            type="text"
            placeholder="Search..."
            className="ml-2 w-32 bg-transparent text-sm text-white outline-none lg:w-40"
          />
        </div>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-800 hover:text-white"
        >
          <Bell size={20} />
        </button>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 rounded-lg p-1.5 transition hover:bg-gray-800"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-600 font-medium text-white">
              {initials}
            </div>

            <ChevronDown
              size={16}
              className="hidden text-gray-400 sm:block"
            />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-12 z-50 w-64 overflow-hidden rounded-xl border border-gray-700 bg-[#1f2937] shadow-xl">

              <div className="border-b border-gray-700 px-4 py-3">
                <p className="truncate text-sm font-semibold text-white">
                  {user?.name || "User"}
                </p>

                <p className="truncate text-xs text-gray-400">
                  {user?.email || ""}
                </p>
              </div>

              <div className="p-2">
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate("/settings");
                  }}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-300 transition hover:bg-gray-700 hover:text-white"
                >
                  <User size={17} />
                  Account Settings
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
                >
                  <LogOut size={17} />
                  {loggingOut ? "Logging out..." : "Logout"}
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}

export default Navbar;
