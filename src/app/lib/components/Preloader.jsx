"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const WORDS = ["Design", "Build", "Ship", "Rimon"];

// Hero and other intro animations wait for this before playing.
export const onPreloaderDone = (cb) => {
    if (typeof window === "undefined") return () => {};
    if (window.__preloaderDone) {
        cb();
        return () => {};
    }
    window.addEventListener("preloader:done", cb, { once: true });
    return () => window.removeEventListener("preloader:done", cb);
};

const finish = () => {
    window.__preloaderDone = true;
    window.dispatchEvent(new Event("preloader:done"));
};

const Preloader = () => {
    const rootRef = useRef(null);
    const countRef = useRef(null);
    const barRef = useRef(null);
    const [word, setWord] = useState(0);
    const [show, setShow] = useState(true);

    useEffect(() => {
        let seen = false;
        try {
            seen = sessionStorage.getItem("rimon-preloader") === "1";
        } catch {}

        if (seen) {
            setShow(false);
            finish();
            return;
        }

        document.documentElement.style.overflow = "hidden";
        const counter = { v: 0 };
        const wordTimer = setInterval(() => {
            setWord((w) => (w < WORDS.length - 1 ? w + 1 : w));
        }, 520);

        const tl = gsap.timeline({
            onComplete: () => {
                document.documentElement.style.overflow = "";
                try {
                    sessionStorage.setItem("rimon-preloader", "1");
                } catch {}
                setShow(false);
            },
        });

        tl.to(counter, {
            v: 100,
            duration: 2.2,
            ease: "power2.inOut",
            onUpdate: () => {
                if (countRef.current) countRef.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
                if (barRef.current) barRef.current.style.transform = `scaleX(${counter.v / 100})`;
            },
        })
            .to(".pl-fade", { opacity: 0, y: -20, duration: 0.4, stagger: 0.05 }, "+=0.15")
            .to(rootRef.current, {
                clipPath: "inset(0 0 100% 0)",
                duration: 1,
                ease: "expo.inOut",
                onStart: finish,
            });

        return () => {
            clearInterval(wordTimer);
            tl.kill();
            document.documentElement.style.overflow = "";
        };
    }, []);

    if (!show) return null;

    return (
        <div
            ref={rootRef}
            className="fixed inset-0 z-[10000] bg-ink-2 text-bone flex flex-col justify-between p-5 sm:p-10"
            style={{ clipPath: "inset(0 0 0% 0)" }}
        >
            <div className="pl-fade flex justify-between label text-ash">
                <span>Nazmul Islam Rimon</span>
                <span>Portfolio ©2026</span>
            </div>

            <div className="pl-fade flex items-center justify-center">
                <span className="serif text-5xl sm:text-7xl text-bone">
                    {WORDS[word]}
                    <span className="text-ember not-italic">.</span>
                </span>
            </div>

            <div className="pl-fade">
                <div className="flex items-end justify-between mb-4">
                    <span className="label text-ash">Loading experience</span>
                    <span ref={countRef} className="display text-7xl sm:text-[10rem] text-bone tabular-nums">000</span>
                </div>
                <div className="h-px w-full bg-line overflow-hidden">
                    <div ref={barRef} className="h-full bg-ember origin-left" style={{ transform: "scaleX(0)" }} />
                </div>
            </div>
        </div>
    );
};

export default Preloader;
