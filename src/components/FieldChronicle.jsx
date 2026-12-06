import React, { useState, useMemo, useRef, useEffect } from "react";
import {
    motion as Motion,
    AnimatePresence,
    useScroll,
    useTransform,
    useSpring,
    useReducedMotion,
} from "framer-motion";
import {
    FaCamera,
    FaMapMarkerAlt,
    FaExpandAlt,
    FaTimes,
    FaChevronLeft,
    FaChevronRight,
    FaBriefcase,
    FaGlobeAmericas,
    FaLayerGroup,
} from "react-icons/fa";
import { PROFILE } from "../constants";
import "./FieldChronicle.css";

const FILTER_META = {
    "All Highlights": <FaLayerGroup />,
    "IBM & Onsite": <FaBriefcase />,
    "Montreal & Canada": <FaGlobeAmericas />,
};

const FieldChronicle = () => {
    const prefersReduced = useReducedMotion();
    const [activeFilter, setActiveFilter] = useState("All Highlights");
    const [lightboxItem, setLightboxItem] = useState(null);
    const stageRef = useRef(null);

    const gallery = PROFILE.media.gallery;
    const filters = Object.keys(FILTER_META);

    const filtered = useMemo(() => {
        if (activeFilter === "All Highlights") return gallery;
        return gallery.filter((g) => g.category === activeFilter);
    }, [activeFilter, gallery]);

    // Split into 3 columns for true vertical parallax offset on desktop
    const columns = useMemo(() => {
        const cols = [[], [], []];
        filtered.forEach((item, idx) => {
            cols[idx % 3].push(item);
        });
        return cols;
    }, [filtered]);

    const { scrollYProgress } = useScroll({
        target: stageRef,
        offset: ["start end", "end start"],
    });
    const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

    const col0Y = useTransform(smooth, [0, 1], [26, -26]);
    const col1Y = useTransform(smooth, [0, 1], [-22, 22]);
    const col2Y = useTransform(smooth, [0, 1], [32, -32]);
    const colTransforms = [col0Y, col1Y, col2Y];

    const stepLightbox = (dir) => {
        if (!lightboxItem) return;
        const idx = filtered.findIndex((x) => x.id === lightboxItem.id);
        if (idx === -1) return;
        const nextIdx = (idx + dir + filtered.length) % filtered.length;
        setLightboxItem(filtered[nextIdx]);
    };

    useEffect(() => {
        if (!lightboxItem) return;
        const onKey = (e) => {
            if (e.key === "Escape") setLightboxItem(null);
            if (e.key === "ArrowRight") stepLightbox(1);
            if (e.key === "ArrowLeft") stepLightbox(-1);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    });

    return (
        <section id="field" className="section field-section">
            <Motion.div
                className="section-header"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <span className="section-kicker">
                    <FaCamera /> 03 // ONSITE &amp; GLOBAL DELIVERY
                </span>
                <h2 className="section-title">
                    Field Chronicle: <span className="gradient-text">Montreal &amp; IBM</span>
                </h2>
                <p className="section-subtitle">
                    Moments from my onsite Beluga Dry Run &amp; UAT deployment in Canada, cross-border IBM team collaboration, and life around Montreal.
                </p>
            </Motion.div>

            <div className="field-filters">
                {filters.map((f) => {
                    const isActive = activeFilter === f;
                    return (
                        <button
                            key={f}
                            type="button"
                            onClick={() => setActiveFilter(f)}
                            className={`filter-pill ${isActive ? "active" : ""}`}
                        >
                            {isActive && (
                                <Motion.span
                                    layoutId="field-filter-bg"
                                    className="filter-pill-bg"
                                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                                />
                            )}
                            <span className="filter-pill-inner">
                                {FILTER_META[f]}
                                {f}
                            </span>
                        </button>
                    );
                })}
            </div>

            <div className="field-parallax-grid" ref={stageRef}>
                {columns.map((colItems, colIdx) => (
                    <Motion.div
                        key={colIdx}
                        className="field-parallax-col"
                        style={
                            prefersReduced
                                ? undefined
                                : { y: colTransforms[colIdx] }
                        }
                    >
                        <AnimatePresence mode="popLayout">
                            {colItems.map((item) => (
                                <Motion.figure
                                    layout
                                    key={item.id}
                                    className={`field-card span-${item.span}`}
                                    onClick={() => setLightboxItem(item)}
                                    initial={{ opacity: 0, scale: 0.96, y: 16 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.35 }}
                                    whileHover={{ y: -4 }}
                                >
                                    <img
                                        src={item.src}
                                        alt={item.title}
                                        className="field-card-img"
                                        loading="lazy"
                                    />
                                    <div className="field-card-top">
                                        <span className="field-coord-pill">{item.coords}</span>
                                        <span className="field-expand-btn" aria-hidden="true">
                                            <FaExpandAlt />
                                        </span>
                                    </div>
                                    <figcaption className="field-card-caption">
                                        <div className="field-loc">
                                            <FaMapMarkerAlt /> {item.location}
                                        </div>
                                        <div className="field-title">{item.title}</div>
                                    </figcaption>
                                </Motion.figure>
                            ))}
                        </AnimatePresence>
                    </Motion.div>
                ))}
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {lightboxItem && (
                    <Motion.div
                        className="lightbox-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setLightboxItem(null)}
                    >
                        <Motion.div
                            className="lightbox-modal"
                            role="dialog"
                            aria-modal="true"
                            aria-label={lightboxItem.title}
                            initial={{ opacity: 0, scale: 0.94, y: 14 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.94, y: 14 }}
                            transition={{ type: "spring", stiffness: 320, damping: 28 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="lightbox-media">
                                <img
                                    src={lightboxItem.src}
                                    alt={lightboxItem.title}
                                    className="lightbox-img"
                                />
                            </div>
                            <div className="lightbox-info">
                                <div className="lightbox-top">
                                    <span className="project-cat-badge">{lightboxItem.coords}</span>
                                    <button
                                        type="button"
                                        className="proj-modal-close"
                                        onClick={() => setLightboxItem(null)}
                                        aria-label="Close photo lightbox"
                                    >
                                        <FaTimes />
                                    </button>
                                </div>
                                <h3 className="lightbox-title">{lightboxItem.title}</h3>
                                <div className="lightbox-loc">
                                    <FaMapMarkerAlt /> {lightboxItem.location} · {lightboxItem.category}
                                </div>
                                <p className="lightbox-story">{lightboxItem.story}</p>

                                <div className="lightbox-nav">
                                    <button
                                        type="button"
                                        className="btn-outline"
                                        onClick={() => stepLightbox(-1)}
                                    >
                                        <FaChevronLeft /> Previous
                                    </button>
                                    <button
                                        type="button"
                                        className="btn-outline"
                                        onClick={() => stepLightbox(1)}
                                    >
                                        Next <FaChevronRight />
                                    </button>
                                </div>
                            </div>
                        </Motion.div>
                    </Motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default FieldChronicle;
