import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Testimonials from "./components/Testimonials";
import FunFacts from "./components/FunFacts";
import Contact from "./components/Contact";
import ThemeToggle from "./components/ThemeToggle";

import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Navbar />
      <ThemeToggle
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <Hero />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <Testimonials />
      <FunFacts />
      <Contact />
    </div>
  );
}

export default App;