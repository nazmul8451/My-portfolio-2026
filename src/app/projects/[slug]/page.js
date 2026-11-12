"use client";
import React, { use, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { projects, isProjectLive, splitTitle } from "@/app/lib/data/projects";
import Navbar from "@/app/lib/components/Navbar";
import Footer from "@/app/lib/components/Footer";
import Magnetic from "@/app/lib/components/Magnetic";
import { ProjectMockupCover, ProjectScreenshot } from "@/app/lib/components/ProjectMockup";
import { site } from "@/app/lib/data/site";

gsap.registerPlugin(ScrollTrigger);

const ease = [0.16, 1, 0.3, 1];

export default function ProjectDetails({ params }) {
    const { slug } = use(params);
    const rootRef = useRef(null);

    const index = projects.findIndex((p) => p.slug === slug);
    const project = projects[index];

    useEffect(() => {
        if (!project) return;
        const ctx = gsap.context(() => {
            if (!project.mockupCover) {
                gsap.fromTo(".pd-cover img", { scale: 1.25 }, {
                    scale: 1,
                    ease: "none",
                    scrollTrigger: { trigger: ".pd-cover", start: "top bottom", end: "bottom top", scrub: true },
                });
            }
            gsap.from(".pd-feature", {
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "expo.out",
                stagger: 0.08,
                scrollTrigger: { trigger: ".pd-features", start: "top 80%" },
            });
        }, rootRef);
        return () => ctx.revert();
    }, [project]);

    if (!project) {
        return (
            <div className="bg-ink text-bone min-h-screen flex flex-col">
                <Navbar />
                <div className="flex-1 grid place-items-center text-center px-6 py-40">
                    <div>
                        <p className="label text-ash">Error 404</p>
                        <h1 className="display uppercase text-7xl sm:text-9xl mt-4">Not <span className="serif normal-case text-ember">found</span></h1>
                        <p className="text-ash mt-6">This project doesn&apos;t exist or has moved.</p>
                        <Link href="/projects" className="mt-8 inline-block rounded-full bg-ember text-ink px-6 py-3 font-semibold">
                            Back to the archive
                        </Link>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    const [name, subtitle] = splitTitle(project.title);
    const live = isProjectLive(project);
    const accent = project.accent || "#ff4d1c";
    const next = projects[(index + 1) % projects.length];
    const [nextName] = splitTitle(next.title);
    const liveUrl = project.live && project.live !== "#" ? project.live : null;

    const meta = [
        ["Role", project.role || "Design & Flutter engineering"],
        ["Category", project.category],
        ["Platform", project.platform || "Android · iOS"],
        ["Status", live ? "● Live on store" : "Case study"],
    ];

    return (
        <div ref={rootRef} className="bg-ink text-bone min-h-screen overflow-x-clip" style={{ "--accent": accent }}>
            <Navbar />

            <main>
                {/* Header */}
                <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 pt-36 sm:pt-44">
                    <div className="flex items-center justify-between label text-ash">
                        <Link href="/projects" className="link-line">← All projects</Link>
                        <span>
                            No. {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                        </span>
                    </div>

                    <motion.h1
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1.2, ease }}
                        className="display uppercase text-[17vw] lg:text-[11vw] mt-10 leading-[0.82] break-words"
                    >
                        {name}
                    </motion.h1>
                    {subtitle && (
                        <motion.p
                            initial={{ y: 40, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 1, delay: 0.15, ease }}
                            className="serif text-3xl sm:text-5xl mt-3"
                            style={{ color: accent }}
                        >
                            {subtitle}
                        </motion.p>
                    )}

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.35 }}
                        className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border-y border-line"
                    >
                        {meta.map(([k, v]) => (
                            <div key={k} className="bg-ink py-5 pr-4">
                                <div className="label text-ash">{k}</div>
                                <div className={`mt-2 ${k === "Status" && live ? "text-emerald-400" : ""}`}>{v}</div>
                            </div>
                        ))}
                    </motion.div>
                </section>

                {/* Cover */}
                <motion.section
                    initial={{ clipPath: "inset(20% 10% 20% 10% round 40px)" }}
                    animate={{ clipPath: "inset(0% 0% 0% 0% round 28px)" }}
                    transition={{ duration: 1.6, delay: 0.2, ease }}
                    className="pd-cover relative mx-2 sm:mx-4 mt-12 aspect-[16/10] sm:aspect-[16/8] overflow-hidden rounded-[28px]"
                    style={{ background: accent }}
                >
                    {project.mockupCover ? (
                        <ProjectMockupCover
                            screens={project.mockupCover}
                            sizes="(min-width: 768px) 330px, 35vw"
                            storeArtwork={project.storeArtwork}
                            eager
                        />
                    ) : (
                        <Image src={project.img} alt={`${project.title} cover`} fill priority sizes="100vw" className="object-cover" />
                    )}
                </motion.section>

                {/* Overview */}
                <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-24 sm:py-32 grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-4">
                        <div className="label text-ash">
                            <span style={{ color: accent }}>(01)</span> — Overview
                        </div>
                        <div className="mt-8 flex flex-wrap gap-3">
                            {project.playStore && (
                                <Magnetic>
                                    <a href={project.playStore} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-bone text-ink px-5 py-3 font-semibold hover:bg-[var(--accent)] transition-colors">
                                        <FaGooglePlay /> Google Play
                                    </a>
                                </Magnetic>
                            )}
                            {project.appStore && (
                                <Magnetic>
                                    <a href={project.appStore} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-bone text-ink px-5 py-3 font-semibold hover:bg-[var(--accent)] transition-colors">
                                        <FaApple /> App Store
                                    </a>
                                </Magnetic>
                            )}
                            {liveUrl && !project.playStore && !project.appStore && (
                                <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-bone text-ink px-5 py-3 font-semibold">
                                    Visit live ↗
                                </a>
                            )}
                            {!live && (
                                <a href={`mailto:${site.email}?subject=${encodeURIComponent(`Demo request: ${project.title}`)}`} className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 font-semibold hover:border-bone transition-colors">
                                    Request a demo ↗
                                </a>
                            )}
                        </div>
                    </div>
                    <div className="lg:col-span-8">
                        <p className="text-2xl sm:text-4xl leading-[1.2] tracking-tight font-medium">{project.longDesc}</p>
                    </div>
                </section>

                {project.caseStudy && (
                    <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 pb-24 sm:pb-32" aria-labelledby="case-study-title">
                        <h2 id="case-study-title" className="serif text-4xl sm:text-6xl max-w-3xl leading-[1.05]">
                            {project.caseStudy.heading}
                        </h2>
                        <div className="mt-8 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
                            <div className="bg-ink p-6 sm:p-9">
                                <h3 className="text-xl font-semibold" style={{ color: accent }}>The challenge</h3>
                                <p className="mt-3 text-bone/75 leading-relaxed">{project.caseStudy.challenge}</p>
                            </div>
                            <div className="bg-ink p-6 sm:p-9">
                                <h3 className="text-xl font-semibold" style={{ color: accent }}>{project.caseStudy.approachTitle}</h3>
                                <p className="mt-3 text-bone/75 leading-relaxed">{project.caseStudy.approach}</p>
                            </div>
                        </div>

                        <h3 className="mt-16 serif text-3xl sm:text-5xl">{project.caseStudy.galleryTitle || "Inside the apps"}</h3>
                        <div className={`mt-8 grid gap-10 lg:gap-8 ${project.caseStudy.gallery.length > 1 ? "lg:grid-cols-2" : ""}`}>
                            {project.caseStudy.gallery.map(({ app, screenshots }) => (
                                <div key={app || screenshots[0].title}>
                                    {app && <h4 className="mb-4 border-b border-line pb-3 text-lg font-semibold text-bone">{app}</h4>}
                                    <div className={`grid gap-4 min-[480px]:grid-cols-2 ${app ? "" : "lg:grid-cols-4"}`}>
                                        {screenshots.map((screen) => (
                                            <ProjectScreenshot
                                                key={screen.title}
                                                screen={screen}
                                                storeArtwork={project.storeArtwork}
                                                headingLevel={app ? "h5" : "h4"}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Features */}
                <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 pb-24 sm:pb-32">
                    <div className="label text-ash mb-10">
                        <span style={{ color: accent }}>(02)</span> — Key features
                    </div>
                    <div className="pd-features border-t border-line">
                        {project.features.map((f, i) => {
                            const [head, ...rest] = f.split(": ");
                            return (
                                <div key={i} className="pd-feature group grid grid-cols-12 gap-4 py-7 sm:py-9 border-b border-line">
                                    <span className="col-span-2 sm:col-span-1 label text-ash pt-2">{String(i + 1).padStart(2, "0")}</span>
                                    <div className="col-span-10 sm:col-span-11 lg:grid lg:grid-cols-11 lg:gap-4">
                                        <h3 className="lg:col-span-5 text-2xl sm:text-3xl font-semibold tracking-tight transition-colors group-hover:text-[var(--accent)]">
                                            {rest.length ? head : f}
                                        </h3>
                                        {rest.length > 0 && <p className="lg:col-span-6 text-ash mt-2 lg:mt-1 leading-relaxed">{rest.join(": ")}</p>}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-20">
                        <div className="label text-ash mb-6">
                            <span style={{ color: accent }}>(03)</span> — Built with
                        </div>
                        <div className="flex flex-wrap gap-3">
                            {project.tech.map((t) => (
                                <span key={t} className="rounded-full border border-line px-5 py-2.5 text-lg hover:border-[var(--accent)] transition-colors">
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Next project */}
                <Link
                    href={`/projects/${next.slug}`}
                    data-cursor="Next"
                    className="group relative block overflow-hidden mx-2 sm:mx-4 rounded-[28px] mb-10"
                    style={{ background: next.accent }}
                >
                    <div className="absolute inset-0 bg-ink transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:-translate-y-full border border-line rounded-[28px]" />
                    <div className="relative px-6 sm:px-12 py-16 sm:py-24 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                        <div>
                            <div className="label text-ash group-hover:text-ink/60 transition-colors">Next project</div>
                            <div className="display uppercase text-[14vw] sm:text-[9vw] leading-[0.85] mt-4 transition-colors group-hover:text-ink">{nextName}</div>
                        </div>
                        <span className="grid place-items-center w-20 h-20 rounded-full bg-bone text-ink text-3xl transition-transform duration-500 group-hover:rotate-45 group-hover:bg-ink group-hover:text-bone">
                            ↗
                        </span>
                    </div>
                </Link>
            </main>

            <Footer />
        </div>
    );
}
