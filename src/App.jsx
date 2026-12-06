
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ScrollArtwork from "./components/ScrollArtwork";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import ProjectPage from "./pages/ProjectPage";
import SkillDock from "./components/SkillDock";
import SkillPage from "./pages/SkillPage";

// Dynamic Case Study Page
import CaseStudyPage from "./pages/CaseStudyPage";

// Project prototype pages
import VenexPrototypes from "./components/VenexPrototypes";
import YosemiteGoPrototypes from "./components/YosemiteGoPrototypes";

// Enable after creating the component
// import GardenCreameryPrototypes from "./components/GardenCreameryPrototypes";

// Home layout
function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <About />
      <Contact />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      {/* Background animation */}
      <ScrollArtwork />

      {/* Main navigation */}
      <div style={{ position: "relative", zIndex: 10002 }}>
        <Navbar />
      </div>

      {/* Main portfolio content */}
      <div
        className="portfolio-content"
        style={{ position: "relative", zIndex: 2 }}
      >
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Dynamic Case Study Viewer */}
          <Route
            path="/case-study/:slug"
            element={<CaseStudyPage />}
          />

          {/* VENEX Prototypes */}
          <Route
            path="/work/venex/prototypes"
            element={<VenexPrototypes />}
          />

          {/* Yosemite Go Prototypes */}
          <Route
            path="/work/yosemite-go/prototypes"
            element={<YosemiteGoPrototypes />}
          />

          {/* Garden Creamery Prototypes */}
          {/*
          <Route
            path="/work/garden-creamery/prototypes"
            element={<GardenCreameryPrototypes />}
          />
          */}

          {/* Project Pages */}
          <Route
            path="/work/:slug"
            element={<ProjectPage />}
          />

          {/* Skill Pages */}
          <Route
            path="/skills/:slug"
            element={<SkillPage />}
          />
        </Routes>
      </div>

      {/* Permanent floating skill navigation */}
      <SkillDock />
    </BrowserRouter>
  );
}

export default App;
