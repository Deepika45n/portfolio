import React from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Summary from "./components/Summary";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Activities from "./components/Activities";

function App() {
  return (
    <div>
      <Navbar />
      <Summary />
      <Education />
      <Skills />
      <Projects />
      <Achievements />
      <Activities />
    </div>
  );
}

export default App;