import User from "../models/User.js";
import bcrypt from "bcryptjs";

// GET USER PROFILE
export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.userId).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile fetched successfully.",
      user,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE USER PROFILE
export const updateProfile = async (req, res, next) => {
  try {
    const { name, email, bio, avatar } = req.body;

    const user = await User.findById(req.user.userId).select("+password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    if (name !== undefined) user.name = name;
    if (email !== undefined) user.email = email;
    if (bio !== undefined) user.bio = bio;
    if (avatar !== undefined) user.avatar = avatar;

    await user.save();

    const updatedUser = await User.findById(user._id).select("-password");

    res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      user: updatedUser,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Email is already registered.",
      });
    }

    next(error);
  }
};

// GET USER PREFERENCES
export const getPreferences = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.userId).select("settings");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Preferences fetched successfully.",
      settings: user.settings,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE USER PREFERENCES
export const updatePreferences = async (req, res, next) => {
  try {
    const { theme } = req.body;

    if (!["light", "dark", "system"].includes(theme)) {
      return res.status(400).json({
        success: false,
        message: "Invalid theme. Use light, dark, or system.",
      });
    }

    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    user.settings.theme = theme;
    await user.save();

    res.status(200).json({
      success: true,
      message: "Appearance preferences updated successfully.",
      settings: user.settings,
    });
  } catch (error) {
    next(error);
  }
};


const DEFAULT_NOTIFICATIONS = {
  reviewUpdates: true,
  projectUpdates: true,
  emailNotifications: false,
  productUpdates: false,
};

// GET NOTIFICATION PREFERENCES
export const getNotifications = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.userId).select("settings");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Notification preferences fetched successfully.",
      notifications: {
        ...DEFAULT_NOTIFICATIONS,
        ...user.settings?.notifications?.toObject?.(),
      },
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE NOTIFICATION PREFERENCES
export const updateNotifications = async (req, res, next) => {
  try {
    const allowedFields = Object.keys(DEFAULT_NOTIFICATIONS);
    const updates = req.body;

    if (
      !updates ||
      typeof updates !== "object" ||
      Array.isArray(updates) ||
      Object.keys(updates).length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Provide at least one notification preference.",
      });
    }

    const invalidFields = Object.keys(updates).filter(
      (field) => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Invalid notification fields: ${invalidFields.join(", ")}`,
      });
    }

    for (const value of Object.values(updates)) {
      if (typeof value !== "boolean") {
        return res.status(400).json({
          success: false,
          message: "Notification preferences must be boolean values.",
        });
      }
    }

    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    user.settings.notifications = {
      ...DEFAULT_NOTIFICATIONS,
      ...user.settings.notifications?.toObject?.(),
      ...updates,
    };

    await user.save();

    res.status(200).json({
      success: true,
      message: "Notification preferences updated successfully.",
      notifications: user.settings.notifications,
    });
  } catch (error) {
    next(error);
  }
};


export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body;

    // Validate required fields
    if (!currentPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "All password fields are required.",
      });
    }

    // Validate new password length
    if (newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: "New password must be at least 8 characters long.",
      });
    }

    // Confirm new password
    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "New password and confirm password do not match.",
      });
    }

    // Prevent reusing current password
    if (currentPassword === newPassword) {
      return res.status(400).json({
        success: false,
        message: "New password must be different from current password.",
      });
    }

    // Fetch user with password
    const user = await User.findById(req.user.userId).select("+password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // Verify current password
    const isPasswordCorrect = await bcrypt.compare(
      currentPassword,
      user.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Current password is incorrect.",
      });
    }

    // Hash new password
    user.password = await bcrypt.hash(newPassword, 12);

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password changed successfully.",
    });
  } catch (error) {
    next(error);
  }
};


