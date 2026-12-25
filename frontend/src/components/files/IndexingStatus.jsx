
import {
  Clock3,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

function IndexingStatus({ status }) {
  const statusConfig = {
    pending: {
      label: "Pending",
      icon: Clock3,
      styles:
        "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
    },

    processing: {
      label: "Processing",
      icon: LoaderCircle,
      styles:
        "text-blue-400 bg-blue-400/10 border-blue-400/20",
    },

    completed: {
      label: "Indexed",
      icon: CheckCircle2,
      styles:
        "text-green-400 bg-green-400/10 border-green-400/20",
    },

    failed: {
      label: "Failed",
      icon: AlertCircle,
      styles:
        "text-red-400 bg-red-400/10 border-red-400/20",
    },
  };

  const config = statusConfig[status] || statusConfig.pending;
  const Icon = config.icon;

  return (
    <span
      role="status"
      aria-label={`Indexing status: ${config.label}`}
      className={`inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border px-2.5 py-1 text-[11px] sm:text-xs font-medium ${config.styles}`}
    >
      <Icon
        size={13}
        className={`shrink-0 ${
          status === "processing" ? "animate-spin" : ""
        }`}
        aria-hidden="true"
      />

      {config.label}
    </span>
  );
}

export default IndexingStatus;
