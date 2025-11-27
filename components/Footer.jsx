"use client";
import "../styles/footer.css";
import Image from "next/image";
import { FaInstagram, FaLinkedin , FaMale } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer-section">

      <div className="footer-inner">
        <div className="footer-brand">
          <div className="atom-logo">
            <span className="atom-logo-icon">
              <Image
                src="/image.png"
                alt="photo"
                width={30}
                height={30}
                className="logo-img"
              />
            </span>
            <span className="atom-logo-text">TechTalks</span>
          </div>
          <p>We've been stuck too. That's why we built this.</p>
        </div>

        <div className="footer-links">
          <div className="link-group">
            <h4>Explore</h4>
            <ul>
              <li>Courses</li>
              <li>Champions</li>
              <li>Internship</li>
              <li>Card Game</li>
            </ul>
          </div>

          <div className="link-group">
            <h4>Company</h4>
            <ul>
              <li>About TechTalks</li>
              <li>Contact</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>

          <div className="link-group">
            <h4>Connect</h4>
            <p>Follow us and stay connected with the TechTalks community.</p>
            <div className="footer-socials">
              <a href="https://instagram.com" target="_blank"><FaInstagram /></a>
              <a href="https://linkedin.com" target="_blank"><FaLinkedin /></a>
              <a href="https://mail.com" target="_blank"><FaMale /></a>
            </div>

          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 TechTalks. All rights reserved.</p>
          <div className="footer-bottom-links">
            <span>Terms & Privacy</span>
            <span>Contact</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
