import { useEffect } from "react";
import Background from "./components/Background";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ScrollStory from "./components/ScrollStory";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import FocusFields from "./components/FocusFields";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { initStarfield } from "./legacy/starfield";
import { initMain } from "./legacy/main";

export default function App() {
  // Logika lama (tema, navbar, filter proyek, counter, dll.) dijalankan setelah DOM React siap.
  useEffect(() => {
    const stopStars = initStarfield();
    initMain();
    return stopStars;
  }, []);

  return (
    <>
      <Background />
      <Navbar />
      <main>
        <Hero />
        <ScrollStory />
        <About />
        <Skills />
        <Projects />
        <FocusFields />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
