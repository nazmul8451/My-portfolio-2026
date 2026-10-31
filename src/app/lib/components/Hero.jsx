"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useLenis } from "@studio-freight/react-lenis";
import portrait from "../../../assets/my_photo.jpg";
import { onPreloaderDone } from "./Preloader";
import Magnetic from "./Magnetic";
import { site } from "../data/site";

gsap.registerPlugin(ScrollTrigger);

const Chars = ({ text }) =>
    text.split("").map((c, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.04em]">
            <span className="hero-char inline-block will-change-transform">{c}</span>
        </span>
    ));

const Hero = () => {
    const rootRef = useRef(null);
    const glowRef = useRef(null);
    const lenis = useLenis();

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.set(".hero-char", { yPercent: 115 });
            gsap.set(".hero-pill", { clipPath: "inset(0 50% 0 50% round 999px)" });
            gsap.set(".hero-fade", { opacity: 0, y: 24 });

            const intro = () => {
                const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
                tl.to(".hero-char", { yPercent: 0, duration: 1.4, stagger: 0.045 })
                    .to(".hero-pill", { clipPath: "inset(0 0% 0 0% round 999px)", duration: 1.4, ease: "expo.inOut" }, 0.3)
                    .to(".hero-fade", { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 0.7);
            };
            const off = onPreloaderDone(intro);

            // Name lines drift apart on scroll
            const st = { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: true };
            gsap.to(".hero-line-1", { xPercent: -12, ease: "none", scrollTrigger: st });
            gsap.to(".hero-line-2", { xPercent: 10, ease: "none", scrollTrigger: st });
            gsap.to(".hero-pill img", { scale: 1.35, ease: "none", scrollTrigger: st });
            gsap.to(".hero-content", { opacity: 0, y: -60, ease: "none", scrollTrigger: { ...st, end: "60% top" } });

            return off;
        }, rootRef);

        // Ember glow follows the mouse
        const glow = glowRef.current;
        const xTo = gsap.quickTo(glow, "x", { duration: 1.2, ease: "power3" });
        const yTo = gsap.quickTo(glow, "y", { duration: 1.2, ease: "power3" });
        const move = (e) => {
            const r = rootRef.current.getBoundingClientRect();
            xTo(e.clientX - r.left - 300);
            yTo(e.clientY - r.top - 300);
        };
        rootRef.current.addEventListener("mousemove", move);
        const node = rootRef.current;

        return () => {
            ctx.revert();
            node.removeEventListener("mousemove", move);
        };
    }, []);

    const scrollTo = (hash) => (e) => {
        e.preventDefault();
        const t = document.querySelector(hash);
        if (lenis && t) lenis.scrollTo(t, { offset: -70, duration: 1.4 });
        else t?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section ref={rootRef} className="relative min-h-[100svh] w-full overflow-hidden flex flex-col">
            {/* Background */}
            <div className="absolute inset-0 -z-10 pointer-events-none">
                <div
                    ref={glowRef}
                    className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full opacity-40 blur-[120px]"
                    style={{ background: "radial-gradient(circle, #ff4d1c 0%, transparent 65%)" }}
                />
                <div className="absolute -bottom-[30%] left-1/2 -translate-x-1/2 w-[120vw] h-[60vh] rounded-[50%] bg-ember/20 blur-[140px]" />
                <div
                    className="absolute inset-0 opacity-[0.07]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(242,237,228,1) 1px, transparent 1px), linear-gradient(90deg, rgba(242,237,228,1) 1px, transparent 1px)",
                        backgroundSize: "88px 88px",
                        maskImage: "radial-gradient(ellipse at center, black 20%, transparent 75%)",
                        WebkitMaskImage: "radial-gradient(ellipse at center, black 20%, transparent 75%)",
                    }}
                />
            </div>

            <div className="hero-content flex-1 flex flex-col justify-between w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 pt-28 sm:pt-32 pb-8 sm:pb-10">
                {/* Top meta row */}
                <div className="flex flex-wrap items-center justify-between gap-3 label text-ash">
                    <span className="hero-fade">
                        <span className="text-ember">✺</span> Flutter Developer — {site.location}
                    </span>
                    <span className="hero-fade inline-flex items-center gap-2 rounded-full border border-line bg-ink-2/60 px-3 py-1.5 text-bone">
                        <span className="relative flex w-2 h-2">
                            <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
                            <span className="relative w-2 h-2 rounded-full bg-emerald-400" />
                        </span>
                        Available for new projects
                    </span>
                </div>

                {/* Giant name */}
                <h1 className="display uppercase text-bone text-[19.5vw] lg:text-[min(17.5vw,30svh)] 2xl:text-[min(16rem,30svh)] my-8 sm:my-6 select-none" aria-label={site.name}>
                    <span className="hero-line-1 block whitespace-nowrap">
                        <Chars text="Nazmul" />
                        <span className="serif normal-case text-ember text-[0.32em] leading-[1.1] align-top ml-[0.15em] mt-[0.1em] tracking-normal inline-block overflow-hidden">
                            <span className="hero-char inline-block">(Islam)</span>
                        </span>
                    </span>
                    <span className="hero-line-2 flex items-center justify-end gap-[0.12em] whitespace-nowrap">
                        <span
                            className="hero-pill relative inline-block h-[0.78em] w-[1.5em] overflow-hidden rounded-full align-middle"
                            data-cursor="Hi!"
                        >
                            <Image
                                src={portrait}
                                alt="Portrait of Nazmul Islam Rimon"
                                fill
                                priority
                                sizes="40vw"
                                placeholder="blur"
                                className="object-cover object-[50%_30%] grayscale hover:grayscale-0 transition-[filter] duration-700"
                            />
                        </span>
                        <span>
                            <Chars text="Rimon" />
                        </span>
                    </span>
                </h1>

                {/* Bottom row */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
                    <div className="md:col-span-5 lg:col-span-4">
                        <p className="hero-fade text-lg sm:text-xl leading-snug text-bone/85 max-w-md">
                            I build <span className="serif text-[1.15em] text-ember">fast, beautiful</span> cross-platform apps with Flutter — from the first pixel to the Play Store &amp; App Store.
                        </p>
                        <div className="hero-fade mt-7 flex flex-wrap items-center gap-3">
                            <Magnetic>
                                <a
                                    href="#project"
                                    onClick={scrollTo("#project")}
                                    className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-ember text-ink pl-6 pr-2 py-2 font-semibold"
                                >
                                    <span className="absolute inset-0 bg-bone translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]" />
                                    <span className="relative roll">
                                        <span>See my work</span>
                                        <span>See my work</span>
                                    </span>
                                    <span className="relative grid place-items-center w-9 h-9 rounded-full bg-ink text-bone transition-transform duration-500 group-hover:rotate-45">
                                        ↗
                                    </span>
                                </a>
                            </Magnetic>
                            <Magnetic>
                                <a
                                    href={site.cv}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center gap-2 rounded-full border border-bone/25 px-6 py-3.5 font-semibold text-bone hover:border-bone transition-colors"
                                >
                                    <span className="roll">
                                        <span>Download CV</span>
                                        <span>Download CV</span>
                                    </span>
                                </a>
                            </Magnetic>
                        </div>
                    </div>

                    <div className="hidden md:flex md:col-span-4 lg:col-span-5 justify-center">
                        <a href="#about" onClick={scrollTo("#about")} aria-label="Scroll to about" className="hero-fade relative w-32 h-32 grid place-items-center group">
                            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full spin-slow">
                                <defs>
                                    <path id="hero-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                                </defs>
                                <text className="fill-bone/70" style={{ fontFamily: "var(--font-jetbrains)", fontSize: "8.4px", letterSpacing: "2.6px" }}>
                                    <textPath href="#hero-circle">SCROLL TO EXPLORE ✺ SCROLL TO EXPLORE ✺ </textPath>
                                </text>
                            </svg>
                            <span className="w-12 h-12 rounded-full bg-bone text-ink grid place-items-center text-xl transition-transform duration-500 group-hover:translate-y-1 group-hover:bg-ember">
                                ↓
                            </span>
                        </a>
                    </div>

                    <div className="md:col-span-3 grid grid-cols-3 md:grid-cols-1 gap-4 md:text-right">
                        {[
                            ["Focus", "Flutter · Dart"],
                            ["Shipping to", "Android & iOS"],
                            ["Currently", "SparkTech Agency"],
                        ].map(([k, v]) => (
                            <div key={k} className="hero-fade">
                                <div className="label text-ash">{k}</div>
                                <div className="text-sm sm:text-base text-bone mt-1">{v}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
