"use client";
import "../styles/jointeam.css";

export default function JoinTeamSection() {
  return (
    <section className="jointeam-section">
       {/* Meteors container */}
        <div className="meteors" aria-hidden="true">
          <span className="meteor" />
          <span className="meteor" />
          <span className="meteor" />
          <span className="meteor" />
          <span className="meteor" />
          <span className="meteor" />
        </div>
      {/* BACKGROUND EFFECTS */}
      <div className="nebula-clouds"></div>
      <div className="circuit-lines"></div>

      <div className="jointeam-card fade-in-up">
        <h2 className="jointeam-title">Want to Join Our Team?</h2>

        <p className="jointeam-desc">
          We're always looking for passionate individuals who want to make
          a difference in tech education and build meaningful experiences.
        </p>

        <a
          href="mailto:yourcompany@email.com"
          className="jointeam-btn"
        >
          Get In Touch
        </a>
      </div>
    </section>
  );
}
