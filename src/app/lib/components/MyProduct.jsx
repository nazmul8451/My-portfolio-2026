"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { FaGooglePlay, FaApple, FaArrowRight, FaMapMarkerAlt, FaLock, FaCreditCard, FaChartLine } from "react-icons/fa";
import turfplayCover from "../../../assets/Frame 9361 (1).png";

gsap.registerPlugin(ScrollTrigger);

const techStack = ["Flutter", "Dart", "GetX", "Firebase", "REST API", "Google Maps"];

const keyHighlights = [
    {
        icon: FaLock,
        title: "Real-Time Slot Locks",
        desc: "Optimistic UI locking algorithm ensuring zero double-bookings during peak hours."
    },
    {
        icon: FaMapMarkerAlt,
        title: "Geo-Radius Discovery",
        desc: "Interactive Google Maps radius search filtering by sport, ground type & amenities."
    },
    {
        icon: FaCreditCard,
        title: "Automated Invoicing",
        desc: "Instant digital payment checkout with QR pass generation and booking confirmations."
    },
    {
        icon: FaChartLine,
        title: "Venue Operations",
        desc: "Manager-side scheduling tools for walk-in management and daily revenue monitoring."
    }
];

export default function MyProduct() {
    const sectionRef = useRef(null);
    const badgeRef = useRef(null);
    const titleRef = useRef(null);
    const cardRef = useRef(null);
    const statsRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header animation
            gsap.fromTo([badgeRef.current, titleRef.current],
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%",
                        toggleActions: "play none none none"
                    }
                }
            );

            // Card animation
            gsap.fromTo(cardRef.current,
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.9,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: cardRef.current,
                        start: "top 85%",
                        toggleActions: "play none none none"
                    }
                }
            );

            // Stats row
            if (statsRef.current) {
                gsap.fromTo(statsRef.current.children,
                    { opacity: 0, y: 20 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.6,
                        stagger: 0.1,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: statsRef.current,
                            start: "top 90%",
                            toggleActions: "play none none none"
                        }
                    }
                );
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="my-product" className="w-full relative py-20 lg:py-28 overflow-hidden">

            {/* Subtle background mesh accent */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/3 left-1/4 w-[600px] h-[500px] bg-emerald-950/20 rounded-full blur-[160px]" />
                <div className="absolute bottom-10 right-1/4 w-[500px] h-[400px] bg-cyan-950/20 rounded-full blur-[140px]" />
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            </div>

            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">

                {/* Section Editorial Header */}
                <div className="max-w-3xl mb-10 sm:mb-12 lg:mb-16">
                    <div
                        ref={badgeRef}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 backdrop-blur-md mb-4"
                    >
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.9)]" />
                        <span className="text-emerald-300 text-xs font-bold uppercase tracking-wider">
                            My SaaS Product
                        </span>
                    </div>

                    <div ref={titleRef}>
                        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white mb-3 sm:mb-4 leading-[1.15]">
                            Solving real-world turf booking friction with{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
                                TurfPlay.
                            </span>
                        </h2>
                        <p className="text-gray-400 text-xs sm:text-sm lg:text-base leading-relaxed">
                            Conceived, architected, and built from scratch to eliminate double-booking chaos for venue owners while giving athletes instant, frictionless ground reservations.
                        </p>
                    </div>
                </div>

                {/* Main Showcase Bento Card */}
                <div
                    ref={cardRef}
                    className="relative rounded-3xl border border-white/10 bg-[#0d041a]/60 backdrop-blur-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition-all duration-500 hover:border-emerald-500/30"
                >
                    {/* Top ambient highlight gradient line */}
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-emerald-500/0 via-emerald-500/50 to-cyan-500/0" />

                    <div className="grid lg:grid-cols-12 gap-0">

                        {/* Left Column: Product Context & Highlights (7 Cols) */}
                        <div className="lg:col-span-7 p-4 sm:p-8 lg:p-12 flex flex-col justify-between">
                            <div>
                                {/* Status & Title */}
                                <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 mb-4">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <div className="px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                            Live on Google Play
                                        </div>
                                        <div className="px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                                            <FaApple className="text-xs" />
                                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                                            App Store in Review
                                        </div>
                                    </div>
                                    <span className="text-xs font-mono text-purple-300 bg-purple-950/40 px-2.5 py-1 rounded-md border border-purple-500/20 font-semibold">
                                        v2.0 Production
                                    </span>
                                </div>

                                <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white mb-2">
                                    TurfPlay — Sports Arena Booking Platform
                                </h3>
                                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-6">
                                    A dual-sided sports ecosystem: player-facing mobile application for on-demand slot discovery & checkout, coupled with automated venue scheduling backend.
                                </p>

                                {/* 2x2 Feature Grid */}
                                <div className="grid sm:grid-cols-2 gap-3.5 mb-6 sm:mb-8">
                                    {keyHighlights.map((item, idx) => (
                                        <div
                                            key={idx}
                                            className="p-3 sm:p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07] hover:border-emerald-500/30 transition-colors group"
                                        >
                                            <div className="flex items-center gap-2.5 mb-1.5">
                                                <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 text-xs group-hover:bg-emerald-500/20 transition-colors flex-shrink-0">
                                                    <item.icon />
                                                </div>
                                                <h4 className="text-xs font-bold text-white group-hover:text-emerald-300 transition-colors">
                                                    {item.title}
                                                </h4>
                                            </div>
                                            <p className="text-gray-400 text-[11px] leading-relaxed">
                                                {item.desc}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                {/* Tech Stack Tags */}
                                <div className="flex flex-wrap items-center gap-1.5 mb-6 sm:mb-8">
                                    <span className="text-xs text-gray-400 font-medium mr-1">Stack:</span>
                                    {techStack.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-medium text-gray-300"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/5">
                                <a
                                    href="https://play.google.com/store/apps/details?id=com.turfplay.app&hl=en"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 sm:flex-none justify-center flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-emerald-500/25 transition-all active:scale-95 text-center min-h-[44px]"
                                >
                                    <FaGooglePlay className="text-base flex-shrink-0" />
                                    <span>Download on Google Play</span>
                                </a>

                                <Link
                                    href="/projects/turfplay-app"
                                    className="flex-1 sm:flex-none justify-center flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-gray-200 hover:text-white font-semibold text-xs sm:text-sm transition-all active:scale-95 text-center min-h-[44px]"
                                >
                                    <span>View Architecture</span>
                                    <FaArrowRight className="text-xs text-emerald-400 flex-shrink-0" />
                                </Link>
                            </div>
                        </div>

                        {/* Right Column: High-Res Mockup Showcase (5 Cols) */}
                        <div className="lg:col-span-5 relative min-h-[300px] sm:min-h-[380px] lg:min-h-full bg-gradient-to-br from-emerald-950/30 via-black/40 to-transparent p-4 sm:p-6 lg:p-8 flex items-center justify-center border-t lg:border-t-0 lg:border-l border-white/10">
                            {/* Inner subtle glow */}
                            <div className="absolute inset-0 bg-emerald-500/5 pointer-events-none" />

                            <div className="relative w-full h-full min-h-[260px] flex items-center justify-center">
                                <Image
                                    src={turfplayCover}
                                    alt="TurfPlay SaaS Platform"
                                    className="object-contain max-h-[300px] sm:max-h-[380px] w-auto max-w-full rounded-2xl shadow-2xl border border-white/10 hover:scale-[1.02] transition-transform duration-500"
                                    priority
                                />
                            </div>

                            {/* Floating Architecture Badge */}
                            <div className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 max-w-[calc(100%-24px)] sm:max-w-none px-3 sm:px-3.5 py-2 rounded-xl bg-[#030014]/90 backdrop-blur-md border border-emerald-500/30 text-left shadow-xl flex items-center gap-2.5 sm:gap-3">
                                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping flex-shrink-0" />
                                <div>
                                    <p className="text-[10px] uppercase font-bold tracking-wider text-emerald-300">
                                        Multi-Venue Engine
                                    </p>
                                    <p className="text-[11px] text-gray-300 font-medium">
                                        Football • Cricket • Badminton
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Bottom 3-Column Engineering Impact Metrics */}
                <div
                    ref={statsRef}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6"
                >
                    <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-mono font-black text-lg">
                            0%
                        </div>
                        <div>
                            <p className="text-white text-xs font-bold mb-0.5">Zero Double-Bookings</p>
                            <p className="text-gray-400 text-[11px] leading-relaxed">
                                Optimistic concurrency locking during high-traffic match rushes.
                            </p>
                        </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-mono font-black text-lg">
                            100%
                        </div>
                        <div>
                            <p className="text-white text-xs font-bold mb-0.5">Solo Full-Cycle Engineering</p>
                            <p className="text-gray-400 text-[11px] leading-relaxed">
                                Product design in Figma, Flutter codebase, cloud setup & store launch.
                            </p>
                        </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 font-mono font-black text-lg">
                            3+
                        </div>
                        <div>
                            <p className="text-white text-xs font-bold mb-0.5">Supported Sports Arenas</p>
                            <p className="text-gray-400 text-[11px] leading-relaxed">
                                Football 5s/7s, Cricket turf pitches, Badminton courts & indoor arenas.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
