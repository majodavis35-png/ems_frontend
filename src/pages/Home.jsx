import React from "react";
import "./Home.css";
import homeBg from "../assets/bg.png"; // Place image in src/assets

export default function Home() {
  return (
    <div
      className="home-container"
      style={{ backgroundImage: `url(${homeBg})` }}
    >
      <div className="overlay">
        <h1 className="company-name">VEUZ Employee Management System</h1>
        <p className="tagline">
          Smart Employee Management for a Smarter Workplace
        </p>
      </div>
    </div>
  );
}
