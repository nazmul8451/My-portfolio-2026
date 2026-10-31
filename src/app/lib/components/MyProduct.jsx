"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { FaGooglePlay } from "react-icons/fa";
import { projects } from "../data/projects";
import Magnetic from "./Magnetic";

gsap.registerPlugin(ScrollTrigger);

const turfplay = projects.find((p) => p.slug === "turfplay-app");

const highlights = [
    ["0", "Double-bookings", "Optimistic slot locks"],
    ["3+", "Sports supported", "Football · Cricket · Badminton"],
    ["1", "Engineer", "Solo, full-cycle build"],
];

// Flagship product spotlight — a full-bleed green "launch poster" for TurfPlay.
const MyProduct = () => {
    const ref = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".tp-card",
                { clipPath: "inset(12% 8% 12% 8% round 48px)" },
                {
                    clipPath: "inset(0% 0% 0% 0% round 32px)",
                    ease: "none",
                    scrollTrigger: { trigger: ref.current, start: "top 90%", end: "top 20%", scrub: true },
                }
            );
            gsap.fromTo(
                ".tp-cover",
                { yPercent: 8, rotate: 4 },
                {
                    yPercent: -8,
                    rotate: -2,
                    ease: "none",
                    scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
                }
            );
            gsap.from(".tp-in", {
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.08,
                ease: "expo.out",
                scrollTrigger: { trigger: ".tp-card", start: "top 60%" },
            });
        }, ref);
        return () => ctx.revert();
    }, []);

    if (!turfplay) return null;

    return (
        <section ref={ref} className="relative px-2 sm:px-4 py-16 sm:py-24">
            <div className="tp-card relative overflow-hidden rounded-[32px] bg-[#0f2a18] text-bone">
                {/* Pitch lines */}
                <div className="absolute inset-0 pointer-events-none opacity-[0.12]">
                    <div className="absolute inset-6 sm:inset-10 border-2 border-white rounded-2xl" />
                    <div className="absolute top-6 bottom-6 sm:top-10 sm:bottom-10 left-1/2 w-0.5 bg-white" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full border-2 border-white" />
                </div>
                <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-emerald-400/20 blur-[140px]" />

                <div className="relative max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 px-6 sm:px-12 lg:px-16 py-14 sm:py-20 lg:py-24">
                    <div className="lg:col-span-6 flex flex-col justify-between gap-12">
                        <div>
                            <div className="tp-in flex flex-wrap items-center gap-3 label">
                                <span className="rounded-full bg-emerald-400 text-[#0f2a18] px-3 py-1 font-bold">My SaaS product</span>
                                <span className="text-emerald-200/70">Live on Google Play</span>
                            </div>
                            <h2 className="tp-in display uppercase text-[18vw] sm:text-[8rem] lg:text-[9.5rem] mt-8 text-white">
                                Turf<span className="text-emerald-400">Play</span>
                            </h2>
                            <p className="tp-in serif text-3xl sm:text-4xl text-emerald-100 mt-2">Book your turf. Play your game.</p>
                            <p className="tp-in mt-6 max-w-lg text-emerald-50/70 leading-relaxed">
                                Conceived, architected and built solo — real-time turf booking for players, and an automated slot &amp; revenue engine for venue owners.
                            </p>
                        </div>

                        <div className="tp-in grid grid-cols-3 gap-px bg-white/10 rounded-2xl overflow-hidden">
                            {highlights.map(([n, t, s]) => (
                                <div key={t} className="bg-[#0f2a18] p-4 sm:p-5">
                                    <div className="display text-5xl text-emerald-400">{n}</div>
                                    <div className="mt-2 text-sm font-semibold">{t}</div>
                                    <div className="text-xs text-emerald-50/50 mt-0.5">{s}</div>
                                </div>
                            ))}
                        </div>

                        <div className="tp-in flex flex-wrap gap-3">
                            <Magnetic>
                                <a
                                    href={turfplay.playStore}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-3 rounded-full bg-white text-[#0f2a18] px-6 py-3.5 font-semibold hover:bg-emerald-300 transition-colors"
                                >
                                    <FaGooglePlay /> Get it on Google Play
                                </a>
                            </Magnetic>
                            <Magnetic>
                                <Link
                                    href="/projects/turfplay-app"
                                    className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 font-semibold hover:border-white transition-colors"
                                >
                                    Case study ↗
                                </Link>
                            </Magnetic>
                        </div>
                    </div>

                    <div className="lg:col-span-6 flex items-center justify-center">
                        <Link href="/projects/turfplay-app" data-cursor="Case study" className="tp-cover relative block w-full max-w-[720px] aspect-[3/2] rounded-3xl overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.5)] ring-1 ring-white/20">
                            <Image src={turfplay.img} alt="TurfPlay app cover" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                        </Link>
                    </div>
                </div>

                {/* Ticker */}
                <div className="relative border-t border-white/10 overflow-hidden py-4">
                    <div className="marquee-track" style={{ "--marquee-speed": "40s" }}>
                        {[0, 1].map((c) => (
                            <div key={c} className="flex shrink-0" aria-hidden={c === 1}>
                                {turfplay.tech.map((t) => (
                                    <span key={t} className="label text-emerald-100/60 px-6 whitespace-nowrap">
                                        {t} <span className="text-emerald-400 ml-6">●</span>
                                    </span>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MyProduct;
