import React from "react";
import { motion as Motion, useScroll, useSpring, useTransform, useReducedMotion } from "framer-motion";
import "./ParallaxBackground.css";

const ParallaxBackground = () => {
    const prefersReduced = useReducedMotion();
    const { scrollYProgress } = useScroll();
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 90,
        damping: 26,
        restDelta: 0.001,
    });

    // Multi-depth vertical parallax speeds
    const gridY = useTransform(smoothProgress, [0, 1], [0, -120]);
    const washTopY = useTransform(smoothProgress, [0, 1], [0, 260]);
    const washMidY = useTransform(smoothProgress, [0, 1], [0, -340]);

    // Vector wireframe parallax & rotation
    const orbitalY = useTransform(smoothProgress, [0, 1], [0, -280]);
    const orbitalRotate = useTransform(smoothProgress, [0, 1], [0, 135]);
    const orbitalScale = useTransform(smoothProgress, [0, 0.5, 1], [1, 1.08, 0.94]);

    const meshY = useTransform(smoothProgress, [0, 1], [80, -380]);
    const meshRotate = useTransform(smoothProgress, [0, 1], [-8, 18]);

    const waveY = useTransform(smoothProgress, [0, 1], [140, -220]);
    const edgeCoordsY = useTransform(smoothProgress, [0, 1], [0, -420]);

    return (
        <div className="parallax-wrapper" aria-hidden="true">
            {/* Layer 1: Architectural Blueprint Grid (Slowest depth) */}
            <Motion.div
                className="parallax-grid"
                style={prefersReduced ? undefined : { y: gridY }}
            />

            {/* Layer 1B: Soft Editorial Sky & Indigo Washes */}
            <Motion.div
                className="parallax-wash wash-top"
                style={prefersReduced ? undefined : { y: washTopY }}
            />
            <Motion.div
                className="parallax-wash wash-mid"
                style={prefersReduced ? undefined : { y: washMidY }}
            />

            {/* Layer 2A: Orbital Agentic Vector Ring (Top Right) */}
            <Motion.div
                className="parallax-vector vector-orbital"
                style={
                    prefersReduced
                        ? undefined
                        : { y: orbitalY, rotate: orbitalRotate, scale: orbitalScale }
                }
            >
                <svg viewBox="0 0 420 420" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle
                        cx="210"
                        cy="210"
                        r="185"
                        stroke="rgba(37, 99, 235, 0.14)"
                        strokeWidth="1"
                        strokeDasharray="6 8"
                    />
                    <circle
                        cx="210"
                        cy="210"
                        r="138"
                        stroke="rgba(79, 70, 229, 0.14)"
                        strokeWidth="1"
                    />
                    <circle
                        cx="210"
                        cy="210"
                        r="84"
                        stroke="rgba(37, 99, 235, 0.1)"
                        strokeWidth="1"
                        strokeDasharray="3 6"
                    />
                    <circle cx="210" cy="25" r="5" fill="rgba(37, 99, 235, 0.35)" />
                    <circle cx="348" cy="210" r="4" fill="rgba(79, 70, 229, 0.35)" />
                    <circle cx="126" cy="294" r="3.5" fill="rgba(5, 150, 105, 0.35)" />
                    <path
                        d="M210 25 L348 210 L126 294 Z"
                        stroke="rgba(37, 99, 235, 0.08)"
                        strokeWidth="1"
                    />
                </svg>
            </Motion.div>

            {/* Layer 2B: Cloud & Data Flow Bezier Splines (Mid Left) */}
            <Motion.div
                className="parallax-vector vector-mesh"
                style={prefersReduced ? undefined : { y: meshY, rotate: meshRotate }}
            >
                <svg viewBox="0 0 360 360" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <Motion.path
                        d="M24 270 C90 210, 125 90, 210 120 C280 145, 290 65, 340 40"
                        stroke="rgba(37, 99, 235, 0.18)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0.2, opacity: 0.4 }}
                        animate={
                            prefersReduced
                                ? undefined
                                : { pathLength: [0.3, 1, 0.3], opacity: [0.4, 0.9, 0.4] }
                        }
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <Motion.path
                        d="M14 310 C105 265, 165 180, 240 205 C305 225, 320 140, 352 110"
                        stroke="rgba(79, 70, 229, 0.14)"
                        strokeWidth="1.2"
                        strokeDasharray="5 7"
                    />
                    <rect
                        x="188"
                        y="104"
                        width="44"
                        height="44"
                        rx="10"
                        stroke="rgba(37, 99, 235, 0.22)"
                        strokeWidth="1.2"
                        fill="rgba(239, 246, 255, 0.45)"
                    />
                    <rect
                        x="86"
                        y="196"
                        width="32"
                        height="32"
                        rx="8"
                        stroke="rgba(79, 70, 229, 0.2)"
                        strokeWidth="1.2"
                        fill="rgba(255, 255, 255, 0.5)"
                    />
                    <circle cx="210" cy="126" r="4" fill="rgba(37, 99, 235, 0.4)" />
                    <circle cx="102" cy="212" r="3.5" fill="rgba(79, 70, 229, 0.4)" />
                </svg>
            </Motion.div>

            {/* Layer 2C: VLSI / Signal Waveform Trace (Lower Right) */}
            <Motion.div
                className="parallax-vector vector-wave"
                style={prefersReduced ? undefined : { y: waveY }}
            >
                <svg viewBox="0 0 380 180" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M10 120 H70 V60 H130 V120 H195 V40 H265 V120 H370"
                        stroke="rgba(5, 150, 105, 0.16)"
                        strokeWidth="1.4"
                    />
                    <path
                        d="M10 145 H105 V95 H165 V145 H235 V80 H310 V145 H370"
                        stroke="rgba(37, 99, 235, 0.12)"
                        strokeWidth="1"
                        strokeDasharray="4 6"
                    />
                    <circle cx="195" cy="40" r="3.5" fill="rgba(5, 150, 105, 0.4)" />
                    <circle cx="265" cy="120" r="3.5" fill="rgba(37, 99, 235, 0.35)" />
                </svg>
            </Motion.div>

            {/* Layer 3: Foreground Telemetry Coordinates (Wide screens, fastest layer) */}
            <Motion.div
                className="parallax-coords coords-left"
                style={prefersReduced ? undefined : { y: edgeCoordsY }}
            >
                <span>BLR · 12.9716° N</span>
                <span>MTL · 45.5017° N</span>
                <span>GCP // FDE // IAM</span>
            </Motion.div>

            <Motion.div
                className="parallax-coords coords-right"
                style={prefersReduced ? undefined : { y: edgeCoordsY }}
            >
                <span>UPTIME · 98.0%</span>
                <span>NPS · 10 / 10</span>
                <span>IEEE TENCON '25</span>
            </Motion.div>
        </div>
    );
};

export default ParallaxBackground;
