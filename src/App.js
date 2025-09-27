// src/components/Login.js
// src/App.js
/*import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        
      </Routes>
    </Router>
  );
}

export default App;*/



// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Notes from "./components/Notes";
import PDFs from "./components/PDFs";
import Bookmarks from "./components/Bookmarks";
import Reminders from "./components/Reminders";

function App() {
  return (
    <Router>
      <Routes>
        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Dashboard (Home Page after login) */}
        <Route path="/dashboard/*" element={<Dashboard />} />

        {/* Separate Sections */}
        <Route path="/notes" element={<Notes />} />
        <Route path="/pdfs" element={<PDFs />} />
        <Route path="/bookmarks" element={<Bookmarks />} />
        <Route path="/reminders" element={<Reminders />} />
      </Routes>
    </Router>
  );
}

export default App;

