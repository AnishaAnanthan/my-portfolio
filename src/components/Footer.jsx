import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="navbar">
      <Link to="/">Home</Link>
      <Link to="/projects">Projects</Link>
      <Link to="/certificates">Certificates</Link>
      <Link to="/skills">Skills</Link>
      <Link to="/extras">Extras</Link>
    </footer>
  );
};

export default Footer;
