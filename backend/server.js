// backend/server.js 
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");
const path = require("path");

// Models
const Pdf = require("./models/Pdf");
const Reminder = require("./models/Reminder"); // ✅ Added Reminder model

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Ensure uploads folder exists
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// ✅ Serve static files (to allow PDF downloads)
app.use("/uploads", express.static(uploadDir));

// ✅ MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/notesapp", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch((err) => console.error("❌ MongoDB error:", err));

/* ------------------- NOTES ROUTES ------------------- */
const Note = mongoose.model("Note", new mongoose.Schema({
  userId: String,
  title: String,
  content: String,
}));

// ✅ GET notes
app.get("/api/notes", async (req, res) => {
  try {
    const { userId } = req.query;
    const notes = await Note.find({ userId });
    res.json(notes);
  } catch (err) {
    console.error("❌ GET /api/notes error:", err);
    res.status(500).json({ error: err.message });
  }
});

// ✅ POST note
app.post("/api/notes", async (req, res) => {
  try {
    const { userId, title, content } = req.body;
    const note = new Note({ userId, title, content });
    await note.save();
    res.json(note);
  } catch (err) {
    console.error("❌ POST /api/notes error:", err);
    res.status(500).json({ error: err.message });
  }
});

// ✅ DELETE note
app.delete("/api/notes/:id", async (req, res) => {
  try {
    await Note.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    console.error("❌ DELETE /api/notes error:", err);
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- PDF ROUTES ------------------- */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// ✅ Upload a PDF
app.post("/api/pdfs", upload.single("pdf"), async (req, res) => {
  try {
    const fileUrl = `http://localhost:5000/uploads/${req.file.filename}`;
    const newPdf = new Pdf({
      userId: req.body.userId,
      name: req.file.originalname,
      url: fileUrl,
    });

    await newPdf.save();
    res.json(newPdf);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get PDFs for a user
app.get("/api/pdfs", async (req, res) => {
  try {
    const pdfs = await Pdf.find({ userId: req.query.userId });
    res.json(pdfs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Delete a PDF
app.delete("/api/pdfs/:id", async (req, res) => {
  try {
    await Pdf.findByIdAndDelete(req.params.id);
    res.json({ message: "PDF deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- BOOKMARK ROUTES ------------------- */
const Bookmark = mongoose.model("Bookmark", new mongoose.Schema({
  userId: { type: String, required: true },
  title: { type: String, required: true },
  url: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
}));

// ✅ Get bookmarks
app.get("/api/bookmarks", async (req, res) => {
  try {
    const { userId } = req.query;
    const bookmarks = await Bookmark.find({ userId });
    res.json(bookmarks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Add bookmark
app.post("/api/bookmarks", async (req, res) => {
  try {
    const { userId, title, url } = req.body;
    const bookmark = new Bookmark({ userId, title, url });
    await bookmark.save();
    res.json(bookmark);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Delete bookmark
app.delete("/api/bookmarks/:id", async (req, res) => {
  try {
    await Bookmark.findByIdAndDelete(req.params.id);
    res.json({ message: "Bookmark deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- REMINDER ROUTES ------------------- */
// ✅ Get reminders
app.get("/api/reminders", async (req, res) => {
  try {
    const { userId } = req.query;
    const reminders = await Reminder.find({ userId });
    res.json(reminders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Add reminder
app.post("/api/reminders", async (req, res) => {
  try {
    const { userId, title, datetime } = req.body;
    const reminder = new Reminder({ userId, title, datetime });
    await reminder.save();
    res.json(reminder);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Delete reminder
app.delete("/api/reminders/:id", async (req, res) => {
  try {
    await Reminder.findByIdAndDelete(req.params.id);
    res.json({ message: "Reminder deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- SERVER START ------------------- */
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
