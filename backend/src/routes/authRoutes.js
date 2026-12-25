
import express from "express";
import { body } from "express-validator";

import {
  signup,
  login,
  logout,
  getMe,
} from "../controllers/authController.js";

import {
  authLimiter,
  passwordResetLimiter,
} from "../middleware/rateLimiters.js";

import protectRoute from "../middleware/authMiddleware.js";
import validateRequest from "../middleware/validateRequest.js";

const router = express.Router();

const signupValidation = [
  body("name")
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must contain 2–50 characters."),

  body("email")
    .trim()
    .isEmail()
    .withMessage("Enter a valid email address."),

  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must contain at least 8 characters."),
];

const loginValidation = [
  body("email")
    .trim()
    .isEmail()
    .withMessage("Enter a valid email address."),

  body("password")
    .notEmpty()
    .withMessage("Password is required."),
];

router.post(
  "/signup",
  authLimiter,
  signupValidation,
  validateRequest,
  signup
);

router.post(
  "/login",
  authLimiter,
  loginValidation,
  validateRequest,
  login
);
router.post("/logout", logout);
router.get("/me", protectRoute, getMe);

export default router;
