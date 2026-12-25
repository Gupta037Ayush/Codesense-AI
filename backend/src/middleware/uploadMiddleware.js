
import multer from "multer";
import path from "path";
import fs from "fs";
import crypto from "crypto";

import {
  SUPPORTED_EXTENSIONS,
  MAX_FILE_SIZE,
} from "../services/fileService.js";

const uploadRoot = path.resolve("uploads");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    try {
      const projectDirectory = path.join(
        uploadRoot,
        String(req.params.projectId)
      );

      fs.mkdirSync(projectDirectory, { recursive: true });

      cb(null, projectDirectory);
    } catch (error) {
      cb(error);
    }
  },

  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();

    const uniqueName = `${crypto.randomUUID()}${extension}`;

    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  const originalName = path.basename(file.originalname);
  const extension = path.extname(originalName).slice(1).toLowerCase();

  // Reject empty names and hidden files.
  if (
    !originalName ||
    originalName.startsWith(".") ||
    !extension
  ) {
    return cb(
      new Error("Invalid filename or file extension.")
    );
  }

  if (!SUPPORTED_EXTENSIONS.includes(extension)) {
    return cb(
      new Error(`File type .${extension} is not supported.`)
    );
  }

  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: 10,
  },
});

export const uploadProjectFiles = upload.array("files", 10);
