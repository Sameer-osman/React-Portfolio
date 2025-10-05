// App.js
// Handles navigation, routing, and navbar with the "CMO Portfolio" custom logo.

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Pages/home";
import About from "./Pages/about";
import Projects from "./Pages/projects";
import Services from "./Pages/services";
import Contact from "./Pages/contact";

function App() {
  return (
    <Router>
      {/* Navbar */}
      <nav style={{ background: "#eee", borderBottom: "1px solid #ddd" }}>
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            padding: "10px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            lineHeight: 1.2, // keep navbar compact
          }}
        >
          {/* === Custom Logo: "CMO Portfolio" === */}
          <Link
            to="/"
            aria-label="Home"
            style={{
              textDecoration: "none",
              color: "#000",
              display: "inline-block",
              backgroundColor: "#dcdcdc",
              padding: "6px 10px",
              borderRadius: "8px",
              fontFamily: "Times New Roman, serif",
              fontWeight: "bold",
              letterSpacing: "3px",
            }}
          >
            C M O <span style={{ fontWeight: "normal", letterSpacing: "1px" }}>Portfolio</span>
          </Link>

          {/* Nav links */}
          <div>
            <Link to="/" style={{ marginLeft: 20, textDecoration: "none", color: "#000" }}>
              Home
            </Link>
            <Link to="/about" style={{ marginLeft: 20, textDecoration: "none", color: "#000" }}>
              About
            </Link>
            <Link to="/projects" style={{ marginLeft: 20, textDecoration: "none", color: "#000" }}>
              Projects
            </Link>
            <Link to="/services" style={{ marginLeft: 20, textDecoration: "none", color: "#000" }}>
              Services
            </Link>
            <Link to="/contact" style={{ marginLeft: 20, textDecoration: "none", color: "#000" }}>
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
