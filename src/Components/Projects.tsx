//import React from "react";
import "./Projects.css";

const projects = [
  {
    title: "Weather App",
    description: "A simple React app that displays weather information using the OpenWeatherMap API.",
    link: "https://github.com/yourusername/weather-app"
  },
  {
    title: "Personal Portfolio",
    description: "My first personal website built with HTML, CSS, and JavaScript.",
    link: "https://github.com/yourusername/portfolio"
  },
  {
    title: "Task Tracker",
    description: "A to-do list application with local storage support.",
    link: "https://github.com/yourusername/task-tracker"
  }
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <h2>My Projects</h2>
      <div className="projects-list">
        {projects.map((project, idx) => (
          <div className="project-card" key={idx}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;