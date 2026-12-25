
import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    storedName: {
      type: String,
      required: true,
      unique: true,
    },

    extension: {
      type: String,
      required: true,
      lowercase: true,
    },

    language: {
      type: String,
      default: "plaintext",
    },

    mimeType: {
      type: String,
      default: "text/plain",
    },

    size: {
      type: Number,
      required: true,
    },

    path: {
      type: String,
      required: true,
    },

    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "processing", "completed", "failed"],
      default: "pending",
    },

    indexingError: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

fileSchema.index({ project: 1, owner: 1, createdAt: -1 });

const File = mongoose.model("File", fileSchema);

export default File;
