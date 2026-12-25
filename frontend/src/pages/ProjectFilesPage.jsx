
import { useEffect, useState, useCallback } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Files,
  CheckCircle2,
  Clock3,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import api from "../api/axios";

import FileUpload from "../components/files/FileUpload";
import FileExplorer from "../components/files/FileExplorer";
import FilePreview from "../components/files/FilePreview";

const getFileSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
};

const getLanguage = (extension) => {
  const languages = {
    js: "javascript",
    jsx: "javascript",
    ts: "typescript",
    tsx: "typescript",
    py: "python",
    java: "java",
    cpp: "cpp",
    h: "cpp",
    html: "html",
    css: "css",
    json: "json",
    md: "markdown",
    txt: "plaintext",
  };

  return languages[extension] || "plaintext";
};

function ProjectFilesPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const project = location.state?.project;

  const [files, setFiles] = useState([]);
  const [selectedFileId, setSelectedFileId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [pageError, setPageError] = useState("");

  // Normalize backend file metadata
  const normalizeFile = (file) => {
    const extension = file.extension || file.name.split(".").pop().toLowerCase();

    return {
      ...file,
      id: file._id,
      extension,
      language: file.language || getLanguage(extension),
      size: getFileSize(file.size),
      content: file.content || "",
    };
  };

  // Fetch saved files from MongoDB
  const fetchFiles = useCallback(async () => {
    try {
      setPageError("");

      const response = await api.get(`/projects/${id}/files`);

      const savedFiles = response.data.files || [];

      setFiles(savedFiles.map(normalizeFile));

      setSelectedFileId((currentId) => {
        const stillExists = savedFiles.some(
          (file) => file._id === currentId
        );

        return stillExists
          ? currentId
          : savedFiles[0]?._id || null;
      });
    } catch (error) {
      setPageError(
        error.response?.data?.message ||
        "Failed to load project files."
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchFiles();
  }, [fetchFiles]);

  // Get selected file metadata
  const selectedFile =
    files.find((file) => file.id === selectedFileId) || null;

  // Fetch actual file content for preview
  useEffect(() => {
    if (!selectedFileId) return;

    const fetchFileContent = async () => {
      try {
        const response = await api.get(
          `/projects/${id}/files/${selectedFileId}`
        );

        setFiles((prev) =>
          prev.map((file) =>
            file.id === selectedFileId
              ? normalizeFile(response.data.file)
              : file
          )
        );
      } catch (error) {
        setPageError(
          error.response?.data?.message ||
          "Failed to load file content."
        );
      }
    };

    fetchFileContent();
  }, [id, selectedFileId]);

  // Upload files to backend
  const handleFileUpload = async (selectedFiles) => {
    setUploading(true);
    setUploadError("");

    try {
      const formData = new FormData();

      selectedFiles.forEach((file) => {
        formData.append("files", file);
      });

      await api.post(
        `/projects/${id}/files`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      await fetchFiles();
    } catch (error) {
      setUploadError(
        error.response?.data?.message ||
        "Failed to upload files."
      );
    } finally {
      setUploading(false);
    }
  };

  // Delete file from backend
  const handleDeleteFile = async (fileId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this file?"
    );

    if (!confirmed) return;

    try {
      setPageError("");

      await api.delete(`/projects/${id}/files/${fileId}`);

      setFiles((prev) =>
        prev.filter((file) => file.id !== fileId)
      );

      if (selectedFileId === fileId) {
        setSelectedFileId(null);
      }
    } catch (error) {
      setPageError(
        error.response?.data?.message ||
        "Failed to delete file."
      );
    }
  };

  // Re-index file through backend
  const handleReindex = async (fileId) => {
    try {
      setPageError("");

      setFiles((prev) =>
        prev.map((file) =>
          file.id === fileId
            ? { ...file, status: "processing" }
            : file
        )
      );

      await api.patch(
        `/projects/${id}/files/${fileId}/reindex`
      );

      await fetchFiles();
    } catch (error) {
      setPageError(
        error.response?.data?.message ||
        "Failed to re-index file."
      );

      await fetchFiles();
    }
  };

  // Select file
  const handleSelectFile = (file) => {
    setSelectedFileId(file.id);
  };

  // File statistics
  const totalFiles = files.length;

  const completedFiles = files.filter(
    (file) => file.status === "completed"
  ).length;

  const pendingFiles = files.filter(
    (file) =>
      file.status === "pending" ||
      file.status === "processing"
  ).length;

  const failedFiles = files.filter(
    (file) => file.status === "failed"
  ).length;

  const statistics = [
    {
      label: "Total Files",
      value: totalFiles,
      icon: Files,
      color: "text-indigo-400",
    },
    {
      label: "Indexed",
      value: completedFiles,
      icon: CheckCircle2,
      color: "text-green-400",
    },
    {
      label: "Pending",
      value: pendingFiles,
      icon: Clock3,
      color: "text-yellow-400",
    },
    {
      label: "Failed",
      value: failedFiles,
      icon: AlertCircle,
      color: "text-red-400",
    },
  ];

  return (
    <div className="min-h-screen w-full min-w-0 p-4 sm:p-6 lg:p-8">

      {/* Back Navigation */}
      <button
        type="button"
        onClick={() =>
          navigate(`/projects/${id}`, {
            state: { project },
          })
        }
        className="mb-5 sm:mb-7 flex items-center gap-2 text-sm text-gray-400 hover:text-white transition"
      >
        <ArrowLeft size={17} />
        Back to Project
      </button>

      {/* Page Header */}
      <div className="mb-6 sm:mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Files size={19} className="text-indigo-400" />

          <span className="text-indigo-400 text-xs sm:text-sm font-medium">
            Project File Management
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-white break-words">
          {project?.name || "Project Files"}
        </h1>

        <p className="text-gray-400 text-sm mt-2 leading-6">
          Upload, manage and index your project source files.
        </p>
      </div>

      {/* Error Messages */}
      {pageError && (
        <div className="mb-4 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
          {pageError}
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 mb-7 sm:mb-8">
        {statistics.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="min-w-0 rounded-xl border border-gray-800 bg-[#111827] p-3 sm:p-4"
            >
              <Icon size={19} className={stat.color} />

              <p className="text-gray-500 text-xs mt-3">
                {stat.label}
              </p>

              <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* Upload Section */}
      <div className="mb-7 sm:mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <h2 className="text-lg font-semibold text-white">
            Upload Source Files
          </h2>

          {uploading && (
            <span className="flex items-center gap-2 text-xs text-indigo-400">
              <RefreshCw size={14} className="animate-spin" />
              Uploading and indexing files...
            </span>
          )}
        </div>

        <FileUpload onFilesSelected={handleFileUpload} />

        {uploadError && (
          <div
            role="alert"
            className="mt-3 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400"
          >
            {uploadError}
          </div>
        )}
      </div>

      {/* File Explorer and Preview */}
      {loading ? (
        <div className="py-12 text-center text-sm text-gray-400">
          Loading project files...
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-5 sm:gap-6">

          <div className="min-w-0 xl:col-span-2">
            <FileExplorer
              files={files}
              selectedFile={selectedFile}
              onSelect={handleSelectFile}
              onDelete={handleDeleteFile}
              onReindex={handleReindex}
            />
          </div>

          <div className="min-w-0 xl:col-span-3">
            <FilePreview file={selectedFile} />
          </div>

        </div>
      )}
    </div>
  );
}

export default ProjectFilesPage;
