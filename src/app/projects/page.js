"use client";
import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { projects, isProjectLive } from "@/app/lib/data/projects";
import Navbar from "@/app/lib/components/Navbar";
import Footer from "@/app/lib/components/Footer";
import ProjectPoster from "@/app/lib/components/ProjectPoster";

const LIVE = "Live apps";

const categories = [
    { label: "All", test: () => true },
    { label: LIVE, test: isProjectLive },
    { label: "Marketplace", test: (p) => /commerce|marketplace|platform/i.test(p.category + p.desc) },
    { label: "AI", test: (p) => /\bai\b|collector|artificial/i.test(p.category) || p.tech.some((t) => /ai|openai/i.test(t)) },
    { label: "Social", test: (p) => /social/i.test(p.category) },
    { label: "Utility", test: (p) => /utility|productivity|database|tool|wellness/i.test(p.category) },
];

function ProjectsArchiveContent() {
    const searchParams = useSearchParams();
    const [query, setQuery] = useState("");
    const [active, setActive] = useState("All");

    useEffect(() => {
        const filter = searchParams?.get("filter");
        setActive(filter?.toLowerCase() === "live" ? LIVE : "All");
    }, [searchParams]);

    const cat = categories.find((c) => c.label === active) ?? categories[0];
    const q = query.trim().toLowerCase();
    const filtered = projects.filter(
        (p) =>
            cat.test(p) &&
            (!q || p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.tech.some((t) => t.toLowerCase().includes(q)))
    );

    return (
        <div className="bg-ink text-bone min-h-screen overflow-x-clip">
            <Navbar />

            <main className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 pt-36 sm:pt-44 pb-24">
                <div className="flex items-center justify-between label text-ash mb-8">
                    <span>
                        <span className="text-ember">✺</span> Index of work
                    </span>
                    <span>{projects.length} projects · {projects.filter(isProjectLive).length} live</span>
                </div>

                <motion.h1
                    initial={{ y: 80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="display uppercase text-[20vw] lg:text-[14vw] leading-[0.82]"
                >
                    The <span className="serif normal-case text-ember">archive</span>
                </motion.h1>

                {/* Controls */}
                <div className="mt-14 sm:mt-20 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-y border-line py-5">
                    <div className="flex flex-wrap gap-2">
                        {categories.map((c) => {
                            const count = projects.filter(c.test).length;
                            const on = active === c.label;
                            return (
                                <button
                                    key={c.label}
                                    onClick={() => setActive(c.label)}
                                    className={`relative rounded-full px-4 py-2 text-sm border transition-colors ${on ? "border-ember text-ink" : "border-line text-bone/80 hover:border-bone/40"}`}
                                >
                                    {on && (
                                        <motion.span layoutId="arch-pill" className="absolute inset-0 rounded-full bg-ember" transition={{ type: "spring", damping: 25, stiffness: 300 }} />
                                    )}
                                    <span className="relative flex items-center gap-2 font-medium">
                                        {c.label === LIVE && <span className={`w-1.5 h-1.5 rounded-full ${on ? "bg-ink" : "bg-emerald-400"}`} />}
                                        {c.label}
                                        <span className={`text-[0.7em] ${on ? "text-ink/60" : "text-ash"}`}>{count}</span>
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                    <div className="relative w-full lg:w-80">
                        <input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search by name or tech…"
                            className="w-full bg-ink-2 border border-line focus:border-ember rounded-full px-5 py-3 outline-none text-sm placeholder:text-ash/70 transition-colors"
                        />
                        <span className="absolute right-5 top-1/2 -translate-y-1/2 label text-ash">⌕</span>
                    </div>
                </div>

                {/* Poster grid */}
                <motion.div layout className="mt-12 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((p) => (
                            <motion.div
                                key={p.slug}
                                layout
                                initial={{ opacity: 0, y: 60, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                className="aspect-[3/4] min-h-[520px]"
                            >
                                <ProjectPoster project={p} index={projects.indexOf(p)} className="h-full" />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {filtered.length === 0 && (
                    <div className="py-24 text-center">
                        <p className="serif text-4xl">Nothing matches that — yet.</p>
                        <button
                            onClick={() => {
                                setQuery("");
                                setActive("All");
                            }}
                            className="mt-6 rounded-full bg-ember text-ink px-6 py-3 font-semibold"
                        >
                            Reset filters
                        </button>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}

export default function ProjectsArchive() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-ink" />}>
            <ProjectsArchiveContent />
        </Suspense>
    );
}
