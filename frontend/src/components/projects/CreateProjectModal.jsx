
import { useState } from "react";
import { X, FolderPlus } from "lucide-react";

function CreateProjectModal({
  onClose,
  onSubmit,
  initialProject
}) {
  const [formData, setFormData] = useState({
    name: initialProject?.name || "",
    description: initialProject?.description || "",
    language: initialProject?.language || "JavaScript",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "name") {
      setError("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setError("Project name is required.");
      return;
    }

    onSubmit({
      ...formData,
      name: formData.name.trim(),
      description: formData.description.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 sm:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#111827] border border-gray-800 rounded-xl sm:rounded-2xl shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 p-4 sm:p-6 border-b border-gray-800">
          <div className="flex items-center gap-3 min-w-0">
            <div className="shrink-0 p-2.5 sm:p-3 bg-indigo-500/10 rounded-lg">
              <FolderPlus
                size={22}
                className="text-indigo-400"
              />
            </div>

            <div className="min-w-0">
              <h2
                id="project-modal-title"
                className="text-base sm:text-lg font-semibold text-white"
              >
                {initialProject
                  ? "Edit Project"
                  : "Create New Project"}
              </h2>

              <p className="text-gray-500 text-xs mt-1">
                {initialProject
                  ? "Update your project information."
                  : "Add a new project to your workspace."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project modal"
            className="shrink-0 p-2 rounded-lg text-gray-500 hover:text-white hover:bg-gray-800 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="p-4 sm:p-6 space-y-5"
        >
          {/* Project Name */}
          <div>
            <label
              htmlFor="project-name"
              className="block text-sm text-gray-300 mb-2"
            >
              Project Name *
            </label>

            <input
              id="project-name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Ecommerce Backend"
              required
              maxLength={80}
              aria-invalid={!!error}
              className="w-full min-w-0 bg-[#1f2937] border border-gray-700 rounded-lg px-4 py-3 text-white text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
            />

            {error && (
              <p className="text-red-400 text-xs mt-2">
                {error}
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="project-description"
              className="block text-sm text-gray-300 mb-2"
            >
              Description
            </label>

            <textarea
              id="project-description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe what your project does..."
              rows={4}
              maxLength={500}
              className="w-full min-w-0 bg-[#1f2937] border border-gray-700 rounded-lg px-4 py-3 text-white text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition resize-y"
            />

            <p className="text-right text-xs text-gray-500 mt-1">
              {formData.description.length}/500
            </p>
          </div>

          {/* Programming Language */}
          <div>
            <label
              htmlFor="project-language"
              className="block text-sm text-gray-300 mb-2"
            >
              Primary Programming Language *
            </label>

            <select
              id="project-language"
              name="language"
              value={formData.language}
              onChange={handleChange}
              className="w-full bg-[#1f2937] border border-gray-700 rounded-lg px-4 py-3 text-white text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
            >
              <option value="JavaScript">JavaScript</option>
              <option value="TypeScript">TypeScript</option>
              <option value="React">React</option>
              <option value="Python">Python</option>
              <option value="Java">Java</option>
              <option value="C++">C++</option>
              <option value="HTML/CSS">HTML/CSS</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-3 border-t border-gray-800">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-3 sm:py-2.5 rounded-lg border border-gray-700 text-gray-300 hover:bg-gray-800 text-sm transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="w-full sm:w-auto px-5 py-3 sm:py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition"
            >
              {initialProject
                ? "Save Changes"
                : "Create Project"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateProjectModal;
