"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useLenis } from "@studio-freight/react-lenis";
import { navLinks, site } from "../data/site";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
    const ref = useRef(null);
    const lenis = useLenis();
    const [time, setTime] = useState("");

    useEffect(() => {
        const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: site.timezone });
        const tick = () => setTime(fmt.format(new Date()));
        tick();
        const id = setInterval(tick, 1000);

        const ctx = gsap.context(() => {
            gsap.from(".ft-letter", {
                yPercent: 100,
                duration: 1.2,
                ease: "expo.out",
                stagger: 0.06,
                scrollTrigger: { trigger: ".ft-word", start: "top 95%" },
            });
        }, ref);

        return () => {
            clearInterval(id);
            ctx.revert();
        };
    }, []);

    const toTop = () => (lenis ? lenis.scrollTo(0, { duration: 2 }) : window.scrollTo({ top: 0, behavior: "smooth" }));

    return (
        <footer ref={ref} className="relative overflow-hidden bg-ember text-ink rounded-t-[32px] sm:rounded-t-[48px] mt-10">
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 sm:pt-20">
                <div className="grid grid-cols-2 md:grid-cols-12 gap-10">
                    <div className="col-span-2 md:col-span-5">
                        <p className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight max-w-md">
                            Got an idea? <span className="serif">Let&apos;s ship it</span> to every pocket.
                        </p>
                        <a href={`mailto:${site.email}`} className="mt-6 inline-block text-lg font-semibold link-line">
                            {site.email}
                        </a>
                    </div>

                    <div className="md:col-span-2">
                        <div className="label text-ink/60 mb-4">Menu</div>
                        <ul className="space-y-1.5">
                            {navLinks.map((l) => (
                                <li key={l.hash}>
                                    <Link href={`/${l.hash}`} className="link-line font-medium">
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-2">
                        <div className="label text-ink/60 mb-4">Explore</div>
                        <ul className="space-y-1.5 font-medium">
                            <li><Link href="/projects" className="link-line">All projects</Link></li>
                            <li><Link href="/projects?filter=live" className="link-line">Live apps</Link></li>
                            <li><Link href="/projects/turfplay-app" className="link-line">TurfPlay SaaS</Link></li>
                            <li><a href={site.cv} target="_blank" rel="noopener noreferrer" className="link-line">Résumé ↗</a></li>
                        </ul>
                    </div>

                    <div className="md:col-span-3 flex flex-col md:items-end gap-4">
                        <div className="label text-ink/60">Local time · Dhaka</div>
                        <div className="display text-4xl tabular-nums">{time}</div>
                        <div className="flex gap-2">
                            {site.socials.map((s) => (
                                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-ink/30 px-4 py-2 text-sm font-semibold hover:bg-ink hover:text-ember transition-colors">
                                    {s.label}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-14 flex items-center justify-between label text-ink/70 border-t border-ink/20 pt-5">
                    <span>© {new Date().getFullYear()} Nazmul Islam Rimon</span>
                    <button onClick={toTop} className="flex items-center gap-2 hover:text-ink">
                        Back to top <span className="grid place-items-center w-7 h-7 rounded-full bg-ink text-ember">↑</span>
                    </button>
                </div>
            </div>

            {/* Giant wordmark */}
            <div className="ft-word display uppercase text-[30vw] leading-[0.78] text-center whitespace-nowrap -mb-[0.06em] mt-6 select-none" aria-hidden>
                {"Rimon".split("").map((c, i) => (
                    <span key={i} className="inline-block overflow-hidden align-bottom">
                        <span className="ft-letter inline-block">{c}</span>
                    </span>
                ))}
            </div>
        </footer>
    );
};

export default Footer;
