
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Code2,
  FolderKanban,
  History,
  Settings,
  LogOut,
  Bot,
  X,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Code Reviewer",
    path: "/code-reviewer",
    icon: Code2,
  },
  {
    name: "My Projects",
    path: "/projects",
    icon: FolderKanban,
  },
  {
    name: "Review History",
    path: "/history",
    icon: History,
  },
];

function Sidebar({ isOpen = false, onClose = () => {} }) {
  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
      isActive
        ? "bg-indigo-600/15 text-indigo-400"
        : "text-gray-400 hover:bg-gray-800 hover:text-white"
    }`;

  return (
    <>
      {/* Mobile Background Overlay */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          flex h-screen w-64 shrink-0 flex-col
          border-r border-gray-800 bg-gray-950 text-white
          transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* Logo */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-gray-800 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600">
              <Bot size={21} />
            </div>

            <span className="text-lg font-bold">
              CodeSense AI
            </span>
          </div>

          {/* Close Button - Mobile Only */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-800 hover:text-white lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 overflow-y-auto p-4">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
            Workspace
          </p>

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/projects"}
                onClick={onClose}
                className={navLinkClass}
              >
                <Icon size={19} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Navigation */}
        <div className="shrink-0 space-y-2 border-t border-gray-800 p-4">
          <NavLink
            to="/settings"
            onClick={onClose}
            className={navLinkClass}
          >
            <Settings size={19} />
            Settings
          </NavLink>

          <NavLink
            to="/login"
            onClick={onClose}
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
          >
            <LogOut size={19} />
            Logout
          </NavLink>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
