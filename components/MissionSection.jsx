"use client";

import "../styles/mission.css";

export default function MissionSection() {
  return (
    <section className="mission">
      <div className="mission-bg">
        <div className="mission-stars"></div>
        <div className="mission-glow"></div>
      </div>

      <div className="mission-inner fade-up">
        <h2 className="mission-title">
          We’ve been stuck before too.  
          <br />
          <span className="mission-highlight">That’s why we built this.</span>
        </h2>

        <div className="mission-divider"></div>

        <p className="mission-desc fade-up-delay">
          Every challenge we faced inspired TechTalks.  
          We’re not just teaching code — we’re building a movement.
        </p>
      </div>
    </section>
  );
}
