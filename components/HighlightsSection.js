"use client";

import "../styles/highlights.css";

export default function HighlightsSection() {
  return (
    <section className="highlights">
      <div className="const-bg layer1" />
      <div className="const-bg layer2" />
      
      <div className="highlights-inner">
        
        <h2 className="highlights-title">
          Built for <span>Devs</span>, powered by <span>Community</span>
        </h2>

        <p className="highlights-subtitle">
          Learn with real projects, mentorship, and a community that actually ships things.
        </p>

        <div className="highlights-grid">
          <span className="tag tag-primary">Industry Mentorship</span>
          <span className="tag tag-primary">Job-Ready Training</span>

          <span className="tag tag-accent">Real Projects</span>
          <span className="tag tag-accent">Community Support</span>

          <span className="tag tag-faded">Hackathons</span>
          <span className="tag tag-faded">Peer Learning</span>
          <span className="tag tag-faded">Career Guidance</span>
        </div>

      </div>
    </section>
  );
}
