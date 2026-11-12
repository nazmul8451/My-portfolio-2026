"use client";
import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { isProjectLive, splitTitle } from "../data/projects";
import { ProjectMockupCover } from "./ProjectMockup";

const isLight = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    return 0.299 * r + 0.587 * g + 0.114 * b > 150;
};

// A movie-poster style card: issue number, giant title, framed cover, film-style credits.
const ProjectPoster = ({ project, index, className = "", priority = false }) => {
    const ref = useRef(null);
    const posterColor = project.posterColor || project.accent || "#ff4d1c";
    const light = isLight(posterColor);
    const fg = light ? "#0c0b0a" : "#f2ede4";
    const [name, subtitle] = splitTitle(project.title);
    const live = isProjectLive(project);
    const no = String(index + 1).padStart(2, "0");

    const onMove = (e) => {
        const el = ref.current;
        if (!el || window.matchMedia("(pointer: coarse)").matches) return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.setProperty("--rx", `${(0.5 - py) * 8}deg`);
        el.style.setProperty("--ry", `${(px - 0.5) * 10}deg`);
        el.style.setProperty("--gx", `${px * 100}%`);
        el.style.setProperty("--gy", `${py * 100}%`);
    };
    const onLeave = () => {
        const el = ref.current;
        if (!el) return;
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
    };

    return (
        <Link
            href={`/projects/${project.slug}`}
            data-cursor="View"
            className={`group block [perspective:1200px] ${className}`}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
        >
            <article
                ref={ref}
                className="relative h-full w-full overflow-hidden rounded-[22px] transition-transform duration-300 ease-out [transform:rotateX(var(--rx,0))_rotateY(var(--ry,0))] [transform-style:preserve-3d] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]"
                style={{ background: posterColor, color: fg }}
            >
                {/* Paper texture + tonal gradient */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: `radial-gradient(120% 80% at 50% 0%, rgba(255,255,255,${light ? 0.35 : 0.18}), transparent 60%), linear-gradient(180deg, transparent 50%, rgba(0,0,0,${light ? 0.12 : 0.35}))`,
                    }}
                />
                <div className="absolute inset-0 pointer-events-none opacity-[0.18] mix-blend-overlay grain-static" />

                {/* Giant ghost number */}
                <span
                    className="absolute -right-4 -bottom-10 display text-[16rem] sm:text-[20rem] leading-none pointer-events-none select-none opacity-[0.12]"
                    aria-hidden
                >
                    {no}
                </span>

                <div className="relative h-full flex flex-col p-5 sm:p-6">
                    {/* Header strip */}
                    <div className="flex items-center justify-between label text-[0.62rem] opacity-80">
                        <span>No. {no}</span>
                        <span className="truncate px-3">{project.category}</span>
                        <span>Flutter</span>
                    </div>
                    <div className="h-px mt-3 opacity-30" style={{ background: fg }} />

                    {/* Title */}
                    <div className="mt-5">
                        <h3 className="display uppercase text-[clamp(2.6rem,5.2vw,4.6rem)] break-words transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
                            {name}
                        </h3>
                        {subtitle && <p className="serif text-xl sm:text-2xl mt-1 opacity-85 leading-tight">{subtitle}</p>}
                    </div>

                    {/* Cover frame */}
                    <div className="relative mt-5 flex-1 min-h-[180px]">
                        <div
                            className="absolute inset-0 overflow-hidden rounded-2xl ring-1 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] [transform:translateZ(40px)]"
                            style={{ "--tw-ring-color": light ? "rgba(0,0,0,0.15)" : "rgba(255,255,255,0.2)" }}
                        >
                            {project.mockupCover ? (
                                <ProjectMockupCover
                                    screens={project.mockupCover}
                                    sizes="(min-width: 1024px) 17vw, 38vw"
                                    eager={priority}
                                    storeArtwork={project.storeArtwork}
                                />
                            ) : (
                                <Image
                                    src={project.img}
                                    alt={`${project.title} cover`}
                                    fill
                                    priority={priority}
                                    sizes="(min-width:1024px) 40vw, 90vw"
                                    className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                                />
                            )}
                        </div>

                        {/* Live stamp */}
                        {live && (
                            <div className="absolute -top-4 -right-2 sm:-right-3 w-20 h-20 [transform:translateZ(60px)_rotate(12deg)]">
                                <div className="w-full h-full rounded-full bg-ink text-bone grid place-items-center text-center shadow-xl ring-2 ring-emerald-400/70">
                                    <span className="label text-[0.55rem] leading-tight">
                                        <span className="block text-emerald-400">● Live</span>
                                        on store
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3">
                        <p className="text-[0.62rem] uppercase tracking-[0.18em] leading-relaxed opacity-75 line-clamp-2">
                            {project.tech.slice(0, 6).join(" · ")}
                        </p>
                        <span
                            aria-hidden="true"
                            className="shrink-0 grid place-items-center w-11 h-11 rounded-full transition-transform duration-500 group-hover:rotate-45"
                            style={{ background: fg, color: posterColor }}
                        >
                            ↗
                        </span>
                    </div>
                </div>

                {/* Glare */}
                <div className="poster-glare absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </article>
        </Link>
    );
};

export default ProjectPoster;
