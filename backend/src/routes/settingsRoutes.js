
import express from "express";

import {
    getProfile,
    updateProfile,
    getPreferences,
    updatePreferences,
    getNotifications,
    updateNotifications,
    changePassword,
} from "../controllers/settingsController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/profile", protect, getProfile);
router.patch("/profile", protect, updateProfile);
router.get("/preferences", protect, getPreferences);
router.patch("/preferences", protect, updatePreferences);
router.get("/notifications", protect, getNotifications);
router.patch("/notifications", protect, updateNotifications);
router.patch("/change-password", protect, changePassword);

export default router;
