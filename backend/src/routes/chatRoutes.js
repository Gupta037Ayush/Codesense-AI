
import express from "express";
import rateLimit from "express-rate-limit";
import { body } from "express-validator";

import protectRoute from "../middleware/authMiddleware.js";
import validateRequest from "../middleware/validateRequest.js";

import { sendChatMessage } from "../controllers/chatController.js";

const router = express.Router();

// Rate limiter for AI chat requests.
const chatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many chat requests. Please try again later.",
  },
});

// Chat request validation.
const chatValidation = [
  body("question")
    .isString()
    .withMessage("Question must be a string.")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Question cannot be empty.")
    .isLength({ max: 5000 })
    .withMessage("Question cannot exceed 5,000 characters."),

  body("projectId")
    .isMongoId()
    .withMessage("Valid project ID is required."),
];

// All chat routes require authentication.
router.use(protectRoute);

router.post(
  "/",
  chatLimiter,
  chatValidation,
  validateRequest,
  sendChatMessage
);

export default router;
