"use client";

import React, { useState } from "react";
import "../styles/codecard.css";

export default function CodeCard() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 → 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      className="code-card fade-in-right"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          "--tiltX": tilt.x,
          "--tiltY": tilt.y,
        }}
    >
      <div className="card-header">
        <span className="dot red" />
        <span className="dot yellow" />
        <span className="dot green" />
      </div>

      <pre className="code-block">{`
function learnProgramming() {
const skills = ["React", "Node.js", "Python"];
return buildYourFuture(skills);
}
`}</pre>


      <div className="card-course">
        <div className="course-title">React Fundamentals</div>
        <div className="progress-bar">
          <div className="progress-fill" />
        </div>
        <div className="course-status">85% Complete</div>
      </div>

      <div className="card-course">
        <div className="course-title">Node.js Mastery</div>
        <div className="progress-bar">
          <div className="progress-fill second" />
        </div>
        <div className="course-status">Next Course</div>
      </div>
    </div>
  );
}
