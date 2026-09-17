"use client";
import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa";
import TextType from '../../../components/TextType';
import Hero3D from './Hero3D';
import LightRays from '@/components/LightRays';
import gsap from 'gsap';
import rimonImage from '../../../assets/rimon.png';

const Hero = () => {
    const heroRef = useRef(null);
    const textRef = useRef(null);
    const buttonsRef = useRef(null);
    const socialRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.fromTo(textRef.current,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 1, stagger: 0.2 }
        )
            .fromTo(buttonsRef.current,
                { opacity: 0, scale: 0.8 },
                { opacity: 1, scale: 1, duration: 0.5 },
                "-=0.5"
            )
            .fromTo(socialRef.current.children,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 },
                "-=0.3"
            );


        gsap.to(".hero-blob", {
            y: "random(-20, 20)",
            x: "random(-20, 20)",
            duration: 4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            stagger: 1
        });

    }, []);

    return (
        <div id="home" className='w-full relative overflow-hidden min-h-screen flex items-center'>

            {/* --- LIVING BACKGROUND --- */}
            <div className="absolute inset-0 -z-20 pointer-events-none w-full h-full overflow-hidden">
                <LightRays
                    raysOrigin="top-right"
                    raysColor="#a855f7"
                    raysSpeed={1.0}
                    lightSpread={1.5}
                    rayLength={1.6}
                    pulsating={true}
                    fadeDistance={1.2}
                    followMouse={true}
                    mouseInfluence={0.08}
                    distortion={0.25}
                    className="absolute inset-0 w-full h-full opacity-35"
                />
                <div className="hero-blob absolute -top-[20%] -left-[10%] w-[800px] h-[800px] bg-purple-900/30 rounded-full blur-[120px] mix-blend-screen opacity-40 will-change-transform"></div>
                <div className="hero-blob absolute top-[30%] right-[-10%] w-[600px] h-[600px] bg-cyan-900/20 rounded-full blur-[100px] mix-blend-screen animate-pulse-slow will-change-transform" />
                <div className="hero-blob absolute -bottom-[20%] left-[20%] w-[600px] h-[600px] bg-indigo-900/20 rounded-full blur-[120px] mix-blend-screen will-change-transform" />

                {/* Seamless transition mask */}
                <div className="absolute bottom-0 left-0 w-full h-[150px] bg-gradient-to-t from-[#0a0213] to-transparent"></div>
            </div>

            <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 pt-[90px] sm:pt-[110px] pb-12 sm:pb-16 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 xl:gap-32 items-center relative z-10 w-full max-w-full overflow-hidden min-w-0">

                {/* Left Side: Text Content */}
                <div className="text-center lg:text-start order-2 lg:order-1 flex flex-col justify-center items-center lg:items-start w-full max-w-full min-w-0">
                    <div ref={textRef} className="text-white flex flex-col items-center lg:items-start gap-4 sm:gap-6 w-full max-w-full min-w-0 lg:pr-6 xl:pr-10">

                        <div className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-purple-500/30 bg-purple-900/10 backdrop-blur-sm shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                            <span className="text-purple-300 text-xs sm:text-sm font-medium tracking-wide">Available for Work</span>
                        </div>

                        <h1 className="text-2xl xs:text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight font-[family-name:var(--font-preahvihear)] text-center lg:text-left w-full max-w-full break-words">
                            Hi, I'm{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 filter drop-shadow-[0_0_10px_rgba(192,132,252,0.3)] inline-block">
                                Nazmul Islam Rimon
                            </span>
                        </h1>

                        <div className="text-lg sm:text-2xl lg:text-4xl text-gray-200 font-semibold min-h-[32px] sm:min-h-[44px] lg:min-h-[56px] flex items-center justify-center lg:justify-start w-full">
                            <TextType
                                text={["Flutter Developer", "Mobile Expert", "Problem Solver", "UI/UX Enthusiast",]}
                                typingSpeed={75}
                                pauseDuration={1500}
                                showCursor={true}
                                className='text-purple-300'
                                cursorCharacter="|"
                            />
                        </div>

                        <p className="text-gray-400 text-xs sm:text-base lg:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 font-[family-name:var(--font-geist-sans)] text-center lg:text-left px-2 sm:px-0">
                            Crafting high-performance <span className="text-white font-medium">cross-platform mobile apps</span> with clean code and pixel-perfect design. Let's turn your ideas into reality.
                        </p>

                        {/* Buttons */}
                        <div ref={buttonsRef} className='flex flex-col sm:flex-row justify-center lg:justify-start items-center mt-2 sm:mt-6 gap-3 sm:gap-4 w-full max-w-md sm:max-w-none mx-auto lg:mx-0'>
                            <a href="#contact" className="w-full sm:w-auto text-center px-7 sm:px-8 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 hover:scale-105 active:scale-95 duration-300 rounded-full font-bold text-white shadow-[0_0_20px_rgba(147,51,234,0.5)] border border-purple-400/20 relative overflow-hidden group text-sm sm:text-base">
                                <span className="relative z-10">Hire Me</span>
                                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] skew-x-12 group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>
                            </a>
                            <a href="https://drive.google.com/file/d/1iLQRecmPLa1fkMA-yvWLWfM_p5E3CZ1u/view?usp=sharing" target="_blank" rel="noopener noreferrer"
                                className="w-full sm:w-auto text-center px-7 sm:px-8 py-3 border border-gray-700 hover:border-purple-500 hover:text-purple-400 duration-300 rounded-full font-medium text-gray-300 transition-colors bg-white/5 backdrop-blur-sm relative overflow-hidden group text-sm sm:text-base">
                                <span className="relative z-10">Download CV</span>
                                <div className="absolute inset-0 bg-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </a>
                        </div>

                        {/* Social Links */}
                        <div ref={socialRef} className="flex items-center justify-center lg:justify-start gap-4 sm:gap-6 mt-4 sm:mt-8 w-full">
                            {[
                                { link: "https://www.facebook.com/rimon.islam.232860", icon: FaFacebookF },
                                { link: "https://linkedin.com/", icon: FaLinkedinIn }
                            ].map((social, index) => (
                                <a key={index} href={social.link} target="_blank" rel="noopener noreferrer"
                                    className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-purple-600 hover:border-purple-500 hover:-translate-y-1 transition-all duration-300 group shadow-lg shadow-purple-900/20 overflow-hidden relative">
                                    <social.icon className="text-lg sm:text-xl text-gray-400 group-hover:text-white relative z-10" />
                                    <div className="absolute inset-0 bg-gradient-to-tr from-purple-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Side: 3D Interactive Canvas */}
                <div className="flex justify-center lg:justify-end order-1 lg:order-2 relative group w-full max-w-full h-[320px] sm:h-[440px] lg:h-[650px] items-center overflow-hidden min-w-0">
                    {/* Glowing Background Effect */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/10 to-cyan-500/10 blur-[80px] rounded-full scale-90 group-hover:scale-100 transition-transform duration-700 pointer-events-none"></div>

                    {/* Three.js 3D Hero System */}
                    <Hero3D />
                </div>

            </div>
        </div>
    );
};

export default Hero;
