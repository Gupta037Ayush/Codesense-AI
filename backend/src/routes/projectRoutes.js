
import express from "express";
import { body } from "express-validator";

import {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
} from "../controllers/projectController.js";

import protectRoute from "../middleware/authMiddleware.js";
import validateRequest from "../middleware/validateRequest.js";

const router = express.Router();

// All project routes require authentication.
router.use(protectRoute);

// CREATE PROJECT
router.post(
  "/",
  [
    body("name")
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage("Project name must contain 2–100 characters."),

    body("description")
      .optional()
      .isString()
      .withMessage("Description must be a string.")
      .bail()
      .trim()
      .isLength({ max: 500 })
      .withMessage("Description cannot exceed 500 characters."),
  ],
  validateRequest,
  createProject
);

// GET ALL PROJECTS
router.get("/", getProjects);

// GET SINGLE PROJECT
router.get("/:id", getProjectById);

// UPDATE PROJECT
router.patch(
  "/:id",
  [
    body("name")
      .optional()
      .isString()
      .withMessage("Project name must be a string.")
      .bail()
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage("Project name must contain 2–100 characters."),

    body("description")
      .optional()
      .isString()
      .withMessage("Description must be a string.")
      .bail()
      .trim()
      .isLength({ max: 500 })
      .withMessage("Description cannot exceed 500 characters."),
  ],
  validateRequest,
  updateProject
);

// DELETE PROJECT
router.delete("/:id", deleteProject);

export default router;
