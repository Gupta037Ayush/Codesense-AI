
import { useState } from "react";
import {
  Folder,
  MoreVertical,
  Pencil,
  Trash2,
  ArrowUpRight,
  FileCode2,
} from "lucide-react";

function ProjectCard({ project, onOpen, onEdit, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const languageColors = {
    JavaScript: "text-yellow-400 bg-yellow-400/10",
    TypeScript: "text-blue-400 bg-blue-400/10",
    Python: "text-green-400 bg-green-400/10",
    Java: "text-orange-400 bg-orange-400/10",
    "C++": "text-purple-400 bg-purple-400/10",
    React: "text-cyan-400 bg-cyan-400/10",
  };

  const handleEdit = () => {
    setMenuOpen(false);
    onEdit(project);
  };

  const handleDelete = () => {
    setMenuOpen(false);
    onDelete(project.id);
  };

  return (
    <div className="group relative flex min-w-0 flex-col rounded-xl border border-gray-800 bg-[#111827] p-4 transition duration-300 hover:border-indigo-500/50 sm:p-5">

      {/* Card Header */}
      <div className="flex items-start justify-between gap-3">

        <div className="shrink-0 rounded-xl bg-indigo-500/10 p-3">
          <Folder size={24} className="text-indigo-400" />
        </div>

        {/* Action Menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label="Project actions"
            aria-expanded={menuOpen}
            aria-haspopup="true"
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-800 hover:text-white"
          >
            <MoreVertical size={19} />
          </button>

          {menuOpen && (
            <>
              <button
                type="button"
                aria-label="Close project actions menu"
                onClick={() => setMenuOpen(false)}
                className="fixed inset-0 z-10 cursor-default"
              />

              <div className="absolute right-0 top-10 z-20 w-36 overflow-hidden rounded-lg border border-gray-700 bg-[#1f2937] py-1 shadow-xl">

                <button
                  type="button"
                  onClick={handleEdit}
                  className="flex w-full items-center gap-2 px-3 py-2.5 text-sm text-gray-300 transition hover:bg-gray-700"
                >
                  <Pencil size={15} />
                  Edit
                </button>

                <button
                  type="button"
                  onClick={handleDelete}
                  className="flex w-full items-center gap-2 px-3 py-2.5 text-sm text-red-400 transition hover:bg-gray-700"
                >
                  <Trash2 size={15} />
                  Delete
                </button>

              </div>
            </>
          )}
        </div>

      </div>

      {/* Project Information */}
      <div className="mt-5 min-w-0">

        <h3 className="break-words text-base font-semibold text-white sm:text-lg">
          {project.name}
        </h3>

        <p className="mt-2 min-h-10 break-words text-sm leading-relaxed text-gray-500 line-clamp-2">
          {project.description || "No description provided."}
        </p>

      </div>

      {/* Language */}
      <div className="mt-5">
        <span
          className={`inline-flex max-w-full break-words rounded-md px-3 py-1 text-xs font-medium ${
            languageColors[project.language] ||
            "bg-gray-700 text-gray-300"
          }`}
        >
          {project.language}
        </span>
      </div>

      {/* Footer */}
      <div className="mt-6 flex items-center justify-between gap-2 border-t border-gray-800 pt-4">

        <div className="flex min-w-0 items-center gap-2 text-xs text-gray-500">
          <FileCode2 size={15} className="shrink-0" />
          <span>{project.filesCount} files</span>
        </div>

        <button
          type="button"
          onClick={() => onOpen(project)}
          className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-indigo-400 transition hover:text-indigo-300"
        >
          Open Project
          <ArrowUpRight size={16} />
        </button>

      </div>

      {/* Updated Date */}
      <p className="mt-3 text-xs text-gray-600">
        Updated {project.updatedAt}
      </p>

    </div>
  );
}

export default ProjectCard;
