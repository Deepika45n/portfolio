import React from "react";

function Achievements() {
  const achievements = [
    "350+ coding problems solved across platforms",
    "Infosys Springboard Certifications: Java, MySQL, Software Engineering",
    "NPTEL Elite Certification - Problem Solving in C",
    "AINNOVATION 2025 Badges: Applied AI, Microsoft AI"
  ];

  return (
    <section id="achievements" className="section">
      <div className="container">
        <h2 className="section-title">Achievements</h2>
        <p className="section-subtitle">My accomplishments and certifications</p>
        <ul>
          {achievements.map((achievement, index) => (
            <li key={index}>{achievement}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Achievements;