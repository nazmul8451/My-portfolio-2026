"use client";
import React from "react";
import Link from "next/link";

const NotFound = () => {
    return (
        <div className="relative min-h-screen bg-ink text-bone flex flex-col items-center justify-center overflow-hidden px-4 text-center">
            <div className="absolute inset-0 grid place-items-center pointer-events-none" aria-hidden>
                <span className="display text-[45vw] text-stroke opacity-10">404</span>
            </div>
            <p className="relative label text-ash">Error 404 — page not found</p>
            <h1 className="relative display uppercase text-6xl sm:text-8xl mt-6">
                Lost in
                <br />
                <span className="serif normal-case text-ember">the scroll.</span>
            </h1>
            <p className="relative text-ash mt-6 max-w-md">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
            <Link href="/" className="relative mt-10 rounded-full bg-ember text-ink px-7 py-3.5 font-semibold hover:bg-bone transition-colors">
                Take me home ↗
            </Link>
        </div>
    );
};

export default NotFound;
