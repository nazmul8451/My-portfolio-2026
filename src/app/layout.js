"use client"
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "./lib/components/CustomCursor";
import CodeProtection from "./lib/components/CodeProtection";
import Preloader from "./lib/components/Preloader";
import { ReactLenis, useLenis } from "@studio-freight/react-lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

// ScrollManager to coordinate Lenis with Next.js route transitions and hash scrolling
const ScrollManager = () => {
  const pathname = usePathname();
  const lenis = useLenis();
  const isFirstMount = useRef(true);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      const timer = setTimeout(() => {
        if (lenis) {
          lenis.start();
          lenis.resize();
        }
        ScrollTrigger.refresh();
      }, 200);
      return () => clearTimeout(timer);
    }

    // On route change:
    const checkHashAndScroll = () => {
      const hash = typeof window !== "undefined" ? window.location.hash : "";
      if (hash) {
        const target = document.querySelector(hash);
        if (target && lenis) {
          lenis.scrollTo(target, { offset: -70, duration: 1.2 });
          return true;
        }
      }
      return false;
    };

    if (lenis) {
      lenis.start();
      lenis.resize();

      const didScroll = checkHashAndScroll();
      if (!didScroll && (!window.location.hash || window.location.hash === "#home")) {
        lenis.scrollTo(0, { immediate: true });
      }
    }

    const timer = setTimeout(() => {
      checkHashAndScroll();
      ScrollTrigger.refresh();
    }, 150);
    return () => clearTimeout(timer);
  }, [pathname, lenis]);

  // Handle in-page hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash && lenis) {
        const target = document.querySelector(hash);
        if (target) {
          lenis.scrollTo(target, { offset: -70, duration: 1.2 });
        }
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [lenis]);

  return null;
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${instrument.variable} ${jetbrains.variable}`}>
      <head>
        <title>Nazmul Islam Rimon — Flutter Developer</title>
        <meta name="description" content="Nazmul Islam Rimon is a Flutter developer from Dhaka building fast, beautiful cross-platform apps — live on Google Play and the App Store." />
        <meta name="theme-color" content="#0c0b0a" />
        <meta property="og:title" content="Nazmul Islam Rimon — Flutter Developer" />
        <meta property="og:description" content="Cross-platform mobile apps, crafted with obsession. TurfPlay, Djarna, Gathering and more." />
      </head>
      <body className="antialiased font-sans bg-ink text-bone select-none">
        <ReactLenis root options={{ lerp: 0.09 }}>
          <ScrollManager />
          <CodeProtection />
          <Preloader />
          <CustomCursor />
          <div className="grain" aria-hidden />
          {children}
        </ReactLenis>
      </body>
    </html>
  );
}
