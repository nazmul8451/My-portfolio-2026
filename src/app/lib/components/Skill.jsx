"use client";
import React, { useEffect, useRef } from "react";
import { FaGithub, FaHtml5, FaCss3Alt, FaJava, FaGooglePlay, FaAppStore, FaPython } from "react-icons/fa";
import { SiDart, SiFlutter, SiCplusplus, SiFirebase, SiFigma, SiPostman } from "react-icons/si";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import SectionHeading from "./SectionHeading";

gsap.registerPlugin(ScrollTrigger);

// Custom Shorebird SVG Icon
const ShorebirdIcon = () => (
    <svg viewBox="0 0 100 100" width="1em" height="1em" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 5 C28 5 10 22 10 43 C10 58 19 71 32 77 L32 90 C32 92 34 94 36 94 L44 94 C44 94 44 80 50 80 C56 80 56 94 56 94 L64 94 C66 94 68 92 68 90 L68 77 C81 71 90 58 90 43 C90 22 72 5 50 5 Z M38 55 C34 55 31 52 31 48 C31 44 34 41 38 41 C42 41 45 44 45 48 C45 52 42 55 38 55 Z M62 55 C58 55 55 52 55 48 C55 44 58 41 62 41 C66 41 69 44 69 48 C69 52 66 55 62 55 Z" />
    </svg>
);

const services = [
    {
        title: "Mobile App Development",
        body: "Production-grade Flutter apps for Android & iOS from a single, maintainable codebase.",
        tags: ["Flutter", "Dart", "Clean Architecture"],
    },
    {
        title: "UI Engineering & Motion",
        body: "Figma designs turned into pixel-perfect, animated interfaces that feel native and alive.",
        tags: ["Custom animations", "Responsive UI", "Figma"],
    },
    {
        title: "Backend & Real-time",
        body: "REST APIs, WebSocket chat, push notifications, payments and Firebase — wired up properly.",
        tags: ["REST", "Socket.io", "Firebase", "FCM"],
    },
    {
        title: "Release & Maintenance",
        body: "Store submission, deep links, i18n and Shorebird OTA patches for zero-downtime fixes.",
        tags: ["Play Store", "App Store", "Shorebird"],
    },
];

const stack = [
    { icon: <SiFlutter />, label: "Flutter", color: "#54C5F8" },
    { icon: <SiDart />, label: "Dart", color: "#00B4F0" },
    { icon: <SiFirebase />, label: "Firebase", color: "#FFCA28" },
    { icon: <ShorebirdIcon />, label: "Shorebird", color: "#7EE8A2" },
    { icon: <SiFigma />, label: "Figma", color: "#F24E1E" },
    { icon: <SiPostman />, label: "Postman", color: "#FF6C37" },
    { icon: <FaGithub />, label: "GitHub", color: "#E6EDF3" },
    { icon: <FaGooglePlay />, label: "Play Store", color: "#34A853" },
    { icon: <FaAppStore />, label: "App Store", color: "#0D96F6" },
    { icon: <FaJava />, label: "Java", color: "#FF6B35" },
    { icon: <SiCplusplus />, label: "C++", color: "#A97FFF" },
    { icon: <FaPython />, label: "Python", color: "#FFD43B" },
    { icon: <FaHtml5 />, label: "HTML5", color: "#E34F26" },
    { icon: <FaCss3Alt />, label: "CSS3", color: "#2965F1" },
];

const Skill = () => {
    const ref = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".svc-row", {
                y: 60,
                opacity: 0,
                duration: 1,
                ease: "expo.out",
                stagger: 0.1,
                scrollTrigger: { trigger: ".svc-list", start: "top 80%" },
            });
            gsap.from(".stack-tile", {
                scale: 0.6,
                opacity: 0,
                duration: 0.8,
                ease: "back.out(1.7)",
                stagger: { each: 0.04, from: "random" },
                scrollTrigger: { trigger: ".stack-grid", start: "top 85%" },
            });
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={ref} className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-24 sm:py-36">
            <SectionHeading index="02" label="Capabilities" title="What I bring" accent="to the table." aside="Services & toolkit" />

            {/* Services */}
            <div className="svc-list border-t border-line">
                {services.map((s, i) => (
                    <div
                        key={s.title}
                        className="svc-row group relative overflow-hidden border-b border-line"
                    >
                        <div className="absolute inset-0 bg-ember translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]" />
                        <div className="relative grid grid-cols-12 gap-4 items-center py-8 sm:py-10 px-2 sm:px-4 transition-colors duration-500 group-hover:text-ink">
                            <span className="col-span-2 sm:col-span-1 label text-ash group-hover:text-ink/60">0{i + 1}</span>
                            <h3 className="col-span-10 sm:col-span-6 lg:col-span-5 text-3xl sm:text-5xl font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-3">
                                {s.title}
                            </h3>
                            <p className="col-span-12 sm:col-span-5 lg:col-span-4 text-ash group-hover:text-ink/80 text-sm sm:text-base">{s.body}</p>
                            <div className="hidden lg:flex col-span-2 flex-wrap justify-end gap-1.5">
                                {s.tags.map((t) => (
                                    <span key={t} className="rounded-full border border-line group-hover:border-ink/25 px-2.5 py-1 text-[11px]">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Stack */}
            <div className="mt-24 sm:mt-32">
                <div className="flex items-end justify-between mb-8">
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                        The <span className="serif text-ember">toolkit</span>
                    </h3>
                    <span className="label text-ash">{stack.length} tools · daily drivers</span>
                </div>
                <div className="stack-grid grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-7 gap-px bg-line border border-line rounded-3xl overflow-hidden">
                    {stack.map((t) => (
                        <div
                            key={t.label}
                            className="stack-tile group relative bg-ink aspect-square flex flex-col items-center justify-center gap-3 overflow-hidden"
                            style={{ "--brand": t.color }}
                        >
                            <div
                                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                style={{ background: `radial-gradient(circle at 50% 60%, ${t.color}33, transparent 70%)` }}
                            />
                            <span className="relative text-4xl sm:text-5xl text-bone/40 transition-all duration-500 group-hover:text-[var(--brand)] group-hover:scale-110 group-hover:-translate-y-1">
                                {t.icon}
                            </span>
                            <span className="relative label text-ash group-hover:text-bone transition-colors text-[0.62rem]">{t.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skill;
