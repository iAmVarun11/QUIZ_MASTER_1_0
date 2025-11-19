// src/pages/TeacherSettingsPage.jsx
import React, { useEffect, useState } from "react";
import TeacherSidebar from "../components/TeacherSidebar";
import { useAuth } from "../context/AuthContext";
import "../styles/StudentSettingsPage.css";

import {
  FiUser,
  FiCamera,
  FiSettings,
  FiLock,
  FiBell
} from "react-icons/fi";

import { httpRequest } from "../api/http";

export default function TeacherSettingsPage() {
  const { user: authUser, setUser } = useAuth();
  const [tab, setTab] = useState("settings");
  const [me, setMe] = useState(null);

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [preview, setPreview] = useState("");

  useEffect(() => {
    loadUser();
  }, []);

  useEffect(() => {
    if (authUser) {
      setMe(authUser);
      setName(authUser.name || "");
      setAvatarUrl(authUser.avatarUrl || "");
      setPreview(authUser.avatarUrl || "");
    }
  }, [authUser]);

  async function loadUser() {
    try {
      const res = await httpRequest("/auth/me");
      setMe(res.user);
      setName(res.user.name);
      setAvatarUrl(res.user.avatarUrl || "");
      setPreview(res.user.avatarUrl || "");
    } catch (err) {
      console.error(err);
    }
  }

  function handleAvatarChange(e) {
    const url = e.target.value;
    setAvatarUrl(url);
    setPreview(url);
  }

  async function saveProfile() {
    try {
      const updates = {
        name,
        avatarUrl: avatarUrl || undefined,
        password: password ? password : undefined
      };

      const res = await httpRequest("/auth/me", {
        method: "PATCH",
        body: JSON.stringify(updates)
      });

      setUser(res.user);
      alert("Profile Updated Successfully");
      setPassword("");
    } catch (err) {
      alert(err.message || "Failed to update profile");
    }
  }

  return (
    <div className="settings-container">
      <TeacherSidebar />

      <div className="settings-main">
        <div className="settings-title">Settings</div>

        <div className="settings-wrapper">

          {/* LEFT MENU */}
          <div className="settings-menu">

            <div
              className={`menu-item ${tab === "settings" ? "active" : ""}`}
              onClick={() => setTab("settings")}
            >
              <FiSettings /> <span>Settings</span>
            </div>

            <div
              className={`menu-item ${tab === "account" ? "active" : ""}`}
              onClick={() => setTab("account")}
            >
              <FiUser /> <span>Account</span>
            </div>

            <div
              className={`menu-item ${tab === "security" ? "active" : ""}`}
              onClick={() => setTab("security")}
            >
              <FiLock /> <span>Security</span>
            </div>

            <div
              className={`menu-item ${tab === "notifications" ? "active" : ""}`}
              onClick={() => setTab("notifications")}
            >
              <FiBell /> <span>Notifications</span>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="settings-content">

            <h2>Edit Profile</h2>

            {/* AVATAR */}
            <div className="avatar-section">
              <img
                src={preview || "https://placehold.co/120x120"}
                alt="avatar"
                className="avatar-img"
                onError={(e) => e.target.src = "https://placehold.co/120x120"}
              />

              <label className="avatar-edit-btn">
                <FiCamera size={20} />
              </label>
            </div>

            {/* AVATAR URL */}
            <div className="form-group">
              <label>Avatar URL</label>
              <input
                type="text"
                value={avatarUrl}
                placeholder="Enter image URL (e.g., https://i.pravatar.cc/150?img=5)"
                onChange={handleAvatarChange}
              />
            </div>

            {/* FULL NAME */}
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                value={name}
                placeholder="Enter full name"
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* PASSWORD */}
            <div className="form-group">
              <label>New Password</label>
              <input
                type="password"
                placeholder="Leave blank to keep current password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
              />
            </div>

            <button className="save-btn" onClick={saveProfile}>
              Save Changes
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}
