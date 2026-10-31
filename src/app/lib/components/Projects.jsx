"use client";
import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { projects } from "../data/projects";
import ProjectPoster from "./ProjectPoster";

gsap.registerPlugin(ScrollTrigger);

const featured = projects.filter((p) => p.featured);

// Selected work: a pinned horizontal "gallery wall" of posters on desktop, a vertical stack on mobile.
const Projects = () => {
    const sectionRef = useRef(null);
    const trackRef = useRef(null);
    const progressRef = useRef(null);

    useEffect(() => {
        const mm = gsap.matchMedia();

        mm.add("(min-width: 1024px)", () => {
            const track = trackRef.current;
            const distance = () => track.scrollWidth - window.innerWidth;

            const tween = gsap.to(track, {
                x: () => -distance(),
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: () => `+=${distance()}`,
                    pin: true,
                    scrub: 0.8,
                    invalidateOnRefresh: true,
                    onUpdate: (self) => {
                        if (progressRef.current) progressRef.current.style.transform = `scaleX(${self.progress})`;
                    },
                },
            });

            // Posters sway slightly as they travel across the wall
            gsap.utils.toArray(".wall-poster").forEach((el, i) => {
                gsap.fromTo(
                    el,
                    { rotate: i % 2 ? 3 : -3, y: i % 2 ? 30 : -10 },
                    {
                        rotate: i % 2 ? -2 : 2,
                        y: i % 2 ? -10 : 30,
                        ease: "none",
                        scrollTrigger: {
                            trigger: el,
                            containerAnimation: tween,
                            start: "left right",
                            end: "right left",
                            scrub: true,
                        },
                    }
                );
            });
        });

        mm.add("(max-width: 1023px)", () => {
            gsap.utils.toArray(".wall-poster").forEach((el) => {
                gsap.from(el, {
                    y: 80,
                    opacity: 0,
                    duration: 1,
                    ease: "expo.out",
                    scrollTrigger: { trigger: el, start: "top 90%" },
                });
            });
        });

        return () => mm.revert();
    }, []);

    return (
        <section ref={sectionRef} className="relative lg:h-screen overflow-hidden bg-ink">
            {/* Wall label */}
            <div className="hidden lg:flex absolute top-8 inset-x-10 z-10 items-center justify-between label text-ash">
                <span>
                    <span className="text-ember">(04)</span> — Selected work
                </span>
                <span>Scroll ↓ to browse</span>
            </div>

            <div
                ref={trackRef}
                className="flex flex-col lg:flex-row lg:h-full lg:items-center gap-10 lg:gap-14 px-4 sm:px-6 lg:px-10 py-24 lg:py-0 w-full lg:w-max"
            >
                {/* Intro panel */}
                <div className="lg:w-[38vw] shrink-0 lg:pr-10">
                    <div className="lg:hidden label text-ash mb-6">
                        <span className="text-ember">(04)</span> — Selected work
                    </div>
                    <h2 className="display uppercase text-[16vw] lg:text-[8.5vw]">
                        Selected
                        <br />
                        <span className="serif normal-case text-ember">work</span>
                        <span className="align-top text-[0.3em] ml-2 text-ash">({featured.length})</span>
                    </h2>
                    <p className="mt-8 max-w-sm text-bone/70 leading-relaxed">
                        A few apps I&apos;m proud of — marketplaces, SaaS, AI and social. Each one designed, engineered and shipped with Flutter.
                    </p>
                    <div className="mt-8 flex items-center gap-3 label text-ash">
                        <span className="w-10 h-px bg-ember" /> Hover a poster to tilt it
                    </div>
                </div>

                {featured.map((p, i) => (
                    <div key={p.slug} className="wall-poster shrink-0 w-full sm:w-[70vw] lg:w-auto lg:h-[76vh] lg:aspect-[3/4] mx-auto">
                        <ProjectPoster project={p} index={i} className="h-full min-h-[560px] lg:min-h-0" />
                    </div>
                ))}

                {/* End card */}
                <Link
                    href="/projects"
                    data-cursor="Archive"
                    className="wall-poster group shrink-0 w-full sm:w-[70vw] lg:w-auto lg:h-[76vh] lg:aspect-[3/4] mx-auto rounded-[22px] border border-dashed border-bone/25 hover:border-ember flex flex-col items-center justify-center text-center p-10 min-h-[360px] transition-colors lg:mr-[6vw]"
                >
                    <span className="label text-ash">The full archive</span>
                    <span className="display uppercase text-6xl sm:text-7xl mt-4 group-hover:text-ember transition-colors">
                        All {projects.length}
                        <br />
                        projects
                    </span>
                    <span className="mt-8 grid place-items-center w-20 h-20 rounded-full bg-ember text-ink text-3xl transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110">
                        ↗
                    </span>
                </Link>
            </div>

            {/* Progress */}
            <div className="hidden lg:block absolute bottom-8 inset-x-10 h-px bg-line">
                <div ref={progressRef} className="h-full bg-ember origin-left" style={{ transform: "scaleX(0)" }} />
            </div>
        </section>
    );
};

export default Projects;
