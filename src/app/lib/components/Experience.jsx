"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import SectionHeading from "./SectionHeading";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
    {
        title: "Jr. Flutter Developer",
        company: "SparkTech Agency",
        location: "Onsite / Remote",
        date: "Feb 2026 — Present",
        current: true,
        desc: "Developing high-quality cross-platform mobile apps with clean, responsive UI/UX. Integrating REST APIs, real-time Socket communication and Firebase services, and owning the full app lifecycle from development to store deployment.",
        skills: ["Flutter", "Dart", "GetX", "Provider", "Firebase", "REST API", "Socket"],
    },
    {
        title: "Trainee Flutter Developer",
        company: "SparkTech Agency",
        location: "Onsite / Remote",
        date: "Nov 2025 — Jan 2026",
        desc: "Hands-on mobile development with Flutter and Dart. Built responsive UI components with the team and learned best practices for code structure, version control and debugging.",
        skills: ["Flutter", "Dart", "UI/UX", "Git", "Debugging"],
    },
];

const Experience = () => {
    const ref = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".exp-row", {
                y: 80,
                opacity: 0,
                duration: 1.2,
                ease: "expo.out",
                stagger: 0.15,
                scrollTrigger: { trigger: ".exp-list", start: "top 80%" },
            });
            gsap.fromTo(
                ".exp-progress",
                { scaleY: 0 },
                {
                    scaleY: 1,
                    ease: "none",
                    scrollTrigger: { trigger: ".exp-list", start: "top 70%", end: "bottom 60%", scrub: true },
                }
            );
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={ref} className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-24 sm:py-36">
            <SectionHeading index="03" label="Experience" title="The journey" accent="so far." aside="Where I've been building" />

            <div className="exp-list relative">
                <div className="absolute left-0 top-0 bottom-0 w-px bg-line hidden md:block">
                    <div className="exp-progress absolute inset-0 bg-ember origin-top" />
                </div>

                {experiences.map((exp) => (
                    <article
                        key={exp.title}
                        className="exp-row group relative grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 py-12 sm:py-16 md:pl-12 border-b border-line"
                    >
                        <span className="hidden md:block absolute left-0 top-[4.5rem] -translate-x-1/2 w-3 h-3 rounded-full bg-ink border-2 border-ember transition-transform duration-500 group-hover:scale-150" />

                        <div className="md:col-span-3">
                            <div className="label text-ash">{exp.date}</div>
                            {exp.current && (
                                <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-ember/10 border border-ember/30 px-3 py-1 label text-ember text-[0.6rem]">
                                    <span className="w-1.5 h-1.5 rounded-full bg-ember animate-pulse" /> Current role
                                </span>
                            )}
                        </div>

                        <div className="md:col-span-5">
                            <h3 className="text-3xl sm:text-5xl font-semibold tracking-tight transition-colors duration-500 group-hover:text-ember">
                                {exp.title}
                            </h3>
                            <div className="mt-3 text-lg">
                                <span className="serif text-2xl">@ {exp.company}</span>
                                <span className="text-ash"> · {exp.location}</span>
                            </div>
                        </div>

                        <div className="md:col-span-4">
                            <p className="text-bone/75 leading-relaxed">{exp.desc}</p>
                            <div className="mt-5 flex flex-wrap gap-2">
                                {exp.skills.map((s) => (
                                    <span key={s} className="rounded-full border border-line px-3 py-1 text-xs text-ash transition-colors group-hover:border-ember/40 group-hover:text-bone">
                                        {s}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default Experience;
