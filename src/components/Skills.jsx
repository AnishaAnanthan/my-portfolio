import React from "react";

const Skills = () => {
  return (
    <div className="container skills-page" id="skills-section">
      <h1>My Skills</h1>
      <div className="skills-grid">
        <div className="skills-box technical">
          <h2>Technical Skills</h2>
          <ul>
            <li>HTML, CSS, JS, PHP, Python, Java</li>
            <li>MySQL, Database Management, Data Analysis & Visualization</li>
            <li>Machine Learning: XGBoost, SHAP, SMOTE</li>
            <li>Tools: MS Office, Arduino IDE, Siemens Mechatronics</li>
            <li>Other: MongoDB, Debugging, Problem-Solving</li>
          </ul>
        </div>
        <div className="skills-box soft">
          <h2>Soft Skills</h2>
          <ul>
            <li>Analytical thinking & problem-solving</li>
            <li>Curiosity & eagerness to learn</li>
            <li>Project planning and execution</li>
            <li>Presentation & communication skills</li>
            <li>Time management</li>
            <li>Teamwork & collaboration</li>
            <li>Creativity & innovation</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Skills;
