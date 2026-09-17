"use client";
import React, { useContext, useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import logo from '../../../assets/Letter-R-Logo-Template-Design-icon-Graphics-9132151-1-1-580x387-removebg-preview.png'
import Image from "next/image";
import Link from "next/link";
import { context } from "@/context/ContextProvider";
import { motion, AnimatePresence } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useLenis } from "@studio-freight/react-lenis";

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();
    const router = useRouter();
    const isHome = pathname === "/";
    const lenis = useLenis();

    const ans = useContext(context);

    const handleNavClick = (e, targetHash) => {
        if (isHome) {
            e.preventDefault();
            const target = document.querySelector(targetHash);
            if (target) {
                if (lenis) {
                    lenis.scrollTo(target, { offset: -70, duration: 1.2 });
                } else {
                    target.scrollIntoView({ behavior: "smooth" });
                }
                window.history.pushState(null, "", targetHash);
            }
        } else {
            // When navigating from a subpage like /projects or /projects/[slug]
            e.preventDefault();
            router.push(`/${targetHash}`);
        }
        if (open) setOpen(false);
    };

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (open) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    return (
        <div className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? "bg-[#0a0213]/85 backdrop-blur-md border-b border-purple-500/15 shadow-lg" : "bg-transparent border-b border-transparent"}`}>
            <nav className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 py-3 sm:py-4 flex items-center justify-between relative">

                {/* Left: Logo */}
                <div className="text-2xl font-bold tracking-wide flex-shrink-0">
                    <Link href={isHome ? "#home" : "/"} onClick={(e) => handleNavClick(e, "#home")} aria-label="Home">
                        <Image src={logo} width={80} height={70} className="w-[50px] sm:w-[65px] object-contain hover:scale-105 transition-transform duration-300" alt="logo" priority></Image>
                    </Link>
                </div>

                {/* Center: Nav Links */}
                <ul className="hidden lg:flex items-center gap-4 xl:gap-7 text-xs xl:text-sm font-medium text-gray-300">
                    {["About", "Skill", "Experience", "Project", "Contact"].map((item) => {
                        const hash = `#${item.toLowerCase()}`;
                        return (
                            <Link 
                                key={item} 
                                href={isHome ? hash : `/${hash}`} 
                                onClick={(e) => handleNavClick(e, hash)}
                                className="hover:text-purple-400 duration-300 cursor-pointer transition-colors relative group py-1"
                            >
                                {item}
                                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
                            </Link>
                        );
                    })}

                    {/* Special Live Apps Link */}
                    <Link
                        href="/projects?filter=live"
                        onClick={() => {
                            if (open) setOpen(false);
                        }}
                        className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 duration-300 cursor-pointer transition-colors relative group font-semibold py-1"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_rgba(16,185,129,0.9)]"></span>
                        Live Apps
                        <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-emerald-400 transition-all duration-300 group-hover:w-full"></span>
                    </Link>

                    {/* Dedicated TurfPlay SaaS Link */}
                    <Link
                        href="/projects/turfplay-app"
                        onClick={() => {
                            if (open) setOpen(false);
                        }}
                        className="flex items-center gap-1.5 text-cyan-300 hover:text-white bg-cyan-950/40 hover:bg-cyan-900/50 border border-cyan-500/30 hover:border-cyan-400 px-2.5 py-1 xl:px-3 xl:py-1 rounded-full text-xs font-semibold transition-all duration-300 shadow-[0_0_12px_rgba(6,182,212,0.15)] hover:shadow-[0_0_18px_rgba(6,182,212,0.3)]"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_6px_rgba(6,182,212,0.9)]"></span>
                        TurfPlay <span className="text-[9px] xl:text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-200 font-mono font-bold">SaaS</span>
                    </Link>
                </ul>

                {/* Right: Resume Button */}
                <div className="hidden lg:flex items-center flex-shrink-0">
                    <a href="https://drive.google.com/file/d/1iLQRecmPLa1fkMA-yvWLWfM_p5E3CZ1u/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                        <button className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-5 py-2 xl:px-6 xl:py-2.5 rounded-full text-xs xl:text-sm font-medium shadow-[0_0_15px_rgba(147,51,234,0.3)] transform hover:scale-105 duration-300 transition-all border border-purple-400/20 cursor-pointer">
                            <FiDownload /> Resume
                        </button>
                    </a>
                </div>

                {/* Mobile Menu Toggle Button */}
                <button
                    type="button"
                    aria-label={open ? "Close menu" : "Open menu"}
                    className="lg:hidden text-xl cursor-pointer text-white p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center hover:bg-white/10 rounded-xl transition-colors"
                    onClick={() => setOpen(!open)}
                >
                    {open ? <FaTimes /> : <FaBars />}
                </button>

                {/* Mobile Menu Drawer */}
                <AnimatePresence>
                    {open && (
                        <motion.div
                            initial={{ opacity: 0, y: -15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            transition={{ duration: 0.25 }}
                            className="absolute top-[70px] sm:top-[80px] left-0 w-full bg-[#120624]/98 backdrop-blur-2xl flex flex-col items-center gap-5 py-8 px-6 lg:hidden shadow-2xl border-b border-purple-500/20 max-h-[calc(100dvh-75px)] overflow-y-auto"
                        >
                            {["About", "Skill", "Experience", "Project", "Contact"].map((item) => {
                                const hash = `#${item.toLowerCase()}`;
                                return (
                                    <Link 
                                        key={item} 
                                        href={isHome ? hash : `/${hash}`} 
                                        onClick={(e) => handleNavClick(e, hash)} 
                                        className="text-lg font-medium text-gray-200 hover:text-purple-400 duration-200 cursor-pointer py-2 px-4 w-full text-center rounded-lg hover:bg-white/5 transition-colors"
                                    >
                                        {item}
                                    </Link>
                                );
                            })}
                            {/* Special Live Apps Link */}
                            <Link
                                href="/projects?filter=live"
                                onClick={() => setOpen(false)}
                                className="flex items-center justify-center gap-2 text-base font-semibold text-emerald-400 hover:text-emerald-300 duration-200 cursor-pointer py-2 px-4 w-full rounded-lg hover:bg-emerald-950/30 transition-colors"
                            >
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                                Live Apps
                            </Link>
                            {/* Special TurfPlay SaaS Link */}
                            <Link
                                href="/projects/turfplay-app"
                                onClick={() => setOpen(false)}
                                className="flex items-center justify-center gap-2 text-base font-bold text-cyan-300 hover:text-cyan-200 duration-200 cursor-pointer py-2 px-4 w-full rounded-lg hover:bg-cyan-950/30 transition-colors"
                            >
                                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                                TurfPlay (SaaS)
                            </Link>
                            <div className="w-full pt-3 border-t border-white/10 flex justify-center">
                                <a href="https://drive.google.com/file/d/1iLQRecmPLa1fkMA-yvWLWfM_p5E3CZ1u/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="w-full max-w-xs">
                                    <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 py-3 rounded-full font-bold shadow-lg text-white text-sm transition-transform active:scale-95 cursor-pointer border border-purple-400/20">
                                        <FiDownload /> Download Resume
                                    </button>
                                </a>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </div>
    );
};

export default Navbar;
