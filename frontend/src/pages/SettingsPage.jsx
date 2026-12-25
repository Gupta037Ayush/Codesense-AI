import { useEffect, useState } from "react";

import {
  User,
  Palette,
  Bell,
  Shield,
  Save,
  Moon,
  Sun,
  Monitor,
  Lock,
  LogOut,
  Eye,
  EyeOff,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import api from "../api/axios";

function SettingsSection({ icon: Icon, title, description, children }) {
  return (
    <section className="bg-[#111827] border border-gray-800 rounded-xl p-5 md:p-6">
      <div className="flex items-start gap-3 mb-6">
        <div className="p-2 rounded-lg bg-indigo-500/10">
          <Icon size={20} className="text-indigo-400" />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white">{title}</h2>
          <p className="text-sm text-gray-400 mt-1">{description}</p>
        </div>
      </div>

      {children}
    </section>
  );
}

function ToggleRow({ title, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4 border-b border-gray-800 last:border-0">
      <div>
        <p className="text-sm font-medium text-white">{title}</p>
        <p className="text-xs text-gray-500 mt-1">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${
          checked ? "bg-indigo-600" : "bg-gray-700"
        }`}
      >
        <span
          className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}

function SettingsPage() {
  const { theme, updateTheme, themeLoading } = useTheme();

  // Profile state.
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    bio: "",
  });

  const [profileLoading, setProfileLoading] = useState(true);
  const [profileSaving, setProfileSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  // Appearance state.
  const [themeSaving, setThemeSaving] = useState(false);
  const [themeMessage, setThemeMessage] = useState("");

  // Notification state.
  const [notifications, setNotifications] = useState({
    reviewUpdates: true,
    projectUpdates: true,
    emailNotifications: false,
    productUpdates: false,
  });

  const [notificationsLoading, setNotificationsLoading] = useState(true);
  const [notificationSaving, setNotificationSaving] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");

  // Password state.
  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const [passwordInputType, setPasswordInputType] = useState({
    current: "password",
    new: "password",
    confirm: "password",
  });

  const [showPasswords, setShowPasswords] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState("");

  // Fetch profile information from backend.
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setProfileLoading(true);

        const response = await api.get("/settings/profile");

        const user = response.data.user;

        setProfile({
          name: user.name || "",
          email: user.email || "",
          bio: user.bio || "",
        });
      } catch (error) {
        console.error("Fetch profile error:", error);

        setMessage(
          error.response?.data?.message ||
            "Failed to load profile information.",
        );

        setMessageType("error");
      } finally {
        setProfileLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Update theme preference.
  const handleThemeChange = async (selectedTheme) => {
    try {
      setThemeSaving(true);
      setThemeMessage("");

      await updateTheme(selectedTheme);

      setThemeMessage("Appearance preferences updated successfully.");
    } catch (error) {
      setThemeMessage(
        error.response?.data?.message ||
          "Failed to update appearance preferences.",
      );
    } finally {
      setThemeSaving(false);
    }
  };

  // Fetch notification preferences.
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        setNotificationsLoading(true);

        const response = await api.get("/settings/notifications");

        setNotifications(response.data.notifications);
      } catch (error) {
        console.error("Fetch notifications error:", error);

        setNotificationMessage(
          error.response?.data?.message ||
            "Failed to load notification preferences.",
        );
      } finally {
        setNotificationsLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  // Handle profile input changes.
  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
    setMessageType("");
  };

  // Save profile information.
  const handleSaveProfile = async (e) => {
    e.preventDefault();

    if (!profile.name.trim() || !profile.email.trim()) {
      setMessage("Name and email are required.");
      setMessageType("error");
      return;
    }

    if (profile.name.trim().length < 2) {
      setMessage("Name must contain at least 2 characters.");
      setMessageType("error");
      return;
    }

    if (profile.name.trim().length > 50) {
      setMessage("Name cannot exceed 50 characters.");
      setMessageType("error");
      return;
    }

    if (profile.bio.length > 300) {
      setMessage("Bio cannot exceed 300 characters.");
      setMessageType("error");
      return;
    }

    try {
      setProfileSaving(true);
      setMessage("");
      setMessageType("");

      const response = await api.patch("/settings/profile", {
        name: profile.name.trim(),
        email: profile.email.trim(),
        bio: profile.bio.trim(),
      });

      const updatedUser = response.data.user;

      setProfile({
        name: updatedUser.name || "",
        email: updatedUser.email || "",
        bio: updatedUser.bio || "",
      });

      setMessage(response.data.message || "Profile updated successfully!");

      setMessageType("success");
    } catch (error) {
      console.error("Update profile error:", error);

      setMessage(
        error.response?.data?.message ||
          "Failed to update profile. Please try again.",
      );

      setMessageType("error");
    } finally {
      setProfileSaving(false);
    }
  };

  // Update a notification preference.
  const handleNotificationChange = async (key, value) => {
    if (notificationSaving || notifications[key] === value) return;

    const previousNotifications = { ...notifications };

    setNotifications((previous) => ({
      ...previous,
      [key]: value,
    }));

    setNotificationSaving(true);
    setNotificationMessage("");

    try {
      const response = await api.patch("/settings/notifications", {
        [key]: value,
      });

      setNotifications(response.data.notifications);
      setNotificationMessage("Notification preference saved successfully!");
    } catch (error) {
      console.error("Update notification error:", error);

      setNotifications(previousNotifications);

      setNotificationMessage(
        error.response?.data?.message ||
          "Failed to save notification preference.",
      );
    } finally {
      setNotificationSaving(false);
    }
  };

  // Handle password changes.

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    if (!passwords.current || !passwords.new || !passwords.confirm) {
      setPasswordMessage("Please fill in all password fields.");
      return;
    }

    if (passwords.new.length < 8) {
      setPasswordMessage("New password must contain at least 8 characters.");
      return;
    }

    if (passwords.new !== passwords.confirm) {
      setPasswordMessage("New password and confirmation do not match.");
      return;
    }

    if (passwords.current === passwords.new) {
      setPasswordMessage(
        "New password must be different from current password.",
      );
      return;
    }

    try {
      setPasswordMessage("Updating password...");

      const response = await api.patch("/settings/change-password", {
        currentPassword: passwords.current,
        newPassword: passwords.new,
        confirmPassword: passwords.confirm,
      });

      setPasswordMessage(
        response.data.message || "Password changed successfully!",
      );

      setPasswords({
        current: "",
        new: "",
        confirm: "",
      });
    } catch (error) {
      console.error("Change password error:", error);

      setPasswordMessage(
        error.response?.data?.message ||
          "Failed to update password. Please try again.",
      );
    }
  };

  return (
    <div className="min-h-screen p-5 md:p-8 text-white">
      {/* Page Heading */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold">Settings & Profile</h1>

        <p className="text-gray-400 text-sm mt-2">
          Manage your profile, preferences, notifications and account security.
        </p>
      </div>

      <div className="max-w-4xl space-y-6">
        {/* Profile Settings */}
        <SettingsSection
          icon={User}
          title="Profile Information"
          description="Update your personal information."
        >
          {profileLoading ? (
            <div className="flex items-center gap-3 py-6 text-sm text-gray-400">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-gray-700 border-t-indigo-500" />
              Loading profile information...
            </div>
          ) : (
            <form onSubmit={handleSaveProfile} className="space-y-5">
              {/* Avatar */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center text-2xl font-bold">
                  {profile.name.trim().charAt(0).toUpperCase() || "D"}
                </div>

                <div>
                  <p className="text-sm font-medium text-white">
                    Profile Avatar
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    Your initials are displayed as your avatar.
                  </p>
                </div>
              </div>

              {/* Name and Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleProfileChange}
                    placeholder="Enter your name"
                    required
                    minLength={2}
                    maxLength={50}
                    disabled={profileSaving}
                    className="w-full bg-[#1f2937] border border-gray-700 rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-indigo-500 disabled:opacity-60"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleProfileChange}
                    placeholder="Enter your email"
                    required
                    disabled={profileSaving}
                    className="w-full bg-[#1f2937] border border-gray-700 rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-indigo-500 disabled:opacity-60"
                  />
                </div>
              </div>

              {/* Bio */}
              <div>
                <label className="block text-sm text-gray-300 mb-2">Bio</label>

                <textarea
                  name="bio"
                  rows={3}
                  value={profile.bio}
                  onChange={handleProfileChange}
                  placeholder="Write something about yourself..."
                  maxLength={300}
                  disabled={profileSaving}
                  className="w-full bg-[#1f2937] border border-gray-700 rounded-lg px-4 py-3 text-sm text-white outline-none resize-none focus:border-indigo-500 disabled:opacity-60"
                />

                <p className="text-xs text-gray-500 mt-1 text-right">
                  {profile.bio.length}/300
                </p>
              </div>

              {/* Save Button */}
              <button
                type="submit"
                disabled={profileSaving}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed px-5 py-2.5 rounded-lg text-sm font-medium transition"
              >
                <Save size={16} />

                {profileSaving ? "Saving..." : "Save Profile"}
              </button>

              {/* Profile Message */}
              {message && (
                <p
                  className={`text-sm ${
                    messageType === "success"
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {message}
                </p>
              )}
            </form>
          )}
        </SettingsSection>

        {/* Appearance */}
        <SettingsSection
          icon={Palette}
          title="Appearance"
          description="Choose how CodeSense AI looks on your device."
        >
          {themeLoading ? (
            <div className="py-6 text-sm text-gray-400">
              Loading appearance preferences...
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { id: "light", label: "Light", icon: Sun },
                  { id: "dark", label: "Dark", icon: Moon },
                  { id: "system", label: "System", icon: Monitor },
                ].map((option) => {
                  const Icon = option.icon;
                  const selected = theme === option.id;

                  return (
                    <button
                      key={option.id}
                      type="button"
                      disabled={themeSaving}
                      onClick={() => handleThemeChange(option.id)}
                      className={`border rounded-xl p-4 flex flex-col items-center gap-3 transition disabled:opacity-60 ${
                        selected
                          ? "border-indigo-500 bg-indigo-500/10"
                          : "border-gray-700 bg-[#1f2937] hover:border-gray-500"
                      }`}
                    >
                      <Icon
                        size={24}
                        className={
                          selected ? "text-indigo-400" : "text-gray-400"
                        }
                      />

                      <span className="text-sm font-medium">
                        {option.label}
                      </span>

                      {selected && (
                        <span className="text-xs text-indigo-400">
                          Selected
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {themeMessage && (
                <p className="text-xs text-gray-400 mt-4">{themeMessage}</p>
              )}
            </>
          )}
        </SettingsSection>

        {/* Notifications */}
        <SettingsSection
          icon={Bell}
          title="Notifications"
          description="Choose which notifications you want to receive."
        >
          {notificationsLoading ? (
            <div className="py-6 text-sm text-gray-400">
              Loading notification preferences...
            </div>
          ) : (
            <>
              <div className={notificationSaving ? "opacity-70" : ""}>
                <ToggleRow
                  title="Code Review Updates"
                  description="Get notified when a code review is completed."
                  checked={notifications.reviewUpdates}
                  onChange={(value) =>
                    handleNotificationChange("reviewUpdates", value)
                  }
                />

                <ToggleRow
                  title="Project Updates"
                  description="Receive updates about your projects."
                  checked={notifications.projectUpdates}
                  onChange={(value) =>
                    handleNotificationChange("projectUpdates", value)
                  }
                />

                <ToggleRow
                  title="Email Notifications"
                  description="Receive notifications through your email."
                  checked={notifications.emailNotifications}
                  onChange={(value) =>
                    handleNotificationChange("emailNotifications", value)
                  }
                />

                <ToggleRow
                  title="Product Updates"
                  description="Receive announcements about new features."
                  checked={notifications.productUpdates}
                  onChange={(value) =>
                    handleNotificationChange("productUpdates", value)
                  }
                />
              </div>

              {notificationMessage && (
                <p className="mt-3 text-xs text-gray-400">
                  {notificationMessage}
                </p>
              )}
            </>
          )}
        </SettingsSection>
        {/* Security */}
        <SettingsSection
          icon={Shield}
          title="Security"
          description="Manage your account password."
        >
          <form onSubmit={handlePasswordChange} className="space-y-4">
            {[
              { key: "current", label: "Current Password" },
              { key: "new", label: "New Password" },
              { key: "confirm", label: "Confirm New Password" },
            ].map((field) => (
              <div key={field.key}>
                <label className="block text-sm text-gray-300 mb-2">
                  {field.label}
                </label>

                <div className="relative">
                  <input
                    type={passwordInputType}
                    value={passwords[field.key]}
                    onChange={(e) => {
                      setPasswords((previous) => ({
                        ...previous,
                        [field.key]: e.target.value,
                      }));

                      setPasswordMessage("");
                    }}
                    placeholder={`Enter ${field.label.toLowerCase()}`}
                    className="w-full bg-[#1f2937] border border-gray-700 rounded-lg px-4 py-3 pr-12 text-sm text-white outline-none focus:border-indigo-500"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPasswords((previous) => !previous)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                    aria-label={
                      showPasswords ? "Hide passwords" : "Show passwords"
                    }
                  >
                    {showPasswords ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            ))}

            <button
              type="submit"
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 px-5 py-2.5 rounded-lg text-sm font-medium transition"
            >
              <Lock size={16} />
              Update Password
            </button>

            {passwordMessage && (
              <p className="text-sm text-gray-300">{passwordMessage}</p>
            )}
          </form>
        </SettingsSection>

        {/* Account */}
        <SettingsSection
          icon={User}
          title="Account"
          description="Account information and available actions."
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-white">Account Status</p>

              <p className="text-xs text-gray-500 mt-1">
                Your CodeSense AI account is active.
              </p>
            </div>

            <span className="text-xs text-green-400 bg-green-400/10 px-3 py-1.5 rounded-full w-fit">
              Active Account
            </span>
          </div>

          <div className="border-t border-gray-800 mt-5 pt-5">
            <button
              type="button"
              onClick={() => {
                window.location.href = "/login";
              }}
              className="flex items-center gap-2 text-red-400 hover:text-red-300 text-sm font-medium"
            >
              <LogOut size={17} />
              Log Out
            </button>
          </div>
        </SettingsSection>
      </div>
    </div>
  );
}

export default SettingsPage;
