// About.jsx
// Displays Semir Osman's name, short intro, placeholder profile image, and resume download link.

export default function About() {
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>About Me</h1>
      <p>
        My name is <strong>Semir Osman</strong>. I am a student at Centennial College,
        studying Software Engineering and AI.
      </p>
      <a href="/resume.pdf" download>
        <button style={{ marginTop: "20px" }}>Download My Resume</button>
      </a>
    </div>
  );
}
