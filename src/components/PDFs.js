// src/components/PDFs.js
import React, { useState, useEffect } from "react";
import "./Dashboard.css";
import { FaFilePdf } from "react-icons/fa";
import { FiUpload, FiX } from "react-icons/fi";
import axios from "axios";
import { auth } from "./firebase";

const PDFs = () => {
  const [pdfs, setPdfs] = useState([]);
  const [previewPdf, setPreviewPdf] = useState(null);

  // Fetch PDFs on load
  useEffect(() => {
    const fetchPdfs = async () => {
      const user = auth.currentUser;
      if (!user) return;

      try {
        const res = await axios.get("http://localhost:5000/api/pdfs", {
          params: { userId: user.uid },
        });
        setPdfs(res.data);
      } catch (err) {
        console.error("Error fetching PDFs:", err);
      }
    };

    fetchPdfs();
  }, []);

  // Handle file upload
  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file || file.type !== "application/pdf") {
      alert("Please upload a valid PDF file");
      return;
    }

    const user = auth.currentUser;
    if (!user) return alert("You must be logged in!");

    const formData = new FormData();
    formData.append("pdf", file);
    formData.append("userId", user.uid);

    try {
      const res = await axios.post("http://localhost:5000/api/pdfs", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setPdfs([...pdfs, res.data]);
    } catch (err) {
      console.error("Error uploading PDF:", err);
    }
  };

  // Delete PDF
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/pdfs/${id}`);
      setPdfs(pdfs.filter((pdf) => pdf._id !== id));
    } catch (err) {
      console.error("Error deleting PDF:", err);
    }
  };

  return (
    <section className="content">
      <div className="section-header">
        <h2>Uploaded PDFs</h2>
        <label className="upload-btn">
          <FiUpload /> Upload PDF
          <input
            type="file"
            accept="application/pdf"
            hidden
            onChange={handleFileUpload}
          />
        </label>
      </div>

      <div className="pdf-grid">
        {pdfs.length === 0 && <p>No PDFs uploaded yet 📄</p>}
        {pdfs.map((pdf) => (
          <div key={pdf._id} className="pdf-card">
            <FaFilePdf className="pdf-icon" />
            <p className="pdf-name">{pdf.name}</p>
            <div className="pdf-actions">
              <button className="view-btn" onClick={() => setPreviewPdf(pdf.url)}>View</button>
              <a href={pdf.url} download={pdf.name} className="download-btn">Download</a>
              <button className="delete-btn" onClick={() => handleDelete(pdf._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {/* PDF Preview Popup */}
      {previewPdf && (
        <div className="pdf-preview-overlay">
          <div className="pdf-preview">
            <button className="close-btn" onClick={() => setPreviewPdf(null)}><FiX /></button>
            <embed src={previewPdf} type="application/pdf" width="100%" height="600px" />
          </div>
        </div>
      )}
    </section>
  );
};

export default PDFs;
