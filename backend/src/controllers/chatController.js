
import mongoose from "mongoose";

import Project from "../models/Project.js";
import { generateRAGResponse } from "../services/ragService.js";

// SEND PROJECT CHAT MESSAGE
export const sendChatMessage = async (req, res, next) => {
  try {
    const { question, projectId } = req.body;

    if (!question || typeof question !== "string" || !question.trim()) {
      return res.status(400).json({
        success: false,
        message: "Question cannot be empty.",
      });
    }

    if (!mongoose.isValidObjectId(projectId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID.",
      });
    }

    const project = await Project.findOne({
      _id: projectId,
      owner: req.user.userId,
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    const result = await generateRAGResponse({
      question: question.trim(),
      userId: req.user.userId,
      projectId: project._id,
    });

    return res.status(200).json({
      success: true,
      message: "Chat response generated successfully.",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
