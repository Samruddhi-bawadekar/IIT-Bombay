const mongoose = require("mongoose");

const reminderSchema = new mongoose.Schema({
  userId: { type: String, required: true },   // Firebase UID
  title: { type: String, required: true },    // Reminder title
  datetime: { type: Date, required: true },   // When reminder should trigger
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Reminder", reminderSchema);
