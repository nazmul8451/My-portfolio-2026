"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import centerRadient from "../../../assets/Gradient.png";
import BorderImage from '../../../assets/border.png'
import { MdOutlinePushPin } from "react-icons/md";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const cardsRef = useRef(null);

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
                { opacity: 0, y: -30 },
                { opacity: 1, y: 0, duration: 0.8 }
            )
                .fromTo(cardsRef.current.children,
                    { opacity: 0, y: 50, scale: 0.9 },
                    { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.2 },
                    "-=0.4"
                );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={sectionRef} className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 mb-16 sm:mb-20 overflow-hidden">

            <div className="z-10 mb-8 sm:mb-12">
                <div ref={titleRef} className="relative">
                    <div className="flex justify-center">
                        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold absolute text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 tracking-wider">
                            ABOUT ME
                        </h2>
                    </div>
                    <div className="w-full max-w-[300px] sm:max-w-[500px] h-[60px] sm:h-[90px] mx-auto opacity-50 flex items-center justify-center">
                        <Image src={BorderImage} width={500} height={80} className="w-full h-auto object-contain" alt="borderimage" />
                    </div>
                </div>
            </div>

            <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">

                <div className="text-white bg-gradient-to-br from-purple-900/40 to-black/40 border border-purple-500/20
                        backdrop-blur-xl rounded-2xl p-5 sm:p-6 lg:p-8 flex justify-center items-center shadow-lg hover:shadow-purple-500/20 active:scale-95 duration-500 group relative">
                    <p className="text-center z-0 text-sm sm:text-base leading-relaxed text-gray-300 group-hover:text-white transition-colors">
                        Hey there! I'm a <span className="text-purple-400 font-semibold">Flutter Cross-Platform Developer</span> passionate about crafting beautiful, efficient, and user-friendly apps.
                        I love turning creative ideas into seamless digital experiences.
                    </p>
                    <MdOutlinePushPin size={22} className="text-purple-400 absolute top-4 right-4 rotate-45" />
                </div>

                <div className="bg-white/5 border border-white/10
                        backdrop-blur-xl rounded-2xl p-5 sm:p-6 lg:p-8 flex justify-center items-center shadow-lg hover:bg-white/10 active:scale-95 duration-500 group relative">
                    <p className="text-gray-300 group-hover:text-white text-sm sm:text-base leading-relaxed text-center transition-colors">
                        I love turning creative ideas into seamless digital experiences.
                        Solving challenges and optimizing performance drive me to craft apps that feel intuitive and delightful.
                        Let’s build something amazing together!
                    </p>
                    <MdOutlinePushPin size={22} className="text-pink-400 absolute top-4 right-4 rotate-45" />
                </div>

                <div className="text-white bg-gradient-to-bl from-purple-900/40 to-black/40 border border-purple-500/20
                        backdrop-blur-xl rounded-2xl p-5 sm:p-6 lg:p-8 flex justify-center items-center shadow-lg hover:shadow-purple-500/20 active:scale-95 duration-500 group relative">
                    <p className="text-center text-sm sm:text-base leading-relaxed text-gray-300 group-hover:text-white transition-colors">
                        My goal is to build apps that feel <span className="text-purple-400 font-semibold">smooth, intuitive</span>, and truly enjoyable to use.
                        From concept to launch, I focus on perfection and seamless user experiences.
                    </p>
                    <MdOutlinePushPin size={22} className="text-purple-400 absolute top-4 right-4 rotate-45" />
                </div>
            </div>

        </div>
    );
};

export default About;
