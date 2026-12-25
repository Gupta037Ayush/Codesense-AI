
import express from "express";

import protectRoute from "../middleware/authMiddleware.js";
import verifyProjectAccess from "../middleware/projectAccessMiddleware.js";
import { uploadProjectFiles } from "../middleware/uploadMiddleware.js";
import uploadErrorHandler from "../middleware/uploadErrorHandler.js";

import {
  uploadFiles,
  getProjectFiles,
  getFileById,
  deleteFile,
  reindexFile,
} from "../controllers/fileController.js";

const router = express.Router();

// All file operations require authentication.
router.use(protectRoute);

// Upload multiple files to a project.
router.post(
  "/:projectId/files",

  (req, res, next) => {
    console.log("1. Upload route reached");
    next();
  },

  verifyProjectAccess,

  (req, res, next) => {
    console.log("2. Project access verified");
    next();
  },

  uploadProjectFiles,

  (req, res, next) => {
    console.log("3. Multer upload completed");
    next();
  },

  uploadErrorHandler,
  uploadFiles
);

// Get all files belonging to a project.
router.get(
  "/:projectId/files",
  verifyProjectAccess,
  getProjectFiles
);

// Preview a particular file.
router.get(
  "/:projectId/files/:fileId",
  verifyProjectAccess,
  getFileById
);

// Delete a file.
router.delete(
  "/:projectId/files/:fileId",
  verifyProjectAccess,
  deleteFile
);

// Re-index a file.
router.patch(
  "/:projectId/files/:fileId/reindex",
  verifyProjectAccess,
  reindexFile
);

export default router;
