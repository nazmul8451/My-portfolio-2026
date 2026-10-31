"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Editorial section header: "(01) — About" label + big two-tone title that slides up line by line.
const SectionHeading = ({ index, label, title, accent, aside }) => {
    const ref = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".sh-line > span", {
                yPercent: 110,
                duration: 1.1,
                ease: "expo.out",
                stagger: 0.08,
                scrollTrigger: { trigger: ref.current, start: "top 85%" },
            });
            gsap.from(".sh-rule", {
                scaleX: 0,
                duration: 1.4,
                ease: "expo.inOut",
                scrollTrigger: { trigger: ref.current, start: "top 85%" },
            });
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={ref} className="mb-12 sm:mb-20">
            <div className="flex items-center justify-between label text-ash mb-6">
                <span>
                    <span className="text-ember">({index})</span> — {label}
                </span>
                {aside && <span className="hidden sm:block">{aside}</span>}
            </div>
            <div className="sh-rule h-px bg-line origin-left mb-8 sm:mb-10" />
            <h2 className="display text-[13vw] sm:text-[9vw] lg:text-[7.5rem] uppercase">
                <span className="sh-line block overflow-hidden pb-[0.06em]">
                    <span className="block">{title}</span>
                </span>
                {accent && (
                    <span className="sh-line block overflow-hidden pb-[0.08em]">
                        <span className="block serif normal-case text-ember tracking-tight">{accent}</span>
                    </span>
                )}
            </h2>
        </div>
    );
};

export default SectionHeading;
