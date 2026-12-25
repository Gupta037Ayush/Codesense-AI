
import mongoose from "mongoose";
import Project from "../models/Project.js";

const verifyProjectAccess = async (req, res, next) => {
  try {
    const { projectId } = req.params;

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

    req.project = project;

    next();
  } catch (error) {
    next(error);
  }
};

export default verifyProjectAccess;
