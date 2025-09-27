const mongoose = require("mongoose");

const pdfSchema = new mongoose.Schema({
  userId: { type: String, required: true },   // Firebase UID
  name: { type: String, required: true },
  url: { type: String, required: true },      // local URL or cloud URL
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Pdf", pdfSchema);

