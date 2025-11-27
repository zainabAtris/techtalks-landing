"use client";

import { useEffect, useState } from "react";
import React from "react";
import "../styles/navbar.css";
import Image from "next/image";


export default function AtomNavbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    handleScroll(); // run once on mount
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`atom-navbar ${scrolled ? "scrolled" : ""}`}>
      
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

      

      <div className="atom-orbit-system">
        <div className="orbit orbit-1" />
        <div className="orbit orbit-2" />
        <div className="orbit orbit-3" />

        <div className="electron electron-1"></div>
        <div className="electron electron-2"></div>
        <div className="electron electron-3"></div>

        <div className="atom-center" />

        <nav className="atom-menu">
          <a className="atom-link atom-home">Home</a>
          <a className="atom-link atom-courses">Courses</a>
          <a className="atom-link atom-about">About</a>
          <a className="atom-link atom-champions">Champions</a>
          <a className="atom-link atom-devbounty">DevBounty</a>
        </nav>
      </div>

    </header>
  );
}
