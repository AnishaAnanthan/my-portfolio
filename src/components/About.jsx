import React from "react";

const About = () => {
  return (
    <div className="about-me-section" id="about-section">
      <h2>My Journey & Skills</h2>
      <p>This section provides a more detailed look into my background and what I offer...</p>
      <p>I am particularly interested in the intersection of web technologies and data science...</p>
      <div className="quick-links">
        <a href="#projects-section" className="btn">Projects</a>
        <a href="#skills-section" className="btn">Skills</a>
        <a href="#extras-section" className="btn">Extras</a>
      </div>
    </div>
  );
};

export default About;
