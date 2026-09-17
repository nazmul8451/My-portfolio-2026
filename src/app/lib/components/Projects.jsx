"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaExternalLinkAlt, FaApple, FaGooglePlay } from "react-icons/fa";
import project1 from '../../../assets/Cover.png'
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { projects } from "@/app/lib/data/projects";

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const [showToast, setShowToast] = useState(false);

    const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
    const displayProjects = featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 3);

    const handleLiveClick = (e, live) => {
        if (live === "#") {
            e.preventDefault();
            setShowToast(true);
            setTimeout(() => setShowToast(false), 5000); // 5 seconds duration
        }
    };

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(titleRef.current,
                { opacity: 0, y: -50 },
                {
                    opacity: 1, y: 0, duration: 1, ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%",
                    }
                }
            );

            gsap.fromTo(".project-card",
                { opacity: 0, y: 50 },
                {
                    opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 60%",
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={sectionRef} id="project" className="w-full relative py-16 sm:py-20 lg:py-32 overflow-hidden">
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">

                {/* Header Section */}
                <div ref={titleRef} className="text-center mb-10 sm:mb-12">
                    <h2 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold tracking-tight mb-3 sm:mb-4">
                        Project <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 filter drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">Showcase</span>
                    </h2>
                    <p className="text-gray-400 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
                        Exploring the intersection of design, code, and cosmic creativity through <span className="text-purple-300 font-medium">modern digital experiences</span>.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 animate-fade-in">
                    {displayProjects.map((p, i) => (
                        <div key={i} className="project-card group relative rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-purple-500/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(168,85,247,0.15)] flex flex-col h-full">

                            {/* Image Container with Overlay */}
                            <div className="relative h-[200px] sm:h-[225px] overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-t from-[#030014] via-transparent to-transparent z-10 opacity-60" />
                                <Image
                                    src={p.img || project1}
                                    alt={p.title}
                                    fill
                                    className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                                />
                                {/* Category Badge & Live Badge */}
                                <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
                                    <div className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-semibold text-purple-300">
                                        {p.category}
                                    </div>
                                    {(p.isLive || p.appStore || p.playStore) && (
                                        <div className="px-2.5 py-0.5 rounded-full bg-emerald-950/80 backdrop-blur-md border border-emerald-500/40 text-[10px] font-bold text-emerald-300 flex items-center gap-1.5 shadow-[0_0_12px_rgba(16,185,129,0.3)]">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                            Live
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-4 sm:p-5 flex flex-col flex-grow relative z-20">
                                <h3 className="text-lg sm:text-xl font-bold text-white mb-1.5 line-clamp-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 transition-all" title={p.title}>
                                    {p.title}
                                </h3>
                                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-2.5 line-clamp-2 flex-grow">
                                    {p.desc}
                                </p>

                                {/* Tech Stack (Compact chips) */}
                                <div className="flex flex-wrap items-center gap-1.5 mb-3">
                                    {p.tech.slice(0, 4).map((tech, t) => (
                                        <span key={t} className="px-2 py-0.5 rounded-md bg-white/5 text-[10px] font-medium uppercase tracking-wider text-gray-300 border border-white/5 group-hover:border-purple-500/30 transition-colors">
                                            {tech}
                                        </span>
                                    ))}
                                    {p.tech.length > 4 && (
                                        <span className="px-1.5 py-0.5 rounded-md bg-purple-950/40 text-[10px] font-medium text-purple-300 border border-purple-500/20">
                                            +{p.tech.length - 4}
                                        </span>
                                    )}
                                </div>

                                {/* Buttons */}
                                <div className="flex flex-col gap-2 mt-auto pt-2 border-t border-white/5">
                                    {p.appStore && p.playStore ? (
                                        <>
                                            <Link
                                                href={`/projects/${p.slug}`}
                                                className="w-full flex items-center justify-center gap-1.5 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/20 hover:border-purple-500/40 px-3 py-2 rounded-xl text-purple-300 hover:text-white font-semibold text-xs transition-all text-center min-h-[36px]"
                                            >
                                                View Details
                                            </Link>
                                            <div className="grid grid-cols-2 gap-2">
                                                <a
                                                    href={p.appStore}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center justify-center gap-1.5 bg-gradient-to-r from-gray-900 to-black hover:from-gray-800 hover:to-gray-700 border border-white/20 px-2 py-2 rounded-xl text-white font-semibold text-xs hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all active:scale-95 text-center group/btn min-h-[36px]"
                                                >
                                                    <FaApple className="text-sm group-hover/btn:scale-110 transition-transform" /> App Store
                                                </a>
                                                <a
                                                    href={p.playStore}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center justify-center gap-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 px-2 py-2 rounded-xl text-white font-semibold text-xs hover:shadow-lg hover:shadow-emerald-500/25 transition-all active:scale-95 text-center group/btn min-h-[36px]"
                                                >
                                                    <FaGooglePlay className="text-xs group-hover/btn:scale-110 transition-transform" /> Google Play
                                                </a>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="flex flex-wrap items-center gap-2">
                                            <Link
                                                href={`/projects/${p.slug}`}
                                                className="flex-1 min-w-[120px] flex items-center justify-center gap-1.5 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/20 hover:border-purple-500/40 px-3 py-2 rounded-xl text-purple-300 hover:text-white font-semibold text-xs transition-all text-center min-h-[36px]"
                                            >
                                                View Details
                                            </Link>
                                            {p.playStore && (
                                                <a
                                                    href={p.playStore}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex-1 min-w-[110px] flex items-center justify-center gap-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 px-3 py-2 rounded-xl text-white font-semibold text-xs hover:shadow-lg hover:shadow-emerald-500/25 transition-all active:scale-95 text-center group/btn min-h-[36px]"
                                                >
                                                    <FaGooglePlay className="text-xs group-hover/btn:scale-110 transition-transform" /> Google Play
                                                </a>
                                            )}
                                            {p.appStore && (
                                                <a
                                                    href={p.appStore}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex-1 min-w-[100px] flex items-center justify-center gap-1.5 bg-gradient-to-r from-gray-900 to-black hover:from-gray-800 hover:to-gray-700 border border-white/20 px-3 py-2 rounded-xl text-white font-semibold text-xs hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all active:scale-95 text-center group/btn min-h-[36px]"
                                                >
                                                    <FaApple className="text-sm group-hover/btn:scale-110 transition-transform" /> App Store
                                                </a>
                                            )}
                                            {(!p.appStore && !p.playStore) && (
                                                <a
                                                    href={p.live}
                                                    onClick={(e) => handleLiveClick(e, p.live)}
                                                    className="flex-1 min-w-[80px] flex items-center justify-center gap-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 px-3 py-2 rounded-xl text-white font-semibold text-xs hover:shadow-lg hover:shadow-purple-500/25 transition-all active:scale-95 text-center min-h-[36px]"
                                                >
                                                    <FaExternalLinkAlt className="text-xs" /> Live
                                                </a>
                                            )}
                                            {p.github && (
                                                <a 
                                                    href={p.github} 
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex-1 min-w-[80px] flex items-center justify-center gap-1.5 bg-white/5 border border-white/10 px-3 py-2 rounded-xl text-white font-semibold text-xs hover:bg-white/10 hover:border-white/20 transition-all active:scale-95 text-center min-h-[36px]"
                                                >
                                                    <FaGithub className="text-sm" /> Source
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Hover Glow Effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                        </div>
                    ))}
                </div>

                {/* See More Projects Button */}
                <div className="mt-12 sm:mt-16 text-center">
                    <Link
                        href="/projects"
                        className="inline-flex items-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-[#0a0213]/40 hover:bg-purple-500/10 border border-purple-500/30 hover:border-purple-400/70 text-purple-300 hover:text-white font-bold text-sm sm:text-base tracking-wide hover:shadow-[0_0_30px_rgba(168,85,247,0.25)] transition-all duration-300 active:scale-95 group relative overflow-hidden"
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            See More Projects
                            <span className="transform group-hover:translate-x-1 transition-transform duration-300">
                                ➔
                            </span>
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    </Link>
                </div>

                {/* Toast Notification */}
                <div className={`fixed bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 lg:left-auto lg:right-10 lg:translate-x-0 z-[100] transition-all duration-500 transform ${showToast ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}>
                    <div className="bg-[#030014]/90 backdrop-blur-xl border border-purple-500/30 px-4 sm:px-6 py-3.5 sm:py-4 rounded-2xl shadow-[0_0_50px_rgba(168,85,247,0.3)] flex items-center gap-3 sm:gap-5 w-[calc(100vw-32px)] max-w-md sm:w-auto">
                        <div className="relative flex-shrink-0">
                            <div className="absolute inset-0 bg-purple-500 blur-lg opacity-40 animate-pulse"></div>
                            <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center border border-white/20 shadow-inner">
                                <FaExternalLinkAlt className="text-white text-lg sm:text-xl" />
                            </div>
                        </div>
                        <div className="flex flex-col min-w-0 flex-1">
                            <h4 className="text-white font-bold text-sm sm:text-base tracking-tight truncate">Live on Play Store!</h4>
                            <p className="text-gray-400 text-xs mt-0.5 font-medium line-clamp-1">Check out TurfPlay — my own product! 🚀</p>
                        </div>
                        <button
                            onClick={() => setShowToast(false)}
                            className="ml-auto text-gray-500 hover:text-white transition-colors p-1"
                            aria-label="Close notification"
                        >
                            ✕
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Projects;
