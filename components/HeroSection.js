"use client";

import "../styles/hero.css";
import CodeCard from "@/components/CodeCard";

export default function HeroSection() {
  return (
    <section className="hero">
      {/* animated background */}
      <div className="hero-bg">
        
        <div className="floating-sphere sphere1"></div>
        <div className="floating-sphere sphere2"></div>
        <div className="floating-sphere sphere3"></div>
      </div>

      {/* main content */}
      <div className="hero-content fade-in">
        <h1 className="hero-title">
          Lebanon&apos;s <span className="sub-title-head">Biggest Tech</span>{" "}
          Community
        </h1>

        <p className="hero-subtitle">
          Code smarter, not harder → with the right path and the right people.
        </p>
        

        <div className="hero-buttons">
          <button className="btn-primary">Start Learning</button>
          <button className="btn-secondary">Join DevBounty</button>
        </div>
      </div>

      {/* glowing code card */}
      <CodeCard />
    </section>
  );
}
