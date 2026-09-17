"use client";
import React, { useEffect, useRef } from "react";
import borderImge from '../../../assets/border.png';
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const formRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(titleRef.current,
                { opacity: 0, y: -30 },
                {
                    opacity: 1, y: 0, duration: 0.8,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%",
                    }
                }
            );

            gsap.fromTo(formRef.current,
                { opacity: 0, x: -50 },
                {
                    opacity: 1, x: 0, duration: 0.8,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 70%",
                    }
                }
            );

            gsap.fromTo(textRef.current,
                { opacity: 0, x: 50 },
                {
                    opacity: 1, x: 0, duration: 0.8,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 70%",
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 py-16 sm:py-20 overflow-hidden">

            <div ref={titleRef} className="relative w-full max-w-[300px] sm:max-w-[500px] mx-auto mb-8 sm:mb-12">
                <div className="flex justify-center">
                    <h2 className="text-2xl sm:text-4xl mb-1 text-center text-white font-semibold tracking-wider">
                        CONTACT ME
                    </h2>
                </div>
                <div className="w-full max-w-[300px] sm:max-w-[500px] h-[60px] sm:h-[90px] mx-auto opacity-50 flex items-center justify-center">
                    <Image src={borderImge} width={500} height={80} className="w-full h-auto object-contain" alt="border-image" />
                </div>
            </div>

            <div className="flex items-center justify-center mt-4 sm:mt-6">

                <div className="max-w-[1500px] w-full grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">

                    <div ref={formRef} className="bg-white/10 backdrop-blur-lg border border-purple-500/40 rounded-2xl p-5 sm:p-8 flex flex-col gap-4 sm:gap-6 shadow-lg">
                        <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2 sm:mb-4">Get in Touch</h3>

                        <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full p-3 sm:p-3.5 text-sm sm:text-base rounded-lg border border-purple-500/50 bg-transparent text-white placeholder-purple-300/70 focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-[44px]"
                        />

                        <input
                            type="email"
                            placeholder="Your Email"
                            className="w-full p-3 sm:p-3.5 text-sm sm:text-base rounded-lg border border-purple-500/50 bg-transparent text-white placeholder-purple-300/70 focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-[44px]"
                        />

                        <textarea
                            placeholder="Your Message"
                            rows={5}
                            className="w-full p-3 sm:p-3.5 text-sm sm:text-base rounded-lg border border-purple-500/50 bg-transparent text-white placeholder-purple-300/70 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                        ></textarea>

                        <button className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold py-3 sm:py-3.5 px-6 rounded-xl transition-all shadow-lg min-h-[44px] cursor-pointer active:scale-98">
                            Send Message
                        </button>
                    </div>

                    <div ref={textRef} className="flex flex-col justify-center text-white">



                        <div className="space-y-4">
                            <p className="text-gray-200 text-base md:text-lg leading-relaxed max-w-[800px]">
                                Hey there! I’m a passionate <span className="text-white font-semibold">Flutter App Developer</span>
                                who loves creating elegant, fast, and user-friendly mobile applications. I focus on crafting smooth UI,
                                clean animations, and efficient logic to deliver seamless user experiences across Android and iOS.
                            </p>

                            <p className="text-gray-300 text-sm md:text-base max-w-[800px]">
                                With hands-on experience in <span className="text-white">Flutter, Dart, Firebase, REST APIs, and State Management (GetX, Provider, Bloc)</span>,
                                I thrive on turning ideas into powerful apps that solve real-world problems. I’m always exploring new Flutter
                                features and tools to build modern, scalable, and high-performing mobile solutions.
                            </p>

                            <div className="text-gray-300 text-sm md:text-base space-y-1">
                                <p>
                                    <span className="text-white">Email:</span> rimon1234567@gmail.com
                                </p>
                                <p>
                                    <span className="text-white">Location:</span> Dhaka, Bangladesh
                                </p>
                            </div>

                            <p className="text-gray-400 text-sm md:text-base italic">
                                “Let’s build creative, beautiful, and high-performance Flutter apps — where design meets performance.”
                            </p>
                        </div>


                    </div>
                </div>
            </div>

        </section>
    );
};

export default Contact;
