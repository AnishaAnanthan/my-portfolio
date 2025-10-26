
import React from "react";

const Certificates = () => {
  return (
    <div className="container" id="certificates-section">
      <h1>Certificates</h1>

      <div className="certificate-list">
        <a
          href="images/BasicsElectricalAndMechanicalCertificate.jpeg"
          target="_blank"
          className="certificate-bar-link"
          rel="noreferrer"
        >
          Basics of Electrical and Mechanical training - @Siemens
        </a>
        <a
          href="images/html.jpeg"
          target="_blank"
          className="certificate-bar-link"
          rel="noreferrer"
        >
          HTML - Techademy
        </a>
        <a
          href="images/css.jpeg"
          target="_blank"
          className="certificate-bar-link"
          rel="noreferrer"
        >
          CSS - Techademy
        </a>
        <a
          href="images/JS.jpeg"
          target="_blank"
          className="certificate-bar-link"
          rel="noreferrer"
        >
          JavaScript - Techademy
        </a>
        <div className="certificate-bar-link">
          Industrial Training - @Spectrum SoftTech Solutions
        </div>
      </div>
    </div>
  );
};

export default Certificates;
