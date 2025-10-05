// Home.jsx
// Displays the home page with a welcome message and mission statement.

import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "40px" }}>
      <h1>Home Page</h1>
      <p>Welcome to my portfolio website.</p>
      <p>Mission: To showcase my projects, skills, and contact information.</p>
      <button onClick={() => navigate("/about")}>Learn More</button>
    </div>
  );
}
