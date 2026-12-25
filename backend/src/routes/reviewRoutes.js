
import express from "express";
import rateLimit from "express-rate-limit";
import { body } from "express-validator";

import protectRoute from "../middleware/authMiddleware.js";
import validateRequest from "../middleware/validateRequest.js";

import {
  createReview,
  getReviewById,
  getReviewHistory,
  deleteReview,
} from "../controllers/reviewController.js";

const router = express.Router();

// Rate limiter for Gemini API requests.
const reviewLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many code review requests. Please try again later.",
  },
});

// Validation rules for code review.
const reviewValidation = [
  body("code")
    .isString()
    .withMessage("Code must be a string.")
    .bail()
    .custom((value) => value.trim().length > 0)
    .withMessage("Source code cannot be empty.")
    .bail()
    .isLength({ max: 30000 })
    .withMessage("Code cannot exceed 30,000 characters."),

  body("language")
    .isIn([
      "JavaScript",
      "Python",
      "Java",
      "C++",
      "TypeScript",
      "HTML",
      "CSS",
      "JSON",
    ])
    .withMessage("Unsupported programming language."),

  body("projectId")
    .optional()
    .isMongoId()
    .withMessage("Invalid project ID."),
];

// All review APIs require authentication.
router.use(protectRoute);

// Submit code for AI review.
router.post(
  "/",
  reviewLimiter,
  reviewValidation,
  validateRequest,
  createReview
);

// Retrieve review history.
router.get("/", getReviewHistory);

// Delete an individual review.
router.delete("/:reviewId", deleteReview);

// Retrieve an individual review.
router.get("/:reviewId", getReviewById);

export default router;
