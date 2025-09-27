// src/components/Dashboard.js
import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import "./Dashboard.css";
import { FaHome, FaBook, FaFolder, FaLink, FaClock } from "react-icons/fa";
import { FiLogOut, FiSearch, FiMessageCircle, FiBell } from "react-icons/fi";

import Notes from "./Notes";
import PDFs from "./PDFs";
import Bookmarks from "./Bookmarks";
import Reminders from "./Reminders";

// A simple component for the default welcome message
const DashboardHome = () => (
  <div style={{ padding: "20px" }}>
    <h2>Welcome to your Dashboard 🎉</h2>
    <p>Select a section from the sidebar to manage your resources.</p>
  </div>
);

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">📚 Smart Resource Organizer</h2>
        <nav>
          <ul>
            <li><Link to="/dashboard"><FaHome /> Dashboard</Link></li>
            <li><Link to="/dashboard/notes"><FaBook /> My Notes</Link></li>
            <li><Link to="/dashboard/pdfs"><FaFolder /> Uploaded PDFs</Link></li>
            <li><Link to="/dashboard/bookmarks"><FaLink /> Bookmarked Links</Link></li>
            <li><Link to="/dashboard/reminders"><FaClock /> Reminders</Link></li>
          </ul>
        </nav>
        <button className="logout-btn"><FiLogOut /> Log out</button>
      </aside>

      {/* Main Section */}
      <main className="main-content">
        {/* Topbar */}
        <header className="topbar">
          <h3>hello 👋</h3>
          <div className="search-container">
            <FiSearch className="search-icon" />
            <input type="text" placeholder="Search" />
          </div>
          <div className="top-icons">
            <FiMessageCircle />
            <FiBell />
            <img src="https://i.pravatar.cc/40" alt="profile" className="profile-pic" />
          </div>
        </header>

        {/* Nested Routes for main content */}
        <Routes>
          <Route path="/" element={<DashboardHome />} />
          <Route path="notes" element={<Notes />} />
          <Route path="pdfs" element={<PDFs />} />
          <Route path="bookmarks" element={<Bookmarks />} />
          <Route path="reminders" element={<Reminders />} />
        </Routes>
      </main>
    </div>
  );
};

export default Dashboard;
