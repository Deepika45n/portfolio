import React from "react";

function Skills() {
  const programmingLanguages = [
    { name: "Java" },
    { name: "Python" },
    { name: "C" },
    { name: "JavaScript" },
    { name: "SQL" },
  ];

  const webTech = ["HTML", "CSS", "JavaScript", "React", "PHP", "MySQL", "JDBC"];
  const tools = ["Eclipse", "VS Code", "Git", "GitHub", "MySQL Workbench"];
  const concepts = ["OOP", "DSA", "OS", "Computer Networks"];

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">Technologies and tools I work with</p>
        
        <div className="skills-content">
          <div className="skills-category">
            <h3 className="category-title">Programming Languages</h3>
            <div className="skill-tags">
              {programmingLanguages.map((skill, index) => (
                <span key={index} className="skill-tag">{skill.name}</span>
              ))}
            </div>
          </div>

          <div className="skills-grid">
            <div className="skill-box">
              <h3 className="skill-box-title">Web Technologies</h3>
              <div className="skill-tags">
                {webTech.map((tech, index) => (
                  <span key={index} className="skill-tag">{tech}</span>
                ))}
              </div>
            </div>

            <div className="skill-box">
              <h3 className="skill-box-title">Tools & IDEs</h3>
              <div className="skill-tags">
                {tools.map((tool, index) => (
                  <span key={index} className="skill-tag">{tool}</span>
                ))}
              </div>
            </div>

            <div className="skill-box">
              <h3 className="skill-box-title">Core Concepts</h3>
              <div className="skill-tags">
                {concepts.map((concept, index) => (
                  <span key={index} className="skill-tag">{concept}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;