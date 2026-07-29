"use client";
import React, { useContext, useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import logo from '../../../assets/Letter-R-Logo-Template-Design-icon-Graphics-9132151-1-1-580x387-removebg-preview.png'
import Image from "next/image";
import Link from "next/link";
import { context } from "@/context/ContextProvider";
import { motion, AnimatePresence } from "motion/react";
import { usePathname } from "next/navigation";

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();
    const isHome = pathname === "/";

    const ans = useContext(context)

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
            <nav className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 flex items-center justify-between relative">

                {/* Left: Logo */}
                <div className="text-2xl font-bold tracking-wide">
                    <Link href={isHome ? "#home" : "/"}>
                        <Image src={logo} width={80} height={70} className="w-[60px] sm:w-[70px] object-contain hover:scale-105 transition-transform duration-300" alt="logo"></Image>
                    </Link>
                </div>

                {/* Center: Nav Links — absolutely centered */}
                <ul className="hidden md:flex items-center gap-7 text-base font-medium text-gray-300 absolute left-1/2 -translate-x-1/2">
                    {["About", "Skill", "Experience", "Project", "Contact"].map((item) => (
                        <Link 
                            key={item} 
                            href={isHome ? `#${item.toLowerCase()}` : `/#${item.toLowerCase()}`} 
                            className="hover:text-purple-400 duration-300 cursor-pointer transition-colors relative group"
                        >
                            {item}
                            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                    ))}

                    {/* Special My Product Link */}
                    <Link
                        href={isHome ? "#my-product" : "/#my-product"}
                        className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 duration-300 cursor-pointer transition-colors relative group text-sm font-bold tracking-wide"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_rgba(16,185,129,0.9)]"></span>
                        TurfPlay
                        <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-emerald-400 transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                </ul>

                {/* Right: Resume Button */}
                <div className="hidden md:flex items-center">
                    <a href="https://drive.google.com/file/d/1tSDtNTtiAnwEgDxgW8qF3zcd5MqueDav/view?usp=sharing" target="_blank">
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
                            {["About", "Skill", "Experience", "Project", "Contact"].map((item) => (
                                <Link 
                                    key={item} 
                                    href={isHome ? `#${item.toLowerCase()}` : `/#${item.toLowerCase()}`} 
                                    onClick={() => setOpen(false)} 
                                    className="text-xl font-medium text-gray-200 hover:text-purple-400 duration-200 cursor-pointer"
                                >
                                    {item}
                                </Link>
                            ))}
                            {/* Special My Product Link */}
                            <Link
                                href={isHome ? "#my-product" : "/#my-product"}
                                onClick={() => setOpen(false)}
                                className="flex items-center gap-2 text-lg font-bold text-emerald-400 hover:text-emerald-300 duration-200 cursor-pointer"
                            >
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                                TurfPlay — Live
                            </Link>
                            <a href="https://drive.google.com/file/d/1tSDtNTtiAnwEgDxgW8qF3zcd5MqueDav/view?usp=sharing" target="_blank" className="w-full flex justify-center">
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
