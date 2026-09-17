"use client";
import React, { useEffect, useRef } from "react";
import light from '../../../assets/shutterstock_2478458207-removebg-preview.png'
import {
    FaPython,
    FaGithub,
    FaHtml5,
    FaCss3Alt,
    FaJava,
    FaGooglePlay,
    FaAppStore,
} from "react-icons/fa";
import { SiDart, SiFlutter, SiCplusplus, SiFirebase, SiFigma, SiPostman } from "react-icons/si";
import Image from "next/image";
import bakcroundColour from '../../../assets/Ellipse 6.png'
import borderImge from '../../../assets/border.png'
import Marquee from "react-fast-marquee";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Custom Shorebird SVG Icon
const ShorebirdIcon = () => (
    <svg viewBox="0 0 100 100" width="1em" height="1em" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 5 C28 5 10 22 10 43 C10 58 19 71 32 77 L32 90 C32 92 34 94 36 94 L44 94 C44 94 44 80 50 80 C56 80 56 94 56 94 L64 94 C66 94 68 92 68 90 L68 77 C81 71 90 58 90 43 C90 22 72 5 50 5 Z M38 55 C34 55 31 52 31 48 C31 44 34 41 38 41 C42 41 45 44 45 48 C45 52 42 55 38 55 Z M62 55 C58 55 55 52 55 48 C55 44 58 41 62 41 C66 41 69 44 69 48 C69 52 66 55 62 55 Z" />
        <path d="M38 48 C38 49.1 37.1 50 36 50 C34.9 50 34 49.1 34 48 C34 46.9 34.9 46 36 46 C37.1 46 38 46.9 38 48 Z" fill="white" opacity="0.9"/>
        <path d="M65 48 C65 49.1 64.1 50 63 50 C61.9 50 61 49.1 61 48 C61 46.9 61.9 46 63 46 C64.1 46 65 46.9 65 48 Z" fill="white" opacity="0.9"/>
        <path d="M42 63 C44 67 56 67 58 63" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    </svg>
);

