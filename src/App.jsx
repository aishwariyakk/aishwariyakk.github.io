import React, { useState, useEffect } from "react";
import { motion as Motion, useScroll, useSpring } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import FieldChronicle from "./components/FieldChronicle";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import ElectricBackground from "./components/ElectricBackground";
import ParallaxBackground from "./components/ParallaxBackground";
import CapabilityRibbon from "./components/CapabilityRibbon";
import CommandPalette from "./components/CommandPalette";
import "./App.css";

const App = () => {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="app-container">
      <Motion.div className="scroll-progress-bar" style={{ scaleX }} />
      <ParallaxBackground />
      <ElectricBackground />
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={(project) => setSelectedProject(project)}
      />
      <main style={{ position: "relative", zIndex: 1 }}>
        <Hero onOpenPalette={() => setPaletteOpen(true)} />
        <CapabilityRibbon />
        <About />
        <Experience />
        <FieldChronicle />
        <Skills />
        <Projects
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
        />
        <Education />
        <Contact />
      </main>
    </div>
  );
};

export default App;
