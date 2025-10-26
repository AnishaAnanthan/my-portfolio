import React from "react";

const Projects = () => {
  return (
    <div className="container" id="projects-section">
      <h1>My Projects</h1>
      <div className="project-box">
        <h3>Bank Churn Prediction using ML algorithms</h3>
        <p><strong>Objective:</strong> Predict whether a bank customer is likely to leave (churn) or stay...</p>
        <p><strong>Dataset:</strong> Historical customer data including demographics, account information...</p>
        <ul>
          <li>Python for data analysis and modeling</li>
          <li>XGBoost for predictive modeling</li>
          <li>SMOTE to handle class imbalance</li>
          <li>SHAP for interpreting model predictions</li>
        </ul>
        <a href="https://github.com/Anisha452531/BankChurn" target="_blank" className="project-link" rel="noreferrer">View on GitHub</a>
      </div>

      <div className="project-box">
        <h3>Online Vegetable Shopping</h3>
        <p><strong>Objective:</strong> Build a fully functional online platform for purchasing fresh vegetables...</p>
        <ul>
          <li><strong>Frontend:</strong> HTML, CSS</li>
          <li><strong>Backend:</strong> PHP</li>
          <li><strong>Database:</strong> MySQL</li>
        </ul>
        <p><strong>Key Features:</strong></p>
        <ul>
          <li>Browse vegetables by category, view details, and add items to cart</li>
          <li>Order placement system with database tracking</li>
          <li>Admin panel to manage products, customers, orders</li>
        </ul>
        <a href="https://github.com/Anisha452531/Online-Vegetables-Shopping/blob/master/README.md" target="_blank" className="project-link" rel="noreferrer">View on GitHub</a>
      </div>
    </div>
  );
};

export default Projects;
