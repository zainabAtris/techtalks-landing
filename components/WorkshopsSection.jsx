"use client";

import "../styles/workshops.css";

export default function WorkshopsSection() {
  return (
    <section className="workshops">
      <div className="const-bg layer1" />
      <div className="const-bg layer2" />
      <div className="workshops-bg">
        <div className="ws-stars"></div>
        <div className="ws-gradient"></div>
        {/* Meteors container */}
        <div className="meteors" aria-hidden="true">
          <span className="meteor" />
          <span className="meteor" />
          <span className="meteor" />
          <span className="meteor" />
          <span className="meteor" />
          <span className="meteor" />
        </div>
      </div>

      <div className="workshops-inner">
        <h2 className="ws-title fade-up">
          Exclusive <span>Workshops</span> & <span>Webinars</span>
        </h2>

        <p className="ws-subtitle fade-up-delay">
          We provide you with free workshops and webinars delivered by industry experts and field professionals. These sessions are designed to empower you with real-world knowledge, practical skills, and insider insights that will level up your career and accelerate your journey to becoming a professional developer.
        </p>

        {/* badges */}
        <div className="ws-badges fade-up-delay2">
          <div className="ws-badge">50+ Expert Sessions</div>
          <div className="ws-badge">100% FREE ACESS</div>
          <div className="ws-badge">Live INTERACTIVE LEARNING</div>
        </div>

        <div className="ws-card-container">
          {/* Workshops Card */}
          <div className="ws-card glass-card neon-border fade-slide-left">
            <div className="ws-label ws-label-green">Workshops</div>
            <h3>Hands-On Tech Labs</h3>
            <p>
              Engage in practical coding sessions where you build real projects using popular technologies.
            </p>
          </div>

          {/* Webinars Card */}
          <div className="ws-card glass-card neon-border fade-slide-right">
            <div className="ws-label ws-label-purple">Webinars</div>
            <h3>Live Expert Sessions</h3>
            <p>
              Join live events hosted by senior developers covering modern
              frameworks, career strategies , everything you need to level up.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
