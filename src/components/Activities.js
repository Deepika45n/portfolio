import React from "react";

function Activities() {
  const activities = [
    "NCC B Certificate Holder",
    "Karate - Green Belt",
    "Team Lead - Alva's Singari Melam Band",
    "Participant - Alva's Yogathon 2023",
    "National Integration Camp 2025"
  ];

  return (
    <section id="activities" className="section">
      <div className="container">
        <h2 className="section-title">Extracurricular Activities</h2>
        <p className="section-subtitle">Beyond academics - my interests and activities</p>
        <ul>
          {activities.map((activity, index) => (
            <li key={index}>{activity}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Activities;