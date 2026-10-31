"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import cutout from "../../../assets/rimon.png";
import SectionHeading from "./SectionHeading";
import { projects } from "../data/projects";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT =
    "I'm a Flutter developer who treats every screen like a product launch. I obsess over buttery 60fps animations, clean architecture and the tiny details users feel but never notice — then ship it to real people on real stores.";

const isLive = (p) => Boolean(p.isLive || p.appStore || p.playStore || (p.live && p.live !== "#"));

const stats = [
    { value: projects.length, suffix: "+", label: "Apps designed & built" },
    { value: projects.filter(isLive).length, suffix: "", label: "Live on Play Store / App Store" },
    { value: 2, suffix: "", label: "Platforms from one codebase" },
    { value: 100, suffix: "%", label: "Pixel-perfect obsession" },
];

const principles = [
    ["Performance first", "Smooth frames, lean builds, instant startup."],
    ["Design-minded", "Figma to Flutter without losing a pixel."],
    ["Ship it", "From architecture to store release & OTA hotfixes."],
];

const About = () => {
    const ref = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Word-by-word reveal tied to scroll
            gsap.fromTo(
                ".about-word",
                { opacity: 0.12 },
                {
                    opacity: 1,
                    stagger: 0.1,
                    ease: "none",
                    scrollTrigger: { trigger: ".about-statement", start: "top 80%", end: "bottom 45%", scrub: true },
                }
            );

            // Count-up stats
            gsap.utils.toArray(".about-stat").forEach((el) => {
                const target = Number(el.dataset.value);
                const obj = { v: 0 };
                gsap.to(obj, {
                    v: target,
                    duration: 2,
                    ease: "power3.out",
                    scrollTrigger: { trigger: el, start: "top 90%" },
                    onUpdate: () => (el.textContent = Math.round(obj.v)),
                });
            });

            gsap.from(".about-photo", {
                clipPath: "inset(100% 0 0 0 round 28px)",
                duration: 1.6,
                ease: "expo.inOut",
                scrollTrigger: { trigger: ".about-photo", start: "top 85%" },
            });
            gsap.to(".about-photo img", {
                yPercent: -8,
                ease: "none",
                scrollTrigger: { trigger: ".about-photo", start: "top bottom", end: "bottom top", scrub: true },
            });
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={ref} className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-24 sm:py-36">
            <SectionHeading index="01" label="About" title="Code with" accent="a designer's eye." aside="Who's behind the apps" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                {/* Portrait card */}
                <div className="lg:col-span-4">
                    <div className="lg:sticky lg:top-28">
                        <div
                            className="about-photo relative aspect-[4/5] overflow-hidden rounded-[28px] bg-ember"
                            style={{ clipPath: "inset(0% 0 0 0 round 28px)" }}
                            data-cursor="Hello"
                        >
                            <div className="absolute inset-0 flex items-start justify-center pt-6">
                                <span className="display text-[9rem] sm:text-[11rem] text-ink/15 uppercase leading-none">Rimon</span>
                            </div>
                            <Image
                                src={cutout}
                                alt="Nazmul Islam Rimon"
                                fill
                                sizes="(min-width:1024px) 33vw, 100vw"
                                className="object-contain object-bottom scale-110 origin-bottom"
                            />
                            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl bg-ink/80 backdrop-blur-md px-4 py-3">
                                <div>
                                    <div className="text-sm font-semibold">Nazmul Islam Rimon</div>
                                    <div className="label text-ash text-[0.6rem]">Jr. Flutter Developer</div>
                                </div>
                                <span className="text-ember text-xl">✺</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Statement + stats */}
                <div className="lg:col-span-8">
                    <p className="about-statement text-3xl sm:text-4xl lg:text-[3.1rem] leading-[1.12] font-medium tracking-tight">
                        {STATEMENT.split(" ").map((w, i) => (
                            <span key={i} className={`about-word inline-block mr-[0.25em] ${["obsess", "60fps", "ship"].some((k) => w.includes(k)) ? "serif text-ember" : ""}`}>
                                {w}
                            </span>
                        ))}
                    </p>

                    <div className="mt-16 sm:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border-y border-line">
                        {stats.map((s) => (
                            <div key={s.label} className="bg-ink py-8 px-4 lg:px-6">
                                <div className="display text-6xl sm:text-7xl text-bone">
                                    <span className="about-stat" data-value={s.value}>0</span>
                                    <span className="text-ember">{s.suffix}</span>
                                </div>
                                <div className="label text-ash mt-3 leading-relaxed">{s.label}</div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {principles.map(([title, body], i) => (
                            <div
                                key={title}
                                className="group rounded-3xl border border-line bg-ink-2 p-6 transition-colors duration-500 hover:bg-bone hover:text-ink"
                            >
                                <div className="flex items-center justify-between label text-ash group-hover:text-ink/60">
                                    <span>0{i + 1}</span>
                                    <span className="transition-transform duration-500 group-hover:rotate-45">↗</span>
                                </div>
                                <div className="mt-10 text-2xl font-semibold tracking-tight">{title}</div>
                                <p className="mt-2 text-sm text-ash group-hover:text-ink/70">{body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
