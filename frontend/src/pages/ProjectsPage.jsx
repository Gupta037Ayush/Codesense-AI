
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FolderPlus,
  Search,
  FolderKanban,
  Code2,
  Files,
} from "lucide-react";

import api from "../api/axios";

import ProjectCard from "../components/projects/ProjectCard";
import CreateProjectModal from "../components/projects/CreateProjectModal";

function ProjectsPage() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [languageFilter, setLanguageFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Normalize backend project data for existing ProjectCard
  const normalizeProject = (project) => ({
    ...project,
    id: project._id,
    filesCount: project.filesCount || 0,
    language: project.language || "Not specified",
    updatedAt: project.updatedAt
      ? new Date(project.updatedAt).toLocaleDateString("en-IN")
      : "Recently",
  });

  // Fetch projects from backend
  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/projects");

      const backendProjects = response.data.projects || [];

      setProjects(backendProjects.map(normalizeProject));
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to fetch projects."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Search and filter projects
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (project.description || "")
          .toLowerCase()
          .includes(searchQuery.toLowerCase());

      const matchesLanguage =
        languageFilter === "All" ||
        project.language === languageFilter;

      return matchesSearch && matchesLanguage;
    });
  }, [projects, searchQuery, languageFilter]);

  // Create or update project
  const handleSaveProject = async (formData) => {
    try {
      setSaving(true);
      setError("");

      // Backend currently accepts name and description
      const payload = {
        name: formData.name,
        description: formData.description,
      };

      if (editingProject) {
        await api.patch(
          `/projects/${editingProject.id}`,
          payload
        );
      } else {
        await api.post("/projects", payload);
      }

      await fetchProjects();

      setShowModal(false);
      setEditingProject(null);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to save project."
      );
    } finally {
      setSaving(false);
    }
  };

  // Open create modal
  const handleCreateProject = () => {
    setEditingProject(null);
    setShowModal(true);
  };

  // Open edit modal
  const handleEditProject = (project) => {
    setEditingProject(project);
    setShowModal(true);
  };

  // Delete project
  const handleDeleteProject = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmed) return;

    try {
      setError("");

      await api.delete(`/projects/${id}`);

      await fetchProjects();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to delete project."
      );
    }
  };

  // Open project details
  const handleOpenProject = (project) => {
    navigate(`/projects/${project.id}`, {
      state: { project },
    });
  };

  return (
    <div className="min-h-screen w-full min-w-0 bg-[#0b1120] p-4 sm:p-6 lg:p-8">

      {/* Page Header */}
      <div className="mb-7 flex flex-col gap-4 sm:mb-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            My Projects
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Manage your codebases and analyze your projects with AI.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCreateProject}
          className="flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-indigo-500 sm:w-fit"
        >
          <FolderPlus size={18} />
          Create Project
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 sm:gap-5 sm:mb-8">

        <div className="rounded-xl border border-gray-800 bg-[#111827] p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-gray-400">Total Projects</p>
            <FolderKanban size={20} className="text-indigo-400" />
          </div>

          <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
            {projects.length}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-800 bg-[#111827] p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-gray-400">Total Files</p>
            <Files size={20} className="text-blue-400" />
          </div>

          <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
            {projects.reduce(
              (total, project) => total + project.filesCount,
              0
            )}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-800 bg-[#111827] p-4 sm:p-5 sm:col-span-2 xl:col-span-1">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-gray-400">Languages Used</p>
            <Code2 size={20} className="text-green-400" />
          </div>

          <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
            {new Set(
              projects
                .map((project) => project.language)
                .filter((language) => language !== "Not specified")
            ).size}
          </h2>
        </div>

      </div>

      {/* Search and Filter */}
      <div className="mb-7 flex min-w-0 flex-col gap-3 sm:flex-row">

        <div className="relative min-w-0 flex-1">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
          />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
            className="w-full rounded-lg border border-gray-800 bg-[#111827] py-3 pl-11 pr-4 text-sm text-white outline-none transition focus:border-indigo-500"
          />
        </div>

        <select
          value={languageFilter}
          onChange={(e) => setLanguageFilter(e.target.value)}
          aria-label="Filter projects by language"
          className="w-full rounded-lg border border-gray-800 bg-[#111827] px-4 py-3 text-sm text-gray-300 outline-none focus:border-indigo-500 sm:w-48"
        >
          <option value="All">All Languages</option>
          <option value="JavaScript">JavaScript</option>
          <option value="React">React</option>
          <option value="TypeScript">TypeScript</option>
          <option value="Python">Python</option>
          <option value="Java">Java</option>
          <option value="C++">C++</option>
          <option value="HTML/CSS">HTML/CSS</option>
          <option value="Other">Other</option>
        </select>

      </div>

      {/* Projects Heading */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-white">
          All Projects
        </h2>

        <p className="text-xs text-gray-500">
          {filteredProjects.length} projects found
        </p>
      </div>

      {/* Projects Grid */}
      {loading ? (
        <div className="py-12 text-center text-sm text-gray-400">
          Loading projects...
        </div>
      ) : filteredProjects.length > 0 ? (
        <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 sm:gap-5">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={handleOpenProject}
              onEdit={handleEditProject}
              onDelete={handleDeleteProject}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-gray-800 bg-[#111827] p-6 text-center sm:p-12">
          <FolderKanban
            size={36}
            className="mx-auto text-gray-600 sm:h-10 sm:w-10"
          />

          <h3 className="mt-4 font-semibold text-white">
            No projects found
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Try changing your search or create a new project.
          </p>

          <button
            type="button"
            onClick={handleCreateProject}
            className="mt-5 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm text-white transition hover:bg-indigo-500"
          >
            Create Project
          </button>
        </div>
      )}

      {/* Create/Edit Modal */}
      {showModal && (
        <CreateProjectModal
          key={editingProject?.id || "new-project"}
          initialProject={editingProject}
          onClose={() => {
            if (!saving) {
              setShowModal(false);
              setEditingProject(null);
            }
          }}
          onSubmit={handleSaveProject}
        />
      )}

    </div>
  );
}

export default ProjectsPage;
