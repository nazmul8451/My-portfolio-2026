"use client"
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Geist, Geist_Mono, Preahvihear } from "next/font/google";
import "./globals.css";
import { ContextProvider } from "@/context/ContextProvider";
import CustomCursor from "./lib/components/CustomCursor";
import CodeProtection from "./lib/components/CodeProtection";
import { ReactLenis, useLenis } from "@studio-freight/react-lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const preahvihear = Preahvihear({
  subsets: ["latin"],
  weight: "400",
  style: "normal",
  variable: "--font-preahvihear",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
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
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${preahvihear.variable}`}>
      <body className="antialiased font-sans bg-[#0a0213] text-gray-100 selection:bg-purple-500/30 selection:text-purple-200 select-none">
        <ReactLenis root>
          <ScrollManager />
          <CodeProtection />
          <ContextProvider>
            <CustomCursor />
            {children}
          </ContextProvider>
        </ReactLenis>
      </body>
    </html>
  );
}
