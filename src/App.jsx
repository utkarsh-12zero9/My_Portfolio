import Hero from "./Components/Hero";
import Header from "./Layout/Header";
import About from "./Components/About";
import Projects from "./Components/Projects";
import Internships from "./Components/Internships";
import Contact from "./Components/Contact";
import Footer from "./Layout/Footer";
import Resume from "./Components/Resume";
import CustomCursor from "./Components/CustomCursor";
import { useEffect, useState } from "react";
import DSAStats from "./Components/DSAStats";
import GithubStats from "./Components/GithubStats";
import Journey from "./Components/Journey";

const SectionDivider = () => (
  <div className="relative py-7 overflow-hidden pointer-events-none z-10">
    <div className="max-w-6xl mx-auto px-8">
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-theme-accent/60 to-transparent relative shadow-[0_0_12px_var(--accent-glow-lg)]">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-theme-text/25 to-transparent blur-[2px]" />
      </div>
    </div>
  </div>
);

const App = () => {
  const [loading, setLoading] = useState(true);
  const [codolioData, setCodolioData] = useState(null);
  const [statsError, setStatsError] = useState(null);
  const githubUsername = "utkarsh-12zero9";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`https://api.codolio.com/profile?userKey=${githubUsername}`);
        const data = await response.json();
        if (data.status.success) {
          setCodolioData(data.data);
        } else {
          setStatsError("Profile data not available");
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setStatsError("Metrics sync failed");
      }
    };

    fetchData();
    setTimeout(() => setLoading(false), 900);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-theme-bg">
        <div className="relative">
          {/* Container */}
          <div className="border-2 border-theme-text/25 rounded-xl px-12 py-6 overflow-hidden relative shadow-[0_0_30px_var(--accent-glow-sm)]">
            {/* Animated fill */}
            <div className="absolute inset-0 bg-theme-accent origin-left animate-pulse" style={{
              animation: 'fillLeftToRight 2s ease-in-out infinite',
              transformOrigin: 'left'
            }}></div>
            {/* Text */}
            <div className="relative z-10 text-theme-text font-bold text-2xl tracking-wide">Utkarsh</div>
          </div>
          {/* CSS Animation */}
          <style jsx>{`
            @keyframes fillLeftToRight {
              0% { transform: scaleX(0); }
              50% { transform: scaleX(1); }
              100% { transform: scaleX(0); }
            }
          `}</style>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-theme-bg text-theme-text selection:bg-theme-accent selection:text-theme-text">
      <CustomCursor />
      <div className="tech-font">
        <Header />
      </div>
      <Hero />
      <div className="tech-font">
        <SectionDivider />
        <About />
        <SectionDivider />
        <Internships />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <section id="dsa" className="py-16 relative z-10">
          <div className="container mx-auto px-6 lg:px-12">
            <DSAStats codolioData={codolioData} />
          </div>
        </section>
        <SectionDivider />
        <section id="github" className="py-16 relative z-10">
          <div className="container mx-auto px-6 lg:px-12">
            <GithubStats username={githubUsername} />
          </div>
        </section>
        <SectionDivider />
        <Journey />
        <SectionDivider />
        <Resume />
        <SectionDivider />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default App;