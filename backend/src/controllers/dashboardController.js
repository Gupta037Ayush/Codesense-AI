
import mongoose from "mongoose";

import Review from "../models/Review.js";
import Project from "../models/Project.js";
import File from "../models/File.js";

export const getDashboardStats = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(
      req.user.userId.toString()
    );

    const [
      totalReviews,
      totalProjects,
      totalFiles,
      issueStats,
      scoreStats,
      recentReviews,
      recentProjects,
      projectFileCounts,
    ] = await Promise.all([
      Review.countDocuments({ user: userId }),

      Project.countDocuments({ owner: userId }),

      File.countDocuments({ owner: userId }),

      // Count all detected issues
      Review.aggregate([
        { $match: { user: userId } },
        {
          $group: {
            _id: null,
            totalIssues: {
              $sum: { $size: "$issues" },
            },
          },
        },
      ]),

      // Calculate average review score
      Review.aggregate([
        { $match: { user: userId } },
        {
          $group: {
            _id: null,
            averageScore: { $avg: "$score" },
          },
        },
      ]),

      // Latest 5 reviews
      Review.find({ user: userId })
        .select("language score summary issues createdAt project")
        .populate("project", "name")
        .sort({ createdAt: -1 })
        .limit(5)
        .lean(),

      // Latest 5 projects
      Project.find({ owner: userId })
        .select("name description createdAt updatedAt")
        .sort({ updatedAt: -1 })
        .limit(5)
        .lean(),

      // File count for each project
      File.aggregate([
        { $match: { owner: userId } },
        {
          $group: {
            _id: "$project",
            filesCount: { $sum: 1 },
          },
        },
      ]),
    ]);

    const fileCountMap = new Map(
      projectFileCounts.map((item) => [
        item._id.toString(),
        item.filesCount,
      ])
    );

    const projectsWithFileCounts = recentProjects.map((project) => ({
      ...project,
      filesCount: fileCountMap.get(project._id.toString()) || 0,
    }));

    return res.status(200).json({
      success: true,
      dashboard: {
        stats: {
          totalReviews,
          totalProjects,
          totalFiles,
          issuesDetected: issueStats[0]?.totalIssues || 0,
          averageScore: Math.round(
            scoreStats[0]?.averageScore || 0
          ),
        },
        recentReviews,
        recentProjects: projectsWithFileCounts,
      },
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard data.",
    });
  }
};
