"use client";

import { useEffect, useRef } from "react";
import "../styles/constellation.css";

export default function ConstellationSection() {
  const subtitleRef = useRef(null);

  useEffect(() => {
    if (subtitleRef.current) {
      const words = subtitleRef.current.textContent.split(" ");
      subtitleRef.current.innerHTML = words
        .map((word) => `<span>${word}</span>`)
        .join(" ");
    }
  }, []);

  return (
    <section className="const-section">
      <div className="const-bg layer1" />
      <div className="const-bg layer2" />

      <div className="const-inner">
        <div className="const-header fade-up">
          <p className="const-kicker">FOR DEVS, BY DEVS</p>
          <h2 className="const-title">Learn. Build. Compete.</h2>
          <p className="const-subtitle" ref={subtitleRef}>
            TechTalks connects you with hands-on courses, real-world challenges
            and a community that actually ships things.
          </p>
        </div>

        <div className="const-atom">
          <div className="const-core" />

          <span className="const-ring ring1" />
          <span className="const-ring ring2" />
          <span className="const-ring ring3" />

          <article className="const-card card-tl fade-up">
            <div className="pill">Path</div>
            <h3>Guided Learning Tracks</h3>
            <p>
              Modern stacks from zero to production: React, Node.js, DevOps,
              security.
            </p>
          </article>

          <article className="const-card card-tr fade-up">
            <div className="pill purple">DevBounty</div>
            <h3>Real-world Challenges</h3>
            <p>
              Ship features & solve quests to earn recognition and opportunities.
            </p>
          </article>

          <article className="const-card card-bl fade-up">
            <div className="pill green">Community</div>
            <h3>Local Network</h3>
            <p>
              Join a tight-knit space of Lebanese developers and mentors.
            </p>
          </article>

          <article className="const-card card-br fade-up">
            <div className="pill gold">Events</div>
            <h3>Live Workshops</h3>
            <p>
              Deep-dive sessions and events to push you into real-world projects.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
