// Projects.jsx
// Lists three projects with descriptions and links to live demos.

export default function Projects() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>My Projects</h1>

      <div>
        <h3>Bug Smasher</h3>
        <p>A simple HTML5 Canvas game with timer and reset buttons.</p>
        <a href="http://studentweb.cencol.ca/sosman29/assignment6/index.html" target="_blank">View Live</a>
      </div>

      <div>
        <h3>Streetwear World</h3>
        <p>A multi-page website about streetwear culture with navigation and banners.</p>
        <a href="http://studentweb.cencol.ca/sosman29/project/" target="_blank">View Live</a>
      </div>

      <div>
        <h3>Photo Viewer</h3>
        <p>A gallery app with lightbox zoom and favorites feature.</p>
        <a href="http://studentweb.cencol.ca/sosman29/assignment2/" target="_blank">View Live</a>
      </div>
    </div>
  );
}
