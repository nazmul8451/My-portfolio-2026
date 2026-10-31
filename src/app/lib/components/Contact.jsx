"use client";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Magnetic from "./Magnetic";
import { site } from "../data/site";

gsap.registerPlugin(ScrollTrigger);

const budgets = ["Mobile app", "UI → Flutter", "Bug fixes / OTA", "Full-time role"];

const Contact = () => {
    const ref = useRef(null);
    const [copied, setCopied] = useState(false);
    const [topic, setTopic] = useState(budgets[0]);
    const [form, setForm] = useState({ name: "", email: "", message: "" });

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".ct-line > span", {
                yPercent: 110,
                duration: 1.2,
                ease: "expo.out",
                stagger: 0.1,
                scrollTrigger: { trigger: ref.current, start: "top 75%" },
            });
            gsap.from(".ct-fade", {
                y: 40,
                opacity: 0,
                duration: 1,
                ease: "expo.out",
                stagger: 0.08,
                scrollTrigger: { trigger: ".ct-grid", start: "top 85%" },
            });
        }, ref);
        return () => ctx.revert();
    }, []);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(site.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${site.email}`;
        }
    };

    // No backend: hand the drafted message to the visitor's mail app.
    const submit = (e) => {
        e.preventDefault();
        const subject = `[${topic}] Project enquiry from ${form.name || "your portfolio"}`;
        const body = `${form.message}\n\n— ${form.name}\n${form.email}`;
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    const field =
        "w-full bg-transparent border-b border-line focus:border-ember outline-none py-4 text-lg placeholder:text-ash/60 transition-colors";

    return (
        <section ref={ref} className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-24 sm:py-36">
            <div className="flex items-center justify-between label text-ash mb-10">
                <span>
                    <span className="text-ember">(05)</span> — Contact
                </span>
                <span className="hidden sm:block">Usually replies within 24h</span>
            </div>

            <h2 className="display uppercase text-[15vw] lg:text-[11.5vw] leading-[0.85]">
                <span className="ct-line block overflow-hidden"><span className="block">Let&apos;s build</span></span>
                <span className="ct-line block overflow-hidden pb-[0.08em]">
                    <span className="flex items-center gap-[0.15em]">
                        <span className="serif normal-case text-ember">something</span>
                        <span className="inline-block w-[0.7em] h-[0.7em] rounded-full bg-ember spin-slow grid place-items-center text-ink text-[0.35em]">✺</span>
                    </span>
                </span>
                <span className="ct-line block overflow-hidden"><span className="block text-stroke">great.</span></span>
            </h2>

            <div className="ct-grid mt-16 sm:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-14">
                {/* Direct */}
                <div className="lg:col-span-5 flex flex-col gap-10">
                    <div className="ct-fade">
                        <div className="label text-ash mb-3">Drop a line</div>
                        <Magnetic strength={0.15}>
                            <button
                                onClick={copyEmail}
                                className="group text-left text-2xl sm:text-4xl font-semibold tracking-tight break-all"
                                data-cursor={copied ? "Copied!" : "Copy"}
                            >
                                <span className="link-line">{site.email}</span>
                            </button>
                        </Magnetic>
                        <div className={`label mt-2 transition-colors ${copied ? "text-emerald-400" : "text-ash/60"}`}>
                            {copied ? "✓ Copied to clipboard" : "Click to copy"}
                        </div>
                    </div>

                    <div className="ct-fade grid grid-cols-2 gap-6">
                        <div>
                            <div className="label text-ash mb-2">Based in</div>
                            <div className="text-lg">{site.location}</div>
                        </div>
                        <div>
                            <div className="label text-ash mb-2">Socials</div>
                            <div className="flex flex-col">
                                {site.socials.map((s) => (
                                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="text-lg link-line w-fit">
                                        {s.label} ↗
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    <p className="ct-fade serif text-2xl sm:text-3xl text-bone/70 leading-snug">
                        &ldquo;Where design meets performance — let&apos;s make your app feel effortless.&rdquo;
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={submit} className="lg:col-span-7 rounded-[28px] border border-line bg-ink-2 p-6 sm:p-10">
                    <div className="ct-fade label text-ash mb-4">I&apos;m interested in…</div>
                    <div className="ct-fade flex flex-wrap gap-2 mb-6">
                        {budgets.map((b) => (
                            <button
                                type="button"
                                key={b}
                                onClick={() => setTopic(b)}
                                className={`rounded-full px-4 py-2 text-sm border transition-colors ${topic === b ? "bg-ember border-ember text-ink font-semibold" : "border-line text-bone/80 hover:border-bone/40"}`}
                            >
                                {b}
                            </button>
                        ))}
                    </div>

                    <div className="ct-fade grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                        <input required className={field} placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                        <input required type="email" className={field} placeholder="Your email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    </div>
                    <textarea
                        required
                        rows={4}
                        className={`ct-fade ${field} resize-none`}
                        placeholder="Tell me about your project…"
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        data-lenis-prevent
                    />

                    <div className="ct-fade mt-8 flex items-center justify-between gap-4">
                        <span className="label text-ash/70 hidden sm:block">Opens your mail app</span>
                        <Magnetic>
                            <button
                                type="submit"
                                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-ember text-ink pl-7 pr-2 py-2 font-semibold"
                            >
                                <span className="absolute inset-0 bg-bone translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]" />
                                <span className="relative roll">
                                    <span>Send message</span>
                                    <span>Send message</span>
                                </span>
                                <span className="relative grid place-items-center w-10 h-10 rounded-full bg-ink text-bone transition-transform duration-500 group-hover:rotate-45">↗</span>
                            </button>
                        </Magnetic>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default Contact;
