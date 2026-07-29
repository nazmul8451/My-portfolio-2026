"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { FaGooglePlay, FaRocket, FaCalendarAlt, FaMapMarkerAlt, FaCreditCard, FaStar } from "react-icons/fa";
import { MdSportsSoccer } from "react-icons/md";
import turfplayCover from "../../../assets/turfplay_cover.png";

gsap.registerPlugin(ScrollTrigger);

const techStack = ["Flutter", "Dart", "REST API", "GetX", "Firebase", "Payment Gateway"];

const features = [
    { icon: FaCalendarAlt, label: "Smart Booking", desc: "Real-time slot booking with instant confirmation" },
    { icon: FaMapMarkerAlt, label: "Nearby Turfs", desc: "Geo-location based turf discovery near you" },
    { icon: FaCreditCard, label: "Easy Payments", desc: "Secure in-app payments and booking history" },
    { icon: MdSportsSoccer, label: "Multi-Sport", desc: "Football, cricket, badminton and more" },
];

export default function MyProduct() {
    const sectionRef = useRef(null);
    const cardRef = useRef(null);
    const badgeRef = useRef(null);
    const contentRef = useRef(null);
    const imageRef = useRef(null);
    const featuresRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Badge pop-in
            gsap.fromTo(badgeRef.current,
                { opacity: 0, scale: 0.7, y: -20 },
                {
                    opacity: 1, scale: 1, y: 0, duration: 0.7, ease: "back.out(1.7)",
                    scrollTrigger: { trigger: sectionRef.current, start: "top 80%" }
                }
            );

            // Content slide in
            gsap.fromTo(contentRef.current,
                { opacity: 0, x: -60 },
                {
                    opacity: 1, x: 0, duration: 1, ease: "power3.out",
                    scrollTrigger: { trigger: sectionRef.current, start: "top 70%" }
                }
            );

            // Image slide in
            gsap.fromTo(imageRef.current,
                { opacity: 0, x: 60, scale: 0.95 },
                {
                    opacity: 1, x: 0, scale: 1, duration: 1, ease: "power3.out",
                    scrollTrigger: { trigger: sectionRef.current, start: "top 70%" }
                }
            );

            // Features stagger
            gsap.fromTo(featuresRef.current,
                { opacity: 0, y: 30 },
                {
                    opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: "power2.out",
                    scrollTrigger: { trigger: sectionRef.current, start: "top 55%" }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={sectionRef} id="my-product" className="w-full relative py-20 lg:py-32 overflow-hidden">

            {/* Background ambient glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-emerald-900/15 rounded-full blur-[140px]" />
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-900/20 rounded-full blur-[100px]" />
                {/* Horizontal divider lines */}
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
            </div>

            <div className="max-w-[1600px] mx-auto px-6 lg:px-12 relative z-10">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <div
                        ref={badgeRef}
                        className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-900/30 border border-emerald-500/40 backdrop-blur-sm mb-6 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                    >
                        <FaRocket className="text-emerald-400 text-sm animate-bounce" />
                        <span className="text-emerald-300 text-sm font-semibold tracking-wider uppercase">My Own Product — Live on Play Store</span>
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                    </div>

                    <h2 className="text-4xl lg:text-6xl font-extrabold tracking-tight mb-4">
                        Built &{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 filter drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]">
                            Launched
                        </span>{" "}
                        It Myself
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Not just a portfolio piece — a{" "}
                        <span className="text-emerald-300 font-medium">real product</span> I conceived, designed, developed, and shipped to the Play Store solo.
                    </p>
                </div>

                {/* Main Product Card */}
                <div
                    ref={cardRef}
                    className="relative rounded-[40px] border border-white/10 bg-white/[0.03] backdrop-blur-xl overflow-hidden hover:border-emerald-500/30 transition-all duration-700 hover:shadow-[0_0_80px_rgba(16,185,129,0.1)]"
                >
                    {/* Inner gradient border shimmer */}
                    <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-emerald-500/5 via-transparent to-cyan-500/5 pointer-events-none" />

                    <div className="grid lg:grid-cols-2 gap-0 min-h-[520px]">

                        {/* Left: Content */}
                        <div ref={contentRef} className="p-10 lg:p-14 flex flex-col justify-center relative">

                            {/* Live Badge */}
                            <div className="flex items-center gap-3 mb-8">
                                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30">
                                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_rgba(16,185,129,0.9)]" />
                                    <span className="text-emerald-300 text-xs font-bold tracking-wider uppercase">Live</span>
                                </div>
                                <div className="flex items-center gap-1 text-yellow-400 text-xs">
                                    {[...Array(5)].map((_, i) => (
                                        <FaStar key={i} className="text-yellow-400" />
                                    ))}
                                    <span className="text-gray-400 ml-1">on Play Store</span>
                                </div>
                            </div>

                            {/* Title */}
                            <h3 className="text-5xl lg:text-6xl font-black text-white mb-4 leading-none tracking-tight">
                                Turf
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                                    Play
                                </span>
                            </h3>

                            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400/70 mb-5">
                                Sports Turf Booking Platform
                            </p>

                            <p className="text-gray-400 text-base leading-relaxed mb-8 max-w-lg">
                                A complete end-to-end sports turf booking solution. Users can discover nearby turfs, check real-time availability, and book slots instantly — all from one app. Built solo from idea to Play Store launch.
                            </p>

                            {/* Tech Stack */}
                            <div className="flex flex-wrap gap-2 mb-10">
                                {techStack.map((tech, i) => (
                                    <span
                                        key={i}
                                        className="px-3 py-1.5 rounded-lg bg-white/5 border border-emerald-500/20 text-xs font-semibold text-emerald-300/80 uppercase tracking-wider hover:border-emerald-400/40 hover:text-emerald-300 transition-colors"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {/* CTA Button */}
                            <div className="flex flex-wrap gap-4">
                                <a
                                    href="https://play.google.com/store/apps/details?id=com.turfplay.app&hl=en"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center gap-3 px-7 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 rounded-2xl text-white font-bold text-sm shadow-[0_0_30px_rgba(16,185,129,0.35)] hover:shadow-[0_0_45px_rgba(16,185,129,0.5)] transition-all duration-300 active:scale-95 border border-emerald-400/20 relative overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-white/10 translate-x-[-100%] skew-x-12 group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
                                    <FaGooglePlay className="text-lg relative z-10" />
                                    <span className="relative z-10">Download on Play Store</span>
                                </a>
                            </div>
                        </div>

                        {/* Right: Image */}
                        <div
                            ref={imageRef}
                            className="relative min-h-[380px] lg:min-h-full overflow-hidden lg:rounded-r-[40px]"
                        >
                            {/* Gradient overlay on left edge */}
                            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0213] via-[#0a0213]/20 to-transparent z-10 lg:w-32 w-full h-24 lg:h-full" />
                            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#0a0213]/80 to-transparent z-10 lg:hidden" />

                            <Image
                                src={turfplayCover}
                                alt="TurfPlay App"
                                fill
                                className="object-cover hover:scale-105 transition-transform duration-1000"
                            />

                            {/* Floating Play Store badge on image */}
                            <div className="absolute top-6 right-6 z-20 px-4 py-2 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 flex items-center gap-2">
                                <FaGooglePlay className="text-emerald-400 text-lg" />
                                <div>
                                    <p className="text-[9px] text-gray-400 leading-none">GET IT ON</p>
                                    <p className="text-xs text-white font-bold leading-tight">Google Play</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Features Strip */}
                    <div className="border-t border-white/[0.06] px-10 lg:px-14 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, i) => (
                            <div
                                key={i}
                                ref={(el) => (featuresRef.current[i] = el)}
                                className="flex items-start gap-3 group"
                            >
                                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-500/20 group-hover:border-emerald-400/40 transition-all duration-300">
                                    <feature.icon className="text-emerald-400 text-base" />
                                </div>
                                <div>
                                    <p className="text-white text-sm font-semibold mb-0.5">{feature.label}</p>
                                    <p className="text-gray-500 text-xs leading-relaxed">{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
