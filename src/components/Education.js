import React from "react";

function Education() {
  const education = [
    {
      degree: "BE in Computer Science",
      institution: "Alva's Institute",
      period: "2022-2026",
      score: "CGPA: 8.7",
      icon: "🎓"
    },
    {
      degree: "PUC (PCMB)",
      institution: "Sree Vijaya PU College",
      period: "2020-2022",
      score: "92%",
      icon: "📚"
    },
    {
      degree: "SSLC",
      institution: "Surya English Medium School",
      period: "2020",
      score: "95.5%",
      icon: "🏫"
    }
  ];

  return (
    <section id="education" className="section education-section">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <p className="section-subtitle">My academic journey</p>
        <div className="education-timeline">
          {education.map((edu, index) => (
            <div key={index} className="education-card">
              <div className="education-icon">{edu.icon}</div>
              <div className="education-content">
                <h3 className="education-degree">{edu.degree}</h3>
                <p className="education-institution">{edu.institution}</p>
                <div className="education-meta">
                  <span className="education-period">{edu.period}</span>
                  <span className="education-score">{edu.score}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;