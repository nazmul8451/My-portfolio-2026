"use client";
import Navbar from "./lib/components/Navbar";
import Hero from "./lib/components/Hero";
import MarqueeBand from "./lib/components/MarqueeBand";
import About from "./lib/components/About";
import Skill from "./lib/components/Skill";
import Experience from "./lib/components/Experience";
import MyProduct from "./lib/components/MyProduct";
import Projects from "./lib/components/Projects";
import Contact from "./lib/components/Contact";
import Footer from "./lib/components/Footer";

export default function Home() {
  return (
    <div className="bg-ink text-bone min-h-screen w-full max-w-full overflow-x-clip">
      <Navbar />
      <main>
        <div id="home">
          <Hero />
        </div>
        <MarqueeBand />
        <div id="about">
          <About />
        </div>
        <div id="skill">
          <Skill />
        </div>
        <div id="experience">
          <Experience />
        </div>
        <div id="project">
          <Projects />
        </div>
        <div id="my-product">
          <MyProduct />
        </div>
        <div id="contact">
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}
