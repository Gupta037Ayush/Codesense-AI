import mongoose from "mongoose";
import Project from "../models/Project.js";
import File from "../models/File.js";

// CREATE PROJECT
export const createProject = async (req, res, next) => {
  try {
    const { name, description = "" } = req.body;

    const project = await Project.create({
      name,
      description,
      owner: req.user.userId,
    });

    return res.status(201).json({
      success: true,
      message: "Project created successfully.",
      project,
    });
  } catch (error) {
    next(error);
  }
};

// GET ALL PROJECTS
// GET ALL PROJECTS
export const getProjects = async (req, res, next) => {
  try {
    const userId = req.user.userId;

    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, parseInt(req.query.limit, 10) || 10),
    );

    const search = req.query.search?.trim();

    const filter = { owner: userId };

    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.name = {
        $regex: escapedSearch,
        $options: "i",
      };
    }

    const totalProjects = await Project.countDocuments(filter);

    const projects = await Project.find(filter)
      .sort({ updatedAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    // Get file counts for the fetched projects
    const projectIds = projects.map((project) => project._id);

    const fileCounts = await File.aggregate([
      {
        $match: {
          owner: new mongoose.Types.ObjectId(userId),
          project: { $in: projectIds },
        },
      },
      {
        $group: {
          _id: "$project",
          filesCount: { $sum: 1 },
        },
      },
    ]);

    const fileCountMap = new Map(
      fileCounts.map((item) => [item._id.toString(), item.filesCount]),
    );

    const projectsWithFileCounts = projects.map((project) => ({
      ...project,
      filesCount: fileCountMap.get(project._id.toString()) || 0,
    }));

    return res.status(200).json({
      success: true,
      count: projectsWithFileCounts.length,
      pagination: {
        totalProjects,
        currentPage: page,
        totalPages: Math.ceil(totalProjects / limit),
        limit,
      },
      projects: projectsWithFileCounts,
    });
  } catch (error) {
    next(error);
  }
};

// GET SINGLE PROJECT
export const getProjectById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID.",
      });
    }

    const project = await Project.findOne({
      _id: id,
      owner: req.user.userId,
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    return res.status(200).json({
      success: true,
      project,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE PROJECT
export const updateProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID.",
      });
    }

    const updates = {};

    if (name !== undefined) updates.name = name;
    if (description !== undefined) updates.description = description;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Provide at least one field to update.",
      });
    }

    const project = await Project.findOneAndUpdate(
      {
        _id: id,
        owner: req.user.userId,
      },
      updates,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Project updated successfully.",
      project,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE PROJECT
export const deleteProject = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID.",
      });
    }

    const project = await Project.findOneAndDelete({
      _id: id,
      owner: req.user.userId,
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Project deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};
