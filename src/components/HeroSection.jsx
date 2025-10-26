import React from "react";

const HeroSection = () => {
  return (
    <section className="hero-section" id="hero-section">
      <div className="hero-content">
        <h1>Hi, I am Anisha,<br />Creative Technologist</h1>
        <p>
          I’m Anisha, a passionate Computer Science Engineering student who loves
          turning ideas into innovative solutions. Skilled in web development,
          database management, and machine learning, I enjoy building projects that
          make an impact.
        </p>
        <a href="#about-section" className="download-resume-btn">About Me</a>
        <div className="social-icons">
          <a href="https://www.linkedin.com/in/anishaananthan06" target="_blank" className="social-icon-link linkedin" rel="noreferrer"></a>
          <a href="https://github.com/Anisha452531" target="_blank" className="social-icon-link github" rel="noreferrer"></a>
          <a href="mailto:anishaka06@gmail.com" className="social-icon-link email"></a>
        </div>
      </div>
      <div className="hero-image-container">
        <img src="images/Profile.png" alt="Anisha Ananthan's Profile" className="hero-image" />
      </div>
    </section>
  );
};

export default HeroSection;
