
import mongoose from "mongoose";

import Review from "../models/Review.js";
import Project from "../models/Project.js";

import { reviewCodeWithGemini } from "../services/geminiService.js";

// CREATE CODE REVIEW
export const createReview = async (req, res, next) => {
  try {
    const { code, language, projectId } = req.body;

    let project = null;

    if (projectId) {
      if (!mongoose.isValidObjectId(projectId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid project ID.",
        });
      }

      project = await Project.findOne({
        _id: projectId,
        owner: req.user.userId,
      });

      if (!project) {
        return res.status(404).json({
          success: false,
          message: "Project not found.",
        });
      }
    }

    const result = await reviewCodeWithGemini(code, language);

    const issues = result.issues.map((issue) => ({
      ...issue,
      lineNumber:
        Number.isInteger(issue.lineNumber) && issue.lineNumber > 0
          ? issue.lineNumber
          : null,
    }));

    const review = await Review.create({
      user: req.user.userId,
      project: project?._id || null,
      code,
      language,
      summary: result.summary,
      score: result.score,
      issues,
      improvedCode: result.improvedCode,
    });

    return res.status(201).json({
      success: true,
      message: "Code review completed successfully.",
      review: {
        id: review._id,
        projectId: review.project,
        language: review.language,
        summary: review.summary,
        score: review.score,
        issues: review.issues,
        improvedCode: review.improvedCode,
        createdAt: review.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET SINGLE REVIEW
export const getReviewById = async (req, res, next) => {
  try {
    const { reviewId } = req.params;

    if (!mongoose.isValidObjectId(reviewId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid review ID.",
      });
    }

    const review = await Review.findOne({
      _id: reviewId,
      user: req.user.userId,
    });

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found.",
      });
    }

    return res.status(200).json({
      success: true,
      review,
    });
  } catch (error) {
    next(error);
  }
};

// GET REVIEW HISTORY
export const getReviewHistory = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = "",
      language,
      sort = "newest",
      days,
    } = req.query;

    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    if (
      !Number.isInteger(pageNumber) ||
      pageNumber < 1 ||
      !Number.isInteger(limitNumber) ||
      limitNumber < 1 ||
      limitNumber > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid pagination values.",
      });
    }

    if (!["newest", "oldest"].includes(sort)) {
      return res.status(400).json({
        success: false,
        message: "Sort must be newest or oldest.",
      });
    }

    const filter = {
      user: req.user.userId,
    };

    if (language) {
      filter.language = language;
    }

    if (days !== undefined) {
      const daysNumber = Number(days);

      if (![7, 30, 90].includes(daysNumber)) {
        return res.status(400).json({
          success: false,
          message: "Days must be 7, 30, or 90.",
        });
      }

      const startDate = new Date();
      startDate.setDate(startDate.getDate() - daysNumber);

      filter.createdAt = { $gte: startDate };
    }

    const trimmedSearch = String(search).trim();

    if (trimmedSearch) {
      const escapedSearch = trimmedSearch.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      const regex = new RegExp(escapedSearch, "i");

      const searchConditions = [
        { language: regex },
        { summary: regex },
      ];

      if (mongoose.isValidObjectId(trimmedSearch)) {
        searchConditions.push({ _id: trimmedSearch });
      }

      filter.$or = searchConditions;
    }

    const skip = (pageNumber - 1) * limitNumber;

    const [reviews, totalReviews] = await Promise.all([
      Review.find(filter)
        .populate("project", "name")
        .select("-code -improvedCode")
        .sort({ createdAt: sort === "newest" ? -1 : 1 })
        .skip(skip)
        .limit(limitNumber)
        .lean(),

      Review.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      reviews,
      pagination: {
        currentPage: pageNumber,
        totalPages: Math.ceil(totalReviews / limitNumber),
        totalReviews,
        limit: limitNumber,
      },
    });
  } catch (error) {
    next(error);
  }
};

// DELETE REVIEW
export const deleteReview = async (req, res, next) => {
  try {
    const { reviewId } = req.params;

    if (!mongoose.isValidObjectId(reviewId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid review ID.",
      });
    }

    const review = await Review.findOneAndDelete({
      _id: reviewId,
      user: req.user.userId,
    });

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Review deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};
