import React, { useMemo, Suspense } from "react";
import Navbar from "./components/NavBar.jsx";
import Home from "./components/Home.jsx";
const About = React.lazy(() => import("./components/About.jsx"));
const Project = React.lazy(() => import("./components/Project.jsx"));
const Contact = React.lazy(() => import("./components/Contact.jsx"));

const App = () => {
  // Clean, smooth bubbles (same count but better look)
  const bubbles = useMemo(() => {
    return [...Array(14)].map((_, i) => {
      const size = 50 + Math.random() * 60; // slightly bigger & softer
      const duration = 10 + Math.random() * 10; // smoother slower animation
      const delay = Math.random() * 10;
      const drift = Math.random() > 0.5 ? 150 : -150;
      const left = Math.random() * 100;

      return { id: i, size, duration, delay, drift, left };
    });
  }, []);

  // Smooth scroll
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <>
      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10 overflow-hidden bg-[#020014] min-h-screen">
        {/* FLOATING BUBBLES */}
        <div className="absolute inset-0 pointer-events-none">
          {bubbles.map((bubble) => (
            <div
              key={bubble.id}
              className="absolute rounded-full backdrop-blur-sm"
              style={{
                width: `${bubble.size}px`,
                height: `${bubble.size}px`,
                left: `${bubble.left}%`,
                bottom: `-140px`,
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                boxShadow: "0 0 25px rgba(255, 255, 255, 0.08)",
                animation: `floatUp ${bubble.duration}s ease-in infinite`,
                animationDelay: `${bubble.delay}s`,
                "--drift": `${bubble.drift}px`,
              }}
            />
          ))}
        </div>

        {/* CENTER LIGHT GLOW */}
        <div className="absolute top-1/2 left-1/2 w-[550px] h-[550px] -translate-x-1/2 -translate-y-1/2 bg-indigo-900/20 blur-3xl rounded-full" />
      </div>

      {/* ANIMATION */}
      <style jsx>{`
        @keyframes floatUp {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          15% {
            opacity: 0.45;
          }
          85% {
            opacity: 0.25;
          }
          100% {
            transform: translateY(-110vh) translateX(var(--drift, 120px));
            opacity: 0;
          }
        }
      `}</style>

      {/* MAIN CONTENT */}
      <div className="relative min-h-screen">
        <Navbar scrollToSection={scrollToSection} />

        <section id="home">
          <Home />
        </section>

        <Suspense fallback={<div className="min-h-screen bg-[#010011]" />}>
          <section id="about">
            <About />
          </section>
        </Suspense>

        <Suspense fallback={<div className="min-h-screen bg-[#010011]" />}>
          <section id="projects">
            <Project />
          </section>
        </Suspense>

        <Suspense fallback={<div className="min-h-screen bg-[#010011]" />}>
          <section id="contact">
            <Contact />
          </section>
        </Suspense>
      </div>
    </>
  );
};

export default App;
