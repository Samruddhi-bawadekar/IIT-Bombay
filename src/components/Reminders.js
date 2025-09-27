// src/components/Reminders.js
import React, { useState, useEffect } from "react";
import "./Dashboard.css";
import axios from "axios";
import { auth } from "./firebase";

const Reminders = () => {
  const [reminders, setReminders] = useState([]);
  const [reminderTitle, setReminderTitle] = useState("");
  const [reminderDate, setReminderDate] = useState("");

  // Fetch reminders
  useEffect(() => {
    const fetchReminders = async () => {
      try {
        const user = auth.currentUser;
        if (!user) return;
        const res = await axios.get("http://localhost:5000/api/reminders", {
          params: { userId: user.uid },
        });
        setReminders(res.data);
      } catch (err) {
        console.error("Error fetching reminders:", err);
      }
    };
    fetchReminders();
  }, []);

  // Add reminder
  const handleAddReminder = async () => {
    if (!reminderTitle || !reminderDate) {
      alert("Please enter both title and date");
      return;
    }
    try {
      const user = auth.currentUser;
      if (!user) return;

      const res = await axios.post("http://localhost:5000/api/reminders", {
        userId: user.uid,
        title: reminderTitle,
        datetime: reminderDate,
      });

      setReminders([...reminders, res.data]);
      setReminderTitle("");
      setReminderDate("");
    } catch (err) {
      console.error("Error adding reminder:", err);
    }
  };

  // Delete reminder
  const handleDeleteReminder = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/reminders/${id}`);
      setReminders(reminders.filter((rem) => rem._id !== id));
    } catch (err) {
      console.error("Error deleting reminder:", err);
    }
  };

  return (
    <section className="content">
      <div className="section-header">
        <h2>Reminders</h2>
        <div className="reminder-inputs">
          <input
            type="text"
            placeholder="Reminder title"
            value={reminderTitle}
            onChange={(e) => setReminderTitle(e.target.value)}
          />
          <input
            type="date"
            value={reminderDate}
            onChange={(e) => setReminderDate(e.target.value)}
          />
          <button onClick={handleAddReminder}>Add</button>
        </div>
      </div>

      <div className="reminder-list">
        {reminders.length === 0 && <p>No reminders yet ✅</p>}
        {reminders.map((rem) => (
          <div key={rem._id} className="reminder-card">
            <p><strong>{rem.title}</strong></p>
            <p>📅 {new Date(rem.datetime).toLocaleDateString()}</p>
            <button className="delete-btn" onClick={() => handleDeleteReminder(rem._id)}>Delete</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Reminders;
