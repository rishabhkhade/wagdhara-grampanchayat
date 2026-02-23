import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Committee from "./components/Committee";
import Gallery from "./components/Gallery";
import LogoSection from "./components/LogoSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import "./App.scss";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Committee />
        <Gallery />
        <LogoSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App
