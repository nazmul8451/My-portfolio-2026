"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

import Navbar from "./lib/components/Navbar";
import Hero from "./lib/components/Hero";
import About from "./lib/components/About";
import Skill from "./lib/components/Skill";
import Projects from "./lib/components/Projects";
import Experience from "./lib/components/Experience";
import MyProduct from "./lib/components/MyProduct";
import Contact from "./lib/components/Contact";
import Footer from "./lib/components/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  return (
    <div className="bg-[#0a0213] text-white min-h-screen w-full max-w-full overflow-x-hidden">
      <div className="sticky top-0 z-100">
        <Navbar />
      </div>
      <div id="home">
        <Hero />
      </div>
      <div className="mb-[40px]" id="about">
        <About />
      </div>
      <div className="mt-20 sm:mt-20" id="skill">
        <Skill />
      </div>
      <div id="experience">
        <Experience />
      </div>
      <div id="my-product">
        <MyProduct />
      </div>
      <div id="project">
        <Projects />
      </div>
      <div id="contact">
        <Contact />
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
}
