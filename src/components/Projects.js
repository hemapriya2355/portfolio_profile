import "./Projects.css";

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <h2 className="projects-title">
        Featured <span>Projects</span>
      </h2>

      <div className="projects-grid">
        
        {/* Project 1 */}
        <div className="project-card">
          <h3>College Management System</h3>
          <p>
            A full stack web application designed to manage student records,
            faculty details, attendance tracking, and academic information
            efficiently in a centralized platform.
          </p>
          <a
            href="https://github.com/hemapriya2355/Student_Dashboard"
            target="_blank"
            rel="noreferrer"
            className="project-btn"
          >
            View Code
          </a>
        </div>

        {/* Project 2 */}
        <div className="project-card">
          <h3>Website</h3>
          <a
            href="https://github.com/hemapriya2355/website"
            target="_blank"
            rel="noreferrer"
            className="project-btn"
          >
            View Code
          </a>
        </div>

        {/* Project 3 */}
        <div className="project-card">
          <h3>Student Registeration form</h3>
          <a
            href="https://github.com/hemapriya2355/Registerationform"
            target="_blank"
            rel="noreferrer"
            className="project-btn"
          >
            View Code
          </a>
        </div>

        {/* Project 4 */}
        <div className="project-card">
          <h3>News API Application</h3>
          <p>
            A dynamic news application that fetches real-time headlines from
            external APIs, providing categorized news, search functionality,
            and responsive layouts.
          </p>
          <a
            href="https://github.com/hemapriya2355/newsAPI"
            target="_blank"
            rel="noreferrer"
            className="project-btn"
          >
            View Code
          </a>
        </div>

      </div>
    </section>
  );
};

export default Projects;