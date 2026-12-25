import fs from "fs/promises";
import path from "path";
import mongoose from "mongoose";
import { indexFile } from "../services/indexingService.js";
import File from "../models/File.js";

import { deleteFileChunks } from "../services/indexingService.js";


const getFileExtension = (filename) => {
  return path.extname(filename).slice(1).toLowerCase();
};

const getLanguageFromExtension = (extension) => {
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


// Helper: Remove uploaded files from disk.
const removeUploadedFiles = async (files = []) => {
  await Promise.allSettled(files.map((file) => fs.unlink(file.path)));
};

// UPLOAD FILES
export const uploadFiles = async (req, res, next) => {
  console.log("Upload controller reached");
  const uploadedFiles = req.files || [];
  const createdFiles = [];

  try {
    if (uploadedFiles.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please select at least one file.",
      });
    }

    // Reject empty files.
    const emptyFiles = uploadedFiles.filter((file) => file.size === 0);

    if (emptyFiles.length > 0) {
      await removeUploadedFiles(uploadedFiles);

      return res.status(400).json({
        success: false,
        message: "Empty files are not allowed.",
        files: emptyFiles.map((file) => file.originalname),
      });
    }

    for (const file of uploadedFiles) {
      const extension = getFileExtension(file.originalname);

      const newFile = await File.create({
        name: path.basename(file.originalname),
        storedName: file.filename,
        extension,
        language: getLanguageFromExtension(extension),
        mimeType: file.mimetype,
        size: file.size,
        path: file.path,
        project: req.project._id,
        owner: req.user.userId,
        status: "pending",
      });

      createdFiles.push(newFile);
      try {
        console.log("1. Reading uploaded file...");

        const code = await fs.readFile(newFile.path, "utf8");

        console.log("2. Starting Gemini and Qdrant indexing...");

        const indexingResult = await indexFile({
          code,
          fileId: newFile._id,
          fileName: newFile.name,
          language: newFile.language,
          projectId: req.project._id,
          userId: req.user.userId,
        });

        console.log("3. Indexing completed:", indexingResult);

        newFile.status = "completed";
        newFile.indexingError = null;

        await newFile.save();

        console.log("4. File status updated successfully.");
      } catch (indexingError) {
        console.error("INDEXING ERROR:", indexingError);

        newFile.status = "failed";
        newFile.indexingError = indexingError.message;

        await newFile.save();
      }
    }

    return res.status(201).json({
      success: true,
      message: "Files uploaded successfully.",
      count: createdFiles.length,
      files: createdFiles,
    });
  } catch (error) {
    // Roll back metadata already created during this upload.
    if (createdFiles.length > 0) {
      await File.deleteMany({
        _id: { $in: createdFiles.map((file) => file._id) },
      });
    }

    // Remove all files saved by Multer.
    await removeUploadedFiles(uploadedFiles);

    next(error);
  }
};

// GET ALL PROJECT FILES
export const getProjectFiles = async (req, res, next) => {
  try {
    const files = await File.find({
      project: req.project._id,
      owner: req.user.userId,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: files.length,
      files,
    });
  } catch (error) {
    next(error);
  }
};

// GET SINGLE FILE / PREVIEW
export const getFileById = async (req, res, next) => {
  try {
    const { fileId } = req.params;

    if (!mongoose.isValidObjectId(fileId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid file ID.",
      });
    }

    const file = await File.findOne({
      _id: fileId,
      project: req.project._id,
      owner: req.user.userId,
    });

    if (!file) {
      return res.status(404).json({
        success: false,
        message: "File not found.",
      });
    }

    const content = await fs.readFile(file.path, "utf8");

    return res.status(200).json({
      success: true,
      file: {
        ...file.toObject(),
        content,
      },
    });
  } catch (error) {
    if (error.code === "ENOENT") {
      return res.status(404).json({
        success: false,
        message: "File content is no longer available on the server.",
      });
    }

    next(error);
  }
};

// DELETE FILE
export const deleteFile = async (req, res, next) => {
  try {
    const { fileId } = req.params;

    if (!mongoose.isValidObjectId(fileId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid file ID.",
      });
    }

    const file = await File.findOne({
      _id: fileId,
      project: req.project._id,
      owner: req.user.userId,
    });

    if (!file) {
      return res.status(404).json({
        success: false,
        message: "File not found.",
      });
    }

    // Delete corresponding Qdrant vectors first.
    await deleteFileChunks({
      fileId: file._id,
      projectId: file.project,
      userId: file.owner,
    });

    // Delete MongoDB metadata.
    await File.deleteOne({ _id: file._id });

    // Delete physical file.
    try {
      await fs.unlink(file.path);
    } catch (error) {
      if (error.code !== "ENOENT") {
        console.error("File deletion from disk failed:", error);
      }
    }

    return res.status(200).json({
      success: true,
      message: "File and its indexed vectors deleted successfully.",
      fileId: file._id,
    });
  } catch (error) {
    next(error);
  }
};

// REINDEX FILE
export const reindexFile = async (req, res, next) => {
  try {
    const { fileId } = req.params;

    if (!mongoose.isValidObjectId(fileId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid file ID.",
      });
    }

    const file = await File.findOne({
      _id: fileId,
      project: req.project._id,
      owner: req.user.userId,
    });

    if (!file) {
      return res.status(404).json({
        success: false,
        message: "File not found.",
      });
    }

    // Remove outdated vectors.
    await deleteFileChunks({
      fileId: file._id,
      projectId: file.project,
      userId: file.owner,
    });

    file.status = "processing";
    file.indexingError = null;
    await file.save();

    try {
      const code = await fs.readFile(file.path, "utf8");

      const result = await indexFile({
        code,
        fileId: file._id,
        fileName: file.name,
        language: file.language,
        projectId: file.project,
        userId: file.owner,
      });

      file.status = result.status;
      file.indexingError = null;
      await file.save();

      return res.status(200).json({
        success: true,
        message: "File reindexed successfully.",
        file,
      });
    } catch (indexingError) {
      file.status = "failed";
      file.indexingError = indexingError.message;
      await file.save();

      throw indexingError;
    }
  } catch (error) {
    next(error);
  }
};
