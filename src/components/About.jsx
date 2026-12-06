import React, { useEffect, useRef, useState } from "react";
import {
    motion as Motion,
    useInView,
    useScroll,
    useTransform,
    useReducedMotion,
    AnimatePresence,
} from "framer-motion";
import { FaQuoteLeft, FaGlobeAmericas, FaAward, FaSyncAlt } from "react-icons/fa";
import { PROFILE } from "../constants";
import "./About.css";

const AnimatedCounter = ({ target, suffix }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.5 });
    const [val, setVal] = useState(0);

    useEffect(() => {
        if (!inView) return;
        const duration = 1000;
        const start = performance.now();
        let raf;
        const tick = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(eased * target));
            if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [inView, target]);

    return (
        <span ref={ref}>
            {val.toLocaleString()}
            {suffix}
        </span>
    );
};

const About = () => {
    const prefersReduced = useReducedMotion();
    const bentoRef = useRef(null);
    const [deckIdx, setDeckIdx] = useState(0);
    const deck = PROFILE.media.spotlightDeck;

    const { scrollYProgress } = useScroll({
        target: bentoRef,
        offset: ["start end", "end start"],
    });

    const summaryY = useTransform(scrollYProgress, [0, 1], [14, -14]);
    const kpiY = useTransform(scrollYProgress, [0, 1], [30, -30]);

    const cycleDeck = () => {
        setDeckIdx((prev) => (prev + 1) % deck.length);
    };

    return (
        <section id="about" className="section">
            <Motion.div
                className="section-header"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <span className="section-kicker">01 // EXECUTIVE OVERVIEW</span>
                <h2 className="section-title">
                    Engineering <span className="gradient-text">Impact &amp; Proof</span>
                </h2>
                <p className="section-subtitle">
                    Bridging Google Cloud &amp; Agentic AI innovation with zero-error enterprise IAM and Aerospace delivery.
                </p>
            </Motion.div>

            <div className="about-bento" ref={bentoRef}>
                <Motion.div
                    className="bento-card about-summary-card"
                    style={prefersReduced ? undefined : { y: summaryY }}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                >
                    <div className="about-split-inner">
                        <div className="about-copy">
                            <div className="about-card-tag">
                                <FaGlobeAmericas /> BENGALURU · MONTREAL ONSITE
                            </div>
                            <h3 className="bento-heading">Who I Am</h3>
                            <p className="summary-text">{PROFILE.summary}</p>
                        </div>

                        {/* Interactive 3-Card Parallax Photo Stack */}
                        <div className="about-deck-wrap">
                            <button
                                type="button"
                                className="photo-deck-stage"
                                onClick={cycleDeck}
                                aria-label="Cycle featured profile photos"
                            >
                                {deck.map((item, idx) => {
                                    const offset = (idx - deckIdx + deck.length) % deck.length;
                                    const isFront = offset === 0;
                                    const rotate = offset === 0 ? 0 : offset === 1 ? 5 : -5;
                                    const translateX = offset === 0 ? 0 : offset === 1 ? 14 : -14;
                                    const translateY = offset * 8;
                                    const scale = 1 - offset * 0.05;

                                    return (
                                        <Motion.div
                                            key={item.src}
                                            className={`deck-card ${isFront ? "front" : ""}`}
                                            animate={{
                                                rotate,
                                                x: translateX,
                                                y: translateY,
                                                scale,
                                                zIndex: deck.length - offset,
                                                opacity: offset === 2 ? 0.65 : 1,
                                            }}
                                            transition={{
                                                type: "spring",
                                                stiffness: 260,
                                                damping: 24,
                                            }}
                                            whileHover={isFront ? { y: -4, scale: 1.01 } : undefined}
                                        >
                                            <img
                                                src={item.src}
                                                alt={item.caption}
                                                className="deck-card-img"
                                                loading="lazy"
                                            />
                                            <div className="deck-card-overlay">
                                                <span className="deck-tag">{item.tag}</span>
                                            </div>
                                        </Motion.div>
                                    );
                                })}
                            </button>

                            <AnimatePresence mode="wait">
                                <Motion.div
                                    key={deckIdx}
                                    className="deck-caption-row"
                                    initial={{ opacity: 0, y: 4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -4 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <span className="deck-caption">{deck[deckIdx].caption}</span>
                                    <button
                                        type="button"
                                        onClick={cycleDeck}
                                        className="deck-next-btn"
                                    >
                                        <FaSyncAlt /> {deckIdx + 1}/{deck.length}
                                    </button>
                                </Motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </Motion.div>

                <Motion.div
                    className="about-kpi-grid"
                    style={prefersReduced ? undefined : { y: kpiY }}
                >
                    {PROFILE.stats.map((stat, idx) => (
                        <Motion.div
                            key={idx}
                            className="bento-card kpi-tile"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, delay: idx * 0.08 }}
                            viewport={{ once: true }}
                        >
                            <span className="kpi-value">
                                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                            </span>
                            <span className="kpi-label">{stat.label}</span>
                            <span className="kpi-detail">{stat.detail}</span>
                        </Motion.div>
                    ))}
                </Motion.div>
            </div>

            <Motion.div
                className="recognitions-block"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
            >
                <div className="recognitions-header">
                    <FaAward className="rec-icon" />
                    <h3 className="bento-heading">Client &amp; Leadership Recognition</h3>
                </div>
                <div className="recognitions-grid">
                    {PROFILE.recognitions.map((rec, idx) => (
                        <Motion.div
                            key={idx}
                            className="bento-card recognition-card"
                            whileHover={{ y: -4 }}
                            transition={{ type: "spring", stiffness: 280, damping: 24 }}
                        >
                            <FaQuoteLeft className="recognition-quote-icon" />
                            <p className="recognition-text">&ldquo;{rec.quote}&rdquo;</p>
                            <div className="recognition-meta">
                                <span className="recognition-author">{rec.author}</span>
                                <span className="recognition-role">{rec.role}</span>
                            </div>
                        </Motion.div>
                    ))}
                </div>
            </Motion.div>
        </section>
    );
};

export default About;
