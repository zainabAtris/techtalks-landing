"use client";

import "../styles/courses.css";

const courses = [
  {
    id: 1,
    title: "Master Tailwind CSS",
    level: "Beginner → Advanced",
    description:"Master responsive design, utility-first workflows, and custom components with the latest version of Tailwind CSS.",
    lessons: "42 Lessons",
    duration: "12 Weeks",
    instructor: "Instructor1",
    badge: "Popular",
    image: "/tailwind.jpeg",
  },
  {
    id: 2,
    title: "Master Next.js 16",
    level: "Beginner → Intermediate",
    description :"Build powerful, modern web applications with Next.js. Learn server-side rendering, API routes, and deployment strategies.",
    lessons: "28 Lessons",
    duration: "8 Weeks",
    instructor: "Instructor2",
    badge: "New",
    image: "/next.png",
  },
];

export default function CoursesSection() {
  return (
    
    <section className="courses-section">
      {/* animated background */}
      <div className="hero-bg">
        <div className="wave wave1"></div>
        <div className="wave wave2"></div>
        <div className="wave wave3"></div>

        <div className="floating-sphere sphere1"></div>
        <div className="floating-sphere sphere2"></div>
        <div className="floating-sphere sphere3"></div>
      </div>
      {/* Meteors container */}
        <div className="meteors" aria-hidden="true">
          <span className="meteor" />
          <span className="meteor" />
          <span className="meteor" />
          <span className="meteor" />
          <span className="meteor" />
          <span className="meteor" />
        </div>
      <div className="courses-header fade-in-up">
        <h2 className="courses-title">
          All <span>TechTalks</span> Courses
        </h2>

        <p className="courses-subtitle">
          Curated courses for developers and tech enthusiasts, learn at your pace.
        </p>
      </div>

      {/* Search Bar */}
      <div className="courses-search-container fade-in-up">
        <input
          type="text"
          placeholder="Search courses, instructors, or topics..."
          className="courses-search"
        />
        <button className="courses-filter-btn">Filters</button>
      </div>

      {/* Results counter */}
      <p className="courses-count fade-in-up">{courses.length} courses found</p>

      {/* Grid */}
      <div className="courses-grid">
        {courses.map((c) => (
          <div key={c.id} className="course-card fade-in-up">
            <div className="course-img-wrapper">
              <img src={c.image} alt="" className="course-img" />
              <span className="course-badge">{c.badge}</span>
            </div>

            <div className="course-content">
              <h3 className="course-title">{c.title}</h3>
              <p className="course-meta">{c.level}</p>
              <p className="course-desc">{c.description}</p>

              <div className="course-info">
                <span>{c.lessons}</span>
                <span>{c.duration}</span>
              </div>

              <p className="course-instructor">Instructor: {c.instructor}</p>

              <button className="course-btn">View Course</button>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
