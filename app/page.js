import HeroSection from "@/components/HeroSection";
import Navbar from "../components/Navbar";
import ConstellationSection from "@/components/ConstellationSection";
import HighlightsSection from "@/components/HighlightsSection";
import WhatIsTechTalks from "@/components/WhatIsTechTalks";
import WorkshopsSection from "@/components/WorkshopsSection";
import MissionSection from "@/components/MissionSection";
import TeamSection from "@/components/TeamSection";
import JoinTeamSection from "@/components/JoinTeamSection";
import CoursesSection from "@/components/CoursesSection";
import Footer from "@/components/Footer";

export const metadata = {
  title: "TechTalks — Developer Community",
  description:
    "Explore workshops, expert-led sessions, courses, and a thriving tech community. Learn, grow, and build your future.",
  openGraph: {
    title: "TechTalks — Developer Community",
    description:
      "Premium workshops, courses, and tech community for all developers.",
  },
};

export default function Home() {
  return (
    <main>
      
      <Navbar />
      <HeroSection />
      <ConstellationSection />
      <HighlightsSection />
      <WhatIsTechTalks />
      <WorkshopsSection />
      <MissionSection />
      <TeamSection />
      <JoinTeamSection />
      <CoursesSection />
      <Footer />
    </main>
  );
}
