"use client";
import Image from "next/image";
import React, { useEffect, useRef } from "react";
import { FaFacebook, FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import logo from "./../../../assets/Letter-R-Logo-Template-Design-icon-Graphics-9132151-1-1-580x387-removebg-preview.png";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
    const footerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(".footer-col",
                { opacity: 0, y: 30 },
                {
                    opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
                    scrollTrigger: {
                        trigger: footerRef.current,
                        start: "top 90%",
                    }
                }
            );
        }, footerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={footerRef} className="mt-[50px] w-full overflow-hidden">
            <footer className="bg-[#120722] text-gray-300 py-12 px-4 sm:px-6 lg:px-12 border-t border-purple-500/10">
                <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-start">

                    <div className="footer-col sm:col-span-2 lg:col-span-1 flex flex-col items-start">
                        <Image src={logo} width={100} height={40} className="w-[80px] h-auto object-contain" alt="logo" />
                        <p className="text-sm text-gray-400 mt-2 max-w-xs">
                            Building beautiful, high-performance Flutter mobile apps.
                        </p>
                    </div>

                    <div className="footer-col">
                        <h3 className="text-white font-semibold mb-3 text-sm sm:text-base">About</h3>
                        <ul className="space-y-2 text-xs sm:text-sm">
                            <li>Flutter App Developer</li>
                            <li>Passionate about UI/UX</li>
                            <li>Cross-Platform Expertise</li>
                            <li>Continuous Learner</li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h3 className="text-white font-semibold mb-3 text-sm sm:text-base">Projects</h3>
                        <ul className="space-y-2 text-xs sm:text-sm">
                            <li>Flutter E-Commerce App</li>
                            <li>Chat & Messaging App</li>
                            <li>Task Management App</li>
                            <li>Portfolio App</li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h3 className="text-white font-semibold mb-3 text-sm sm:text-base">Services</h3>
                        <ul className="space-y-2 text-xs sm:text-sm">
                            <li>Flutter App Development</li>
                            <li>UI/UX Design in Flutter</li>
                            <li>Firebase Integration</li>
                            <li>App Deployment & Maintenance</li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h3 className="text-white font-semibold mb-3 text-sm sm:text-base">Contact</h3>
                        <ul className="space-y-2 text-xs sm:text-sm">
                            <li className="break-all">rimon1234567@gmail.com</li>
                            <li>
                                <a href="#contact" className="hover:text-purple-400 transition">
                                    Hire for Projects
                                </a>
                            </li>
                            <li>Collaborate on Open Source</li>
                            <li>Let’s Build Together</li>
                        </ul>
                    </div>

                    <div className="footer-col sm:col-span-2 lg:col-span-1 flex sm:justify-start lg:justify-end items-center gap-5 mt-2 lg:mt-0">
                        <a
                            href="https://linkedin.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-purple-500 hover:bg-purple-600/30 text-lg transition-all"
                            aria-label="LinkedIn"
                        >
                            <FaLinkedin />
                        </a>
                        <a
                            href="https://www.facebook.com/rimon.islam.232860"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-purple-500 hover:bg-purple-600/30 text-lg transition-all"
                            aria-label="Facebook"
                        >
                            <FaFacebook />
                        </a>
                    </div>
                </div>

                <div className="border-t border-gray-700 mt-8 pt-5 text-center text-sm text-gray-500">
                    © {new Date().getFullYear()} rimon.dev — All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default Footer;
