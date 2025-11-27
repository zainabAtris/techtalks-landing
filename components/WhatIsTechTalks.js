"use client";

import "../styles/whatis.css";

export default function WhatIsSection() {
  return (
    <section className="whatis">
      <div className="const-bg layer1" />
      <div className="const-bg layer2" />
      <div className="whatis-bg">
        <div className="grid-lines"></div>
        <div className="stars"></div>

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

      <div className="whatis-inner fade-up">
        <h2 className="whatis-title">
          What is <span className="holo-text">TechTalks</span>?
        </h2>

        <div className="holo-underline"></div>

        <div className="whatis-box glass-card neon-border fade-up-delay">
          <p>
            TechTalks is a movement designed to bridge the gap between modern
            developers and real-world engineering. We offer hands-on training,
            industry mentorship, practical workshops, competitive challenges,
            and a community dedicated to helping you grow — fast.
          </p>
          <p>
            You’ll gain modern technical skills, experience real projects,
            collaborate with Lebanese engineers, and accelerate your journey
            from beginner → advanced → professional developer.
          </p>
        </div>
      </div>
    </section>
  );
}
