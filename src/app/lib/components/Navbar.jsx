"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useLenis } from "@studio-freight/react-lenis";
import { navLinks, site } from "../data/site";
import Magnetic from "./Magnetic";

const useDhakaTime = () => {
    const [time, setTime] = useState("");
    useEffect(() => {
        const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: site.timezone });
        const tick = () => setTime(fmt.format(new Date()));
        tick();
        const id = setInterval(tick, 15000);
        return () => clearInterval(id);
    }, []);
    return time;
};

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();
    const router = useRouter();
    const isHome = pathname === "/";
    const lenis = useLenis();
    const time = useDhakaTime();

    const handleNavClick = (e, targetHash) => {
        e.preventDefault();
        if (isHome) {
            const target = document.querySelector(targetHash);
            if (target) {
                if (lenis) {
                    lenis.scrollTo(target, { offset: -70, duration: 1.4 });
                } else {
                    target.scrollIntoView({ behavior: "smooth" });
                }
                window.history.pushState(null, "", targetHash);
            }
        } else {
            router.push(`/${targetHash}`);
        }
        setOpen(false);
    };

    // Hide on scroll down, reveal on scroll up
    useEffect(() => {
        let last = window.scrollY;
        const onScroll = () => {
            const y = window.scrollY;
            setScrolled(y > 40);
            setHidden(y > 300 && y > last);
            last = y;
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (open) lenis?.stop();
        else lenis?.start();
    }, [open, lenis]);

    return (
        <>
            <header
                className={`fixed top-0 inset-x-0 z-[200] transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${hidden && !open ? "-translate-y-full" : "translate-y-0"}`}
            >
                <nav
                    className={`mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 flex items-center justify-between transition-all duration-500 ${scrolled ? "py-3" : "py-5 sm:py-6"}`}
                >
                    <div
                        className={`absolute inset-0 -z-10 transition-opacity duration-500 bg-ink/70 backdrop-blur-xl border-b border-line ${scrolled ? "opacity-100" : "opacity-0"}`}
                    />

                    {/* Wordmark */}
                    <Link
                        href="/"
                        onClick={(e) => handleNavClick(e, "#home")}
                        className="group flex items-center gap-2 text-bone"
                        aria-label="Home"
                    >
                        <span className="grid place-items-center w-9 h-9 rounded-full bg-ember text-ink display text-lg transition-transform duration-500 group-hover:rotate-[360deg]">
                            R
                        </span>
                        <span className="font-semibold tracking-tight text-lg">
                            Rimon<span className="text-ember">©</span>
                        </span>
                    </Link>

                    {/* Links */}
                    <ul className="hidden lg:flex items-center gap-1 rounded-full border border-line bg-ink-2/60 backdrop-blur-md px-2 py-1.5">
                        {navLinks.map((item) => (
                            <li key={item.hash}>
                                <Link
                                    href={isHome ? item.hash : `/${item.hash}`}
                                    onClick={(e) => handleNavClick(e, item.hash)}
                                    className="group block px-4 py-1.5 rounded-full text-sm text-bone/80 hover:text-ink hover:bg-bone transition-colors duration-300"
                                >
                                    <span className="roll">
                                        <span>{item.label}</span>
                                        <span>{item.label}</span>
                                    </span>
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link
                                href="/projects?filter=live"
                                className="flex items-center gap-2 px-4 py-1.5 rounded-full text-sm text-emerald-300 hover:bg-emerald-400/10 transition-colors"
                            >
                                <span className="relative flex w-2 h-2">
                                    <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
                                    <span className="relative w-2 h-2 rounded-full bg-emerald-400" />
                                </span>
                                Live apps
                            </Link>
                        </li>
                    </ul>

                    {/* Right */}
                    <div className="flex items-center gap-4">
                        <span className="hidden xl:block label text-ash">
                            Dhaka <span className="text-bone">{time}</span> GMT+6
                        </span>
                        <Magnetic className="hidden sm:inline-block">
                            <Link
                                href={isHome ? "#contact" : "/#contact"}
                                onClick={(e) => handleNavClick(e, "#contact")}
                                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-bone text-ink px-5 py-2.5 text-sm font-semibold"
                            >
                                <span className="absolute inset-0 bg-ember translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]" />
                                <span className="relative roll">
                                    <span>Let&apos;s talk</span>
                                    <span>Let&apos;s talk</span>
                                </span>
                                <span className="relative">↗</span>
                            </Link>
                        </Magnetic>

                        <button
                            onClick={() => setOpen((o) => !o)}
                            aria-label={open ? "Close menu" : "Open menu"}
                            className="lg:hidden relative w-11 h-11 rounded-full bg-bone text-ink grid place-items-center"
                        >
                            <span className={`absolute h-[1.5px] w-5 bg-ink transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1"}`} />
                            <span className={`absolute h-[1.5px] w-5 bg-ink transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1"}`} />
                        </button>
                    </div>
                </nav>
            </header>

            {/* Mobile menu */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ clipPath: "circle(0% at 100% 0%)" }}
                        animate={{ clipPath: "circle(150% at 100% 0%)" }}
                        exit={{ clipPath: "circle(0% at 100% 0%)" }}
                        transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
                        className="fixed inset-0 z-[150] bg-ember text-ink flex flex-col justify-between px-6 pt-28 pb-10"
                    >
                        <ul className="flex flex-col gap-1">
                            {navLinks.map((item, i) => (
                                <motion.li
                                    key={item.hash}
                                    initial={{ y: 60, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    <Link
                                        href={isHome ? item.hash : `/${item.hash}`}
                                        onClick={(e) => handleNavClick(e, item.hash)}
                                        className="flex items-baseline gap-4 display text-6xl sm:text-7xl uppercase"
                                    >
                                        <span className="label text-ink/60">0{i + 1}</span>
                                        {item.label}
                                    </Link>
                                </motion.li>
                            ))}
                        </ul>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="flex flex-col gap-4"
                        >
                            <div className="flex flex-wrap gap-2">
                                <Link href="/projects?filter=live" onClick={() => setOpen(false)} className="rounded-full border border-ink/30 px-4 py-2 text-sm font-semibold">
                                    ● Live apps
                                </Link>
                                <Link href="/projects/turfplay-app" onClick={() => setOpen(false)} className="rounded-full border border-ink/30 px-4 py-2 text-sm font-semibold">
                                    TurfPlay SaaS
                                </Link>
                                <a href={site.cv} target="_blank" rel="noopener noreferrer" className="rounded-full border border-ink/30 px-4 py-2 text-sm font-semibold">
                                    Résumé ↗
                                </a>
                            </div>
                            <a href={`mailto:${site.email}`} className="text-lg font-semibold underline underline-offset-4">
                                {site.email}
                            </a>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
