"use client";

const ITEMS = ["Flutter", "Dart", "Firebase", "REST & Sockets", "Shorebird OTA", "GetX", "Provider", "Play Store", "App Store", "Figma"];

const Row = ({ reverse, className, speed }) => (
    <div className={`overflow-hidden py-4 sm:py-5 ${className}`}>
        <div className={`marquee-track ${reverse ? "reverse" : ""}`} style={{ "--marquee-speed": speed }}>
            {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
                    {ITEMS.map((item) => (
                        <span key={item} className="flex items-center display uppercase text-4xl sm:text-6xl px-5 sm:px-8 whitespace-nowrap">
                            {item}
                            <span className="ml-10 sm:ml-16 text-[0.6em]">✺</span>
                        </span>
                    ))}
                </div>
            ))}
        </div>
    </div>
);

// Two crossed tape strips between the hero and the about section.
const MarqueeBand = () => (
    <div className="relative h-[180px] sm:h-[260px] flex items-center overflow-hidden">
        <Row reverse speed="45s" className="absolute inset-x-[-5%] bg-ink-3 text-bone/30 rotate-[3deg]" />
        <Row speed="35s" className="absolute inset-x-[-5%] bg-ember text-ink -rotate-[2.5deg] shadow-[0_20px_60px_rgba(255,77,28,0.25)]" />
    </div>
);

export default MarqueeBand;
