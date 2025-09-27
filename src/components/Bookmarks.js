// src/components/Bookmarks.js
import React, { useState, useEffect } from "react";
import "./Dashboard.css";
import axios from "axios";
import { auth } from "./firebase";

const Bookmarks = () => {
  const [links, setLinks] = useState([]);
  const [linkTitle, setLinkTitle] = useState("");
  const [linkUrl, setLinkUrl] = useState("");

  // Fetch bookmarks from backend
  useEffect(() => {
    const fetchBookmarks = async () => {
      const user = auth.currentUser;
      if (!user) return;

      try {
        const res = await axios.get("http://localhost:5000/api/bookmarks", {
          params: { userId: user.uid },
        });
        setLinks(res.data);
      } catch (err) {
        console.error("Error fetching bookmarks:", err);
      }
    };

    fetchBookmarks();
  }, []);

  // Add bookmark
  const handleAddLink = async () => {
    if (!linkTitle || !linkUrl) {
      alert("Please enter both title and URL");
      return;
    }

    const user = auth.currentUser;
    if (!user) return alert("You must be logged in!");

    try {
      const res = await axios.post("http://localhost:5000/api/bookmarks", {
        userId: user.uid,
        title: linkTitle,
        url: linkUrl,
      });
      setLinks([...links, res.data]);
      setLinkTitle("");
      setLinkUrl("");
    } catch (err) {
      console.error("Error adding bookmark:", err);
    }
  };

  // Delete bookmark
  const handleDeleteLink = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/bookmarks/${id}`);
      setLinks(links.filter((link) => link._id !== id));
    } catch (err) {
      console.error("Error deleting bookmark:", err);
    }
  };

  const handleCopy = (url) => {
    navigator.clipboard.writeText(url);
    alert("Link copied to clipboard!");
  };

  return (
    <section className="content">
      <div className="section-header">
        <h2>Bookmarked Links</h2>
        <div className="link-inputs">
          <input
            type="text"
            placeholder="Title"
            value={linkTitle}
            onChange={(e) => setLinkTitle(e.target.value)}
          />
          <input
            type="url"
            placeholder="https://example.com"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
          />
          <button onClick={handleAddLink}>Add</button>
        </div>
      </div>

      <div className="link-list">
        {links.length === 0 && <p>No bookmarked links yet 🔗</p>}
        {links.map((link) => (
          <div key={link._id} className="link-card">
            <p className="link-title">{link.title}</p>
            <p className="link-url">{link.url}</p>
            <div className="link-actions">
              <a href={link.url} target="_blank" rel="noopener noreferrer" className="open-btn">
                Open
              </a>
              <button className="copy-btn" onClick={() => handleCopy(link.url)}>Copy</button>
              <button className="delete-btn" onClick={() => handleDeleteLink(link._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Bookmarks;
