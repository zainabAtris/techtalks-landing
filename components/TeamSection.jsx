"use client";

import "../styles/team.css";

export default function TeamSection() {
  const team = [
    {
      name: "Khaled Frayji",
      role: "Founder & CEO",
      image: "/Khaled.jpeg",
      linkedin: "https://www.linkedin.com/in/khaledfrayji/"
    },
    {
      name: "Mustafa Elmheimid",
      role: "Co-Founder",
      image: "/Mostafa.jpeg",
      linkedin: "https://www.linkedin.com/in/mustafa-almheimid/"
    },
    {
      name: "Kinda Halaby",
      role: "Graphic Designer",
      image: "/Kinda.jpeg",
      linkedin: "https://www.linkedin.com/in/kinda-halaby-25751a329/"
    },
    {
      name: "Hussein Mansour",
      role: "IT & System Engineer",
      image: "/Hussein.jpeg",
      linkedin: "https://www.linkedin.com/in/hussein-mansour0/"
    },
    {
      name: "Qusai Okla",
      role: "Cybersecurity Specialist",
      image: "/Qusai.jpeg",
      linkedin: "https://www.linkedin.com/in/qusai-okla-02589b263/"
    }
  ];

  return (
    <section className="team-section">
      <div className="team-inner">
        {/* Meteors container */}
        <div className="meteors" aria-hidden="true">
          <span className="meteor" />
          <span className="meteor" />
          <span className="meteor" />
          <span className="meteor" />
          <span className="meteor" />
          <span className="meteor" />
        </div>

        <h2 className="team-title">
          Meet Our <span>Team</span>
        </h2>

        <p className="team-subtitle">
          The passionate individuals behind TechTalks, dedicated to transforming tech education in Lebanon.
        </p>

        <div className="team-grid">
          {team.map((member, i) => (
            <div key={i} className="team-card fade-in-team">

              <div className="team-img-wrapper">
                <img src={member.image} alt={member.name} className="team-img" />
                <a href={member.linkedin} className="linkedin-btn">in</a>
              </div>

              <h3 className="team-name">{member.name}</h3>
              <p className="team-role">{member.role}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
