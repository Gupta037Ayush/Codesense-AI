
import { Folder, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function RecentProjects({ projects = [] }) {
  const navigate = useNavigate();

  return (
    <div className="min-w-0 rounded-xl border border-gray-800 bg-[#111827] p-4 sm:p-6">

      {/* Header */}
      <div className="mb-5 flex items-center justify-between gap-3 sm:mb-6">
        <h3 className="text-base font-semibold text-white sm:text-lg">
          Recent Projects
        </h3>

        <button
          type="button"
          onClick={() => navigate("/projects")}
          className="shrink-0 text-xs text-indigo-400 transition hover:text-indigo-300 sm:text-sm"
        >
          View All
        </button>
      </div>

      {/* Project List */}
      <div className="space-y-3 sm:space-y-4">

        {projects.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-500">
            No projects created yet.
          </p>
        ) : (
          projects.map((project) => (
            <button
              key={project._id}
              type="button"
              onClick={() => navigate(`/projects/${project._id}`)}
              className="flex w-full min-w-0 items-center justify-between gap-3 rounded-lg bg-[#1f2937] p-3 text-left transition hover:bg-gray-700 sm:p-4"
            >

              <div className="flex min-w-0 items-center gap-3">

                <div className="shrink-0 rounded-lg bg-indigo-500/10 p-2.5 sm:p-3">
                  <Folder size={20} className="text-indigo-400" />
                </div>

                <div className="min-w-0">
                  <h4 className="break-words text-sm font-medium text-white">
                    {project.name}
                  </h4>

                  <p className="mt-1 truncate text-xs text-gray-400">
                    {project.description || "No description"}
                  </p>
                </div>

              </div>

              <ArrowUpRight
                size={18}
                className="shrink-0 text-gray-500"
              />

            </button>
          ))
        )}

      </div>
    </div>
  );
}

export default RecentProjects;
