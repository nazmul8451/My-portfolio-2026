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

    return (
        <div className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? "bg-[#0a0213]/80 backdrop-blur-md border-b border-purple-500/10 shadow-lg" : "bg-transparent border-b border-transparent"}`}>
            <nav className="max-w-[1600px] mx-auto px-6 lg:px-12 py-4 flex items-center justify-between relative">

                {/* Left: Logo */}
                <div className="text-2xl font-bold tracking-wide">
                    <Link href={isHome ? "#home" : "/"} onClick={(e) => handleNavClick(e, "#home")}>
                        <Image src={logo} width={80} height={70} className="w-[60px] sm:w-[70px] object-contain hover:scale-105 transition-transform duration-300" alt="logo"></Image>
                    </Link>
                </div>

                {/* Center: Nav Links — absolutely centered */}
                <ul className="hidden md:flex items-center gap-6 lg:gap-8 text-sm lg:text-base font-medium text-gray-300 absolute left-1/2 -translate-x-1/2">
                    {["About", "Skill", "Experience", "Project", "Contact"].map((item) => {
                        const hash = `#${item.toLowerCase()}`;
                        return (
                            <Link 
                                key={item} 
                                href={isHome ? hash : `/${hash}`} 
                                onClick={(e) => handleNavClick(e, hash)}
                                className="hover:text-purple-400 duration-300 cursor-pointer transition-colors relative group"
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
                        className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 duration-300 cursor-pointer transition-colors relative group font-semibold"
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
                        className="flex items-center gap-1.5 text-cyan-300 hover:text-white bg-cyan-950/40 hover:bg-cyan-900/50 border border-cyan-500/30 hover:border-cyan-400 px-3 py-1 rounded-full text-xs lg:text-sm font-semibold transition-all duration-300 shadow-[0_0_12px_rgba(6,182,212,0.15)] hover:shadow-[0_0_18px_rgba(6,182,212,0.3)]"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_6px_rgba(6,182,212,0.9)]"></span>
                        TurfPlay <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-200 font-mono font-bold">SaaS</span>
                    </Link>
                </ul>

                {/* Right: Resume Button */}
                <div className="hidden md:flex items-center">
                    <a href="https://drive.google.com/file/d/1iLQRecmPLa1fkMA-yvWLWfM_p5E3CZ1u/view?usp=sharing" target="_blank">
                        <button className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-6 py-2.5 rounded-full shadow-[0_0_15px_rgba(147,51,234,0.3)] transform hover:scale-105 duration-300 transition-all border border-purple-400/20">
                            <FiDownload /> Resume
                        </button>
                    </a>
                </div>


                <div
                    className="md:hidden text-2xl cursor-pointer text-white p-2 hover:bg-white/10 rounded-full transition-colors"
                    onClick={() => setOpen(!open)}
                >
                    {open ? <FaTimes /> : <FaBars />}
                </div>

                <AnimatePresence>
                    {open && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="absolute top-[80px] left-0 w-full bg-[#1A0B2E]/95 backdrop-blur-xl flex flex-col items-center gap-8 py-10 md:hidden shadow-2xl border-b border-white/10"
                        >
                            {["About", "Skill", "Experience", "Project", "Contact"].map((item) => {
                                const hash = `#${item.toLowerCase()}`;
                                return (
                                    <Link 
                                        key={item} 
                                        href={isHome ? hash : `/${hash}`} 
                                        onClick={(e) => handleNavClick(e, hash)} 
                                        className="text-xl font-medium text-gray-200 hover:text-purple-400 duration-200 cursor-pointer"
                                    >
                                        {item}
                                    </Link>
                                );
                            })}
                            {/* Special Live Apps Link */}
                            <Link
                                href="/projects?filter=live"
                                onClick={() => setOpen(false)}
                                className="flex items-center gap-2 text-lg font-semibold text-emerald-400 hover:text-emerald-300 duration-200 cursor-pointer"
                            >
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                                Live Apps
                            </Link>
                            {/* Special TurfPlay SaaS Link */}
                            <Link
                                href="/projects/turfplay-app"
                                onClick={() => setOpen(false)}
                                className="flex items-center gap-2 text-lg font-bold text-cyan-300 hover:text-cyan-200 duration-200 cursor-pointer"
                            >
                                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                                TurfPlay (SaaS)
                            </Link>
                            <a href="https://drive.google.com/file/d/1iLQRecmPLa1fkMA-yvWLWfM_p5E3CZ1u/view?usp=sharing" target="_blank" className="w-full flex justify-center">
                                <button className="flex items-center gap-2 bg-purple-600 px-8 py-3 rounded-full font-bold shadow-lg text-white">
                                    <FiDownload /> Download Resume
                                </button>
                            </a>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </div>
    );
};

export default Navbar;
