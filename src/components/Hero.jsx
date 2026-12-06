import React, { useState, useEffect, useRef } from "react";
import {
    motion as Motion,
    AnimatePresence,
    useScroll,
    useTransform,
    useSpring,
    useMotionValue,
    useReducedMotion,
} from "framer-motion";
import { FaArrowRight, FaFilePdf, FaTerminal } from "react-icons/fa";
import { PROFILE } from "../constants";
import MissionProfile from "./MissionProfile";
import "./Hero.css";

const Hero = ({ onOpenPalette }) => {
    const prefersReduced = useReducedMotion();
    const [roleIndex, setRoleIndex] = useState(0);
    const heroRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"],
    });

    const contentY = useTransform(scrollYProgress, [0, 1], [0, -48]);
    const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.3]);
    const consoleY = useTransform(scrollYProgress, [0, 1], [0, 68]);

    // Subtle 3D mouse-tilt parallax for the Architecture Blueprint Console
    const tiltXRaw = useMotionValue(0);
    const tiltYRaw = useMotionValue(0);
    const rotateX = useSpring(tiltXRaw, { stiffness: 180, damping: 24 });
    const rotateY = useSpring(tiltYRaw, { stiffness: 180, damping: 24 });

    const handleConsoleMove = (e) => {
        if (prefersReduced) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        tiltXRaw.set(-py * 6);
        tiltYRaw.set(px * 6);
    };

    const handleConsoleLeave = () => {
        tiltXRaw.set(0);
        tiltYRaw.set(0);
    };

    useEffect(() => {
        const timer = setInterval(() => {
            setRoleIndex((prev) => (prev + 1) % PROFILE.rolesCycle.length);
        }, 3200);
        return () => clearInterval(timer);
    }, []);

    return (
        <section id="home" className="hero" ref={heroRef}>
            <div className="hero-grid">
                <Motion.div
                    className="hero-content"
                    style={
                        prefersReduced
                            ? undefined
                            : { y: contentY, opacity: contentOpacity }
                    }
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                >
                    <div className="hero-identity-row">
                        <Motion.div
                            className="hero-avatar-frame"
                            whileHover={{ scale: 1.05, rotate: -2 }}
                            transition={{ type: "spring", stiffness: 320, damping: 20 }}
                        >
                            <img
                                src={PROFILE.media.avatar}
                                alt="Aishwariya K. K. at IBM Montreal"
                                className="hero-avatar-img"
                            />
                            <span className="hero-avatar-dot" aria-hidden="true" />
                        </Motion.div>

                        <div className="hero-status-pill">
                            <span className="status-beacon" />
                            <span>{PROFILE.statusBadge}</span>
                        </div>
                    </div>

                    <h1 className="hero-name">{PROFILE.name}</h1>

                    <div className="hero-role-wrap">
                        <AnimatePresence mode="wait">
                            <Motion.h2
                                key={roleIndex}
                                className="hero-role"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <span className="gradient-text">
                                    {PROFILE.rolesCycle[roleIndex]}
                                </span>
                            </Motion.h2>
                        </AnimatePresence>
                    </div>

                    <p className="hero-description">{PROFILE.heroTagline}</p>

                    <div className="hero-buttons">
                        <a href="#projects" className="btn-primary">
                            Explore Architecture &amp; Work <FaArrowRight />
                        </a>
                        <a
                            href={PROFILE.contact.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline btn-resume"
                        >
                            <FaFilePdf /> One-Page Resume
                        </a>
                        <button
                            type="button"
                            onClick={onOpenPalette}
                            className="btn-outline"
                        >
                            <FaTerminal /> Quick Jump (⌘K)
                        </button>
                    </div>

                    <div className="hero-credential-strip">
                        <span>4x Google Cloud Certified</span>
                        <span>·</span>
                        <span>2x IBM Cloud Hero</span>
                        <span>·</span>
                        <span>IEEE TENCON 2025</span>
                        <span>·</span>
                        <span>Montreal Onsite</span>
                    </div>
                </Motion.div>

                <Motion.div
                    className="hero-console-perspective"
                    style={prefersReduced ? undefined : { y: consoleY }}
                    initial={{ opacity: 0, scale: 0.96, y: 22 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                    onMouseMove={handleConsoleMove}
                    onMouseLeave={handleConsoleLeave}
                >
                    <Motion.div
                        className="hero-console-tilt"
                        style={prefersReduced ? undefined : { rotateX, rotateY }}
                    >
                        <MissionProfile />
                    </Motion.div>
                </Motion.div>
            </div>
        </section>
    );
};

export default Hero;
