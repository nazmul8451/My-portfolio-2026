"use client";
import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

// Elements can set data-cursor="View" (or any short word) to show a labelled cursor.
const CustomCursor = () => {
    const x = useMotionValue(-100);
    const y = useMotionValue(-100);
    const ringX = useSpring(x, { damping: 30, stiffness: 300, mass: 0.5 });
    const ringY = useSpring(y, { damping: 30, stiffness: 300, mass: 0.5 });

    const [visible, setVisible] = useState(false);
    const [mode, setMode] = useState("default");
    const [label, setLabel] = useState("");

    useEffect(() => {
        const move = (e) => {
            x.set(e.clientX);
            y.set(e.clientY);
            setVisible(true);
        };
        const over = (e) => {
            const labelled = e.target.closest?.("[data-cursor]");
            if (labelled) {
                setMode("label");
                setLabel(labelled.getAttribute("data-cursor"));
                return;
            }
            if (e.target.closest?.("a, button, input, textarea, [role=button]")) {
                setMode("hover");
                return;
            }
            setMode("default");
        };
        const leave = () => setVisible(false);

        window.addEventListener("mousemove", move);
        document.addEventListener("mouseover", over);
        document.addEventListener("mouseleave", leave);
        return () => {
            window.removeEventListener("mousemove", move);
            document.removeEventListener("mouseover", over);
            document.removeEventListener("mouseleave", leave);
        };
    }, [x, y]);

    const size = mode === "label" ? 96 : mode === "hover" ? 56 : 34;

    return (
        <div className={`hidden lg:block pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`}>
            {/* Ring */}
            <motion.div
                className="fixed top-0 left-0 rounded-full border flex items-center justify-center"
                style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
                animate={{
                    width: size,
                    height: size,
                    backgroundColor: mode === "label" ? "#ff4d1c" : "rgba(242,237,228,0)",
                    borderColor: mode === "default" ? "rgba(242,237,228,0.35)" : "rgba(255,77,28,0.9)",
                }}
                transition={{ type: "spring", damping: 22, stiffness: 260 }}
            >
                {mode === "label" && (
                    <span className="label text-ink font-bold text-[0.65rem]">{label}</span>
                )}
            </motion.div>
            {/* Dot */}
            <motion.div
                className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-ember"
                style={{ x, y, translateX: "-50%", translateY: "-50%" }}
                animate={{ scale: mode === "label" ? 0 : 1 }}
            />
        </div>
    );
};

export default CustomCursor;
