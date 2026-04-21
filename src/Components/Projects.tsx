import "./Projects.css";
import { Link } from 'react-router-dom'
import projects from './projectsData.ts'

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <h2>My Projects</h2>
      <div className="projects-list">
        {projects.map((project) => (
          <div className="project-card" key={project.slug}>
            <h3>
              <Link to={`/projects/${project.slug}`} className="project-title-link">
                {project.title}
              </Link>
            </h3>
            <p>{project.description}</p>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Project Github
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;