import React, { useEffect, useState } from "react";

const ElectricBackground = () => {
    const [pos, setPos] = useState({ x: -1000, y: -1000 });

    useEffect(() => {
        const prefersReduced =
            typeof window !== "undefined" &&
            window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReduced) return;

        const handleMove = (e) => {
            setPos({ x: e.clientX, y: e.clientY });
        };
        const handleLeave = () => {
            setPos({ x: -1000, y: -1000 });
        };

        window.addEventListener("mousemove", handleMove, { passive: true });
        window.addEventListener("mouseleave", handleLeave);
        return () => {
            window.removeEventListener("mousemove", handleMove);
            window.removeEventListener("mouseleave", handleLeave);
        };
    }, []);

    return (
        <div
            aria-hidden="true"
            style={{
                position: "fixed",
                inset: 0,
                pointerEvents: "none",
                zIndex: 0,
                background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(37, 99, 235, 0.045), transparent 70%)`,
                transition: "background 0.12s ease-out",
            }}
        />
    );
};

export default ElectricBackground;
