import React from "react";

function Projects() {
  const projects = [
    {
      title: "Yoga Pose Detection",
      description: "AI-powered yoga pose detection system using computer vision",
      tech: "Python, OpenCV, CNN+LSTM",
      category: "Machine Learning"
    },
    {
      title: "Employee Salary Management System",
      description: "Full-stack application for managing employee salaries and records",
      tech: "Java, JDBC, MySQL",
      category: "Backend Development"
    },
    {
      title: "Cafe Management System",
      description: "Web-based system for cafe operations and order management",
      tech: "HTML, CSS, JS, PHP, MySQL",
      category: "Full Stack"
    },
    {
      title: "Classic Snake Game",
      description: "Retro-style snake game with modern UI and smooth gameplay",
      tech: "Java Swing",
      category: "Game Development"
    }
  ];

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <p className="section-subtitle">Some of my recent work and projects</p>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-category">{project.category}</div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                <span className="tech-tag">{project.tech}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;