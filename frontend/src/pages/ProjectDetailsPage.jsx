
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Folder,
  Code2,
  Files,
  CalendarDays,
  Sparkles,
  Upload,
  MessageSquareText,
  ArrowRight,
} from "lucide-react";

import api from "../api/axios";

function ProjectDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [project, setProject] = useState(location.state?.project || null);
  const [filesCount, setFilesCount] = useState(
    location.state?.project?.filesCount ?? 0
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProjectDetails = async () => {
      try {
        setLoading(true);
        setError("");

        // Fetch the selected project
        const projectResponse = await api.get(`/projects/${id}`);
        const projectData = projectResponse.data.project;

        setProject(projectData);

        // Fetch the selected project's files
        try {
          const filesResponse = await api.get(`/projects/${id}/files`);

          setFilesCount(
            filesResponse.data.count ??
            filesResponse.data.files?.length ??
            0
          );
        } catch (fileError) {
          console.error("Failed to fetch project files:", fileError);
        }
      } catch (err) {
        console.error("Failed to fetch project details:", err);

        setError(
          err.response?.data?.message ||
          "Unable to load project details."
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProjectDetails();
    }
  }, [id]);

  const projectName = project?.name || "Project Details";

  const formattedDate = project?.updatedAt
    ? new Date(project.updatedAt).toLocaleDateString()
    : "Not available";

  const projectStats = [
    {
      label: "Language",
      value: project?.language || "Not available",
      icon: Code2,
      iconColor: "text-indigo-400",
    },
    {
      label: "Total Files",
      value: filesCount,
      icon: Files,
      iconColor: "text-blue-400",
    },
    {
      label: "Last Updated",
      value: formattedDate,
      icon: CalendarDays,
      iconColor: "text-green-400",
    },
  ];

  const handleManageFiles = () => {
    navigate(`/projects/${id}/files`, {
      state: { project },
    });
  };

  const handleAIChat = () => {
    navigate(`/projects/${id}/chat`, {
      state: { project },
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b1120] p-8 text-gray-400">
        Loading project details...
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen bg-[#0b1120] p-8">
        <p className="text-red-400">
          {error || "Project not found."}
        </p>

        <button
          onClick={() => navigate("/projects")}
          className="mt-4 text-indigo-400 hover:text-indigo-300"
        >
          Back to Projects
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full min-w-0 bg-[#0b1120] p-4 sm:p-6 lg:p-8">

      <button
        type="button"
        onClick={() => navigate("/projects")}
        className="mb-5 sm:mb-7 flex items-center gap-2 text-sm text-gray-400 hover:text-white transition"
      >
        <ArrowLeft size={17} />
        Back to Projects
      </button>

      <div className="rounded-xl border border-gray-800 bg-[#111827] p-4 sm:p-6 lg:p-7">

        <div className="flex flex-col gap-5">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <div className="shrink-0 rounded-xl bg-indigo-500/10 p-3 sm:p-4">
                <Folder size={28} className="text-indigo-400" />
              </div>

              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl font-bold text-white break-words">
                  {projectName}
                </h1>

                <p className="mt-1 text-xs sm:text-sm text-gray-500 break-all">
                  Project ID: {id}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 w-full sm:w-auto">

              <button
                type="button"
                onClick={handleManageFiles}
                className="flex items-center justify-center gap-2 rounded-lg bg-gray-800 px-4 py-3 text-sm text-white hover:bg-gray-700 transition"
              >
                <Upload size={17} />
                Manage Files
              </button>

              <button
                type="button"
                onClick={() => navigate("/code-reviewer")}
                className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm text-white hover:bg-indigo-500 transition"
              >
                <Sparkles size={17} />
                Review Code
              </button>

              <button
                type="button"
                onClick={handleAIChat}
                className="flex items-center justify-center gap-2 rounded-lg bg-purple-600 px-4 py-3 text-sm font-medium text-white hover:bg-purple-500 transition"
              >
                <MessageSquareText size={17} />
                AI Chat
              </button>

            </div>
          </div>

          <div className="border-t border-gray-800 pt-5">
            <p className="text-sm leading-6 text-gray-400 break-words">
              {project.description ||
                "No project description has been added yet."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">

            {projectStats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="min-w-0 rounded-lg bg-[#1f2937] p-4 sm:p-5"
                >
                  <Icon size={20} className={stat.iconColor} />

                  <p className="mt-3 text-xs text-gray-500">
                    {stat.label}
                  </p>

                  <p className="mt-1 text-sm sm:text-base font-medium text-white break-words">
                    {stat.value}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </div>

      <div className="mt-7 sm:mt-8">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Project Files
            </h2>

            <p className="mt-1 text-xs sm:text-sm text-gray-500">
              Manage and explore your project source code.
            </p>
          </div>

          <button
            type="button"
            onClick={handleManageFiles}
            className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 transition"
          >
            <Files size={16} />
            Open File Manager
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="rounded-xl border border-gray-800 bg-[#111827] p-6 sm:p-10 text-center">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-500/10">
            <Files size={30} className="text-indigo-400" />
          </div>

          <h3 className="mt-4 text-base font-semibold text-white">
            Manage Your Project Files
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
            Upload source code, browse project files, preview code,
            and manage your codebase from the file manager.
          </p>

          <button
            type="button"
            onClick={handleManageFiles}
            className="mt-5 inline-flex items-center gap-2 rounded-lg border border-gray-700 px-4 py-2.5 text-sm text-gray-300 hover:bg-gray-800 hover:text-white transition"
          >
            Go to File Manager
            <ArrowRight size={16} />
          </button>

        </div>
      </div>

    </div>
  );
}

export default ProjectDetailsPage;
