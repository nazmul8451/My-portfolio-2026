"use client";
import { useEffect } from "react";

export default function CodeProtection() {
    useEffect(() => {
        // Disable Right-Click Context Menu
        const handleContextMenu = (e) => {
            e.preventDefault();
        };

        // Disable Developer Tools & View Source Keyboard Shortcuts
        const handleKeyDown = (e) => {
            // F12 key
            if (e.keyCode === 123 || e.key === "F12") {
                e.preventDefault();
                return false;
            }

            // Ctrl+Shift+I (Inspect), Ctrl+Shift+J (Console), Ctrl+Shift+C (Element picker)
            // Ctrl+U (View Source), Ctrl+S (Save page)
            if (e.ctrlKey || e.metaKey) {
                const key = e.key.toLowerCase();
                if (
                    (e.shiftKey && (key === "i" || key === "j" || key === "c")) ||
                    key === "u" ||
                    key === "s"
                ) {
                    e.preventDefault();
                    return false;
                }
            }
        };

        // Disable Image Dragging
        const handleDragStart = (e) => {
            if (e.target.tagName === "IMG") {
                e.preventDefault();
            }
        };

        document.addEventListener("contextmenu", handleContextMenu);
        document.addEventListener("keydown", handleKeyDown);
        document.addEventListener("dragstart", handleDragStart);

        return () => {
            document.removeEventListener("contextmenu", handleContextMenu);
            document.removeEventListener("keydown", handleKeyDown);
            document.removeEventListener("dragstart", handleDragStart);
        };
    }, []);

    return null;
}