const Skill = () => {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 85%",
                    toggleActions: "play none none none",
                }
            });

            tl.fromTo(titleRef.current,
                { opacity: 0, scale: 0.5 },
                { opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.7)" }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const rowOne = [
        { icon: <SiDart />,         color: "text-[#00B4F0]", bg: "bg-[#00B4F0]/10", border: "border-[#00B4F0]/30", glow: "hover:shadow-[0_0_22px_rgba(0,180,240,0.5)]",    label: "Dart" },
        { icon: <FaPython />,        color: "text-[#FFD43B]", bg: "bg-[#FFD43B]/10", border: "border-[#FFD43B]/30", glow: "hover:shadow-[0_0_22px_rgba(255,212,59,0.5)]",   label: "Python" },
        { icon: <SiFlutter />,       color: "text-[#54C5F8]", bg: "bg-[#54C5F8]/10", border: "border-[#54C5F8]/30", glow: "hover:shadow-[0_0_22px_rgba(84,197,248,0.5)]",   label: "Flutter" },
        { icon: <FaGithub />,        color: "text-[#E6EDF3]", bg: "bg-white/10",      border: "border-white/20",     glow: "hover:shadow-[0_0_22px_rgba(255,255,255,0.3)]",  label: "GitHub" },
        { icon: <SiCplusplus />,     color: "text-[#A97FFF]", bg: "bg-[#A97FFF]/10", border: "border-[#A97FFF]/30", glow: "hover:shadow-[0_0_22px_rgba(169,127,255,0.5)]",  label: "C++" },
        { icon: <FaHtml5 />,         color: "text-[#E34F26]", bg: "bg-[#E34F26]/10", border: "border-[#E34F26]/30", glow: "hover:shadow-[0_0_22px_rgba(227,79,38,0.5)]",    label: "HTML5" },
        { icon: <FaCss3Alt />,       color: "text-[#2965F1]", bg: "bg-[#2965F1]/10", border: "border-[#2965F1]/30", glow: "hover:shadow-[0_0_22px_rgba(41,101,241,0.5)]",   label: "CSS3" },
        { icon: <FaJava />,          color: "text-[#FF6B35]", bg: "bg-[#FF6B35]/10", border: "border-[#FF6B35]/30", glow: "hover:shadow-[0_0_22px_rgba(255,107,53,0.5)]",   label: "Java" },
        { icon: <SiFirebase />,      color: "text-[#FFCA28]", bg: "bg-[#FFCA28]/10", border: "border-[#FFCA28]/30", glow: "hover:shadow-[0_0_22px_rgba(255,202,40,0.5)]",   label: "Firebase" },
    ];

    const rowTwo = [
        { icon: <FaGooglePlay />,    color: "text-[#34A853]", bg: "bg-[#34A853]/10", border: "border-[#34A853]/30", glow: "hover:shadow-[0_0_22px_rgba(52,168,83,0.5)]",    label: "Play Store" },
        { icon: <FaAppStore />,      color: "text-[#0D96F6]", bg: "bg-[#0D96F6]/10", border: "border-[#0D96F6]/30", glow: "hover:shadow-[0_0_22px_rgba(13,150,246,0.5)]",   label: "App Store" },
        { icon: <ShorebirdIcon />,   color: "text-[#7EE8A2]", bg: "bg-[#7EE8A2]/10", border: "border-[#7EE8A2]/30", glow: "hover:shadow-[0_0_22px_rgba(126,232,162,0.5)]",  label: "Shorebird" },
        { icon: <SiFigma />,         color: "text-[#F24E1E]", bg: "bg-[#F24E1E]/10", border: "border-[#F24E1E]/30", glow: "hover:shadow-[0_0_22px_rgba(242,78,30,0.5)]",    label: "Figma" },
        { icon: <SiPostman />,       color: "text-[#FF6C37]", bg: "bg-[#FF6C37]/10", border: "border-[#FF6C37]/30", glow: "hover:shadow-[0_0_22px_rgba(255,108,55,0.5)]",   label: "Postman" },
        { icon: <SiDart />,          color: "text-[#00B4F0]", bg: "bg-[#00B4F0]/10", border: "border-[#00B4F0]/30", glow: "hover:shadow-[0_0_22px_rgba(0,180,240,0.5)]",    label: "Dart" },
        { icon: <SiFlutter />,       color: "text-[#54C5F8]", bg: "bg-[#54C5F8]/10", border: "border-[#54C5F8]/30", glow: "hover:shadow-[0_0_22px_rgba(84,197,248,0.5)]",   label: "Flutter" },
        { icon: <FaGooglePlay />,    color: "text-[#34A853]", bg: "bg-[#34A853]/10", border: "border-[#34A853]/30", glow: "hover:shadow-[0_0_22px_rgba(52,168,83,0.5)]",    label: "Play Store" },
        { icon: <FaAppStore />,      color: "text-[#0D96F6]", bg: "bg-[#0D96F6]/10", border: "border-[#0D96F6]/30", glow: "hover:shadow-[0_0_22px_rgba(13,150,246,0.5)]",   label: "App Store" },
    ];

    const IconCard = ({ item, i }) => (
        <button
            key={i}
            title={item.label}
            className={`relative w-[65px] h-[65px] sm:w-[75px] sm:h-[75px] flex items-center justify-center 
                rounded-2xl ${item.bg} backdrop-blur-lg border ${item.border}
                hover:scale-110 transition-all duration-300 ${item.glow} group cursor-default`}
        >
            <span className={`text-[28px] sm:text-[34px] ${item.color} flex items-center justify-center transition-all duration-300 group-hover:scale-105 drop-shadow-lg`}>
                {item.icon}
            </span>
            <span className={`absolute bottom-1 text-[9px] font-bold tracking-wider ${item.color} opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none`}>
                {item.label}
            </span>
        </button>
    );

    return (
        <div ref={sectionRef} className="relative overflow-hidden flex flex-col items-center justify-center max-w-[1400px] mx-auto text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-12 w-full">

            <div ref={titleRef} className="relative w-full max-w-[320px] sm:max-w-[500px] mx-auto mb-2">
                <div className="flex justify-center">
                    <h2 className="text-2xl sm:text-4xl mb-1 text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 tracking-wider">
                        MY SKILLS
                    </h2>
                </div>
                <div className="w-full max-w-[300px] sm:max-w-[500px] h-[60px] sm:h-[90px] mx-auto opacity-50 flex items-center justify-center">
                    <Image src={borderImge} width={500} height={80} className="w-full h-auto object-contain" alt="border-image" />
                </div>
            </div>

            <div className="relative mt-4 w-[200px] h-[240px] sm:w-[250px] sm:h-[300px] mb-8 sm:mb-10">
                <div
                    className="absolute inset-0 backdrop-blur-3xl"
                    style={{
                        background: "linear-gradient(to bottom, rgba(150, 0, 255, 0.8), rgba(255,255,255,0.1))",
                        clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
                        boxShadow: "0 0 40px 15px rgba(255,255,255,0.5)",
                        borderBottom: "none",
                        filter: "blur(1px)",
                    }}
                ></div>
            </div>

            <div className="space-y-6 z-10 w-full max-w-full overflow-hidden">

                {/* Row 1 — Left scroll */}
                <Marquee gradient={false} speed={45} pauseOnHover={true} direction="left" loop={0}>
                    <div className="flex gap-4 sm:gap-5 px-3 sm:px-5">
                        {rowOne.map((item, i) => (
                            <IconCard key={i} item={item} i={i} />
                        ))}
                    </div>
                </Marquee>

                {/* Row 2 — Right scroll */}
                <Marquee gradient={false} speed={45} pauseOnHover={true} direction="right" loop={0}>
                    <div className="flex gap-4 sm:gap-5 px-3 sm:px-5">
                        {rowTwo.map((item, i) => (
                            <IconCard key={i} item={item} i={i} />
                        ))}
                    </div>
                </Marquee>
            </div>

            <div className="absolute bottom-0 -z-10 opacity-50">
                <Image src={light} width={400} height={400} alt="light image"></Image>
            </div>
            <div className="absolute bottom-0 -z-20">
                <Image src={bakcroundColour} width={400} height={400} alt="light image"></Image>
            </div>
        </div>
    );
};

export default Skill;
