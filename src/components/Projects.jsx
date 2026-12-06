import React, { useState, useMemo, useEffect, useRef } from "react";
import {
    motion as Motion,
    AnimatePresence,
    useScroll,
    useTransform,
    useReducedMotion,
} from "framer-motion";
import {
    FaCloud,
    FaRobot,
    FaShieldAlt,
    FaMicrochip,
    FaLayerGroup,
    FaTimes,
    FaArrowRight,
    FaSitemap,
    FaChartLine,
    FaGithub,
} from "react-icons/fa";
import { PROFILE } from "../constants";
import "./Projects.css";

const CATEGORY_META = {
    All: { icon: <FaLayerGroup /> },
    "Google Cloud & FDE": { icon: <FaCloud /> },
    "GenAI & LLM": { icon: <FaRobot /> },
    "Enterprise & IAM": { icon: <FaShieldAlt /> },
    "Research & Embedded": { icon: <FaMicrochip /> },
};

const Projects = ({ selectedProject, onSelectProject }) => {
    const prefersReduced = useReducedMotion();
    const [activeCategory, setActiveCategory] = useState("All");
    const categories = Object.keys(CATEGORY_META);
    const sectionRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });
    const headerY = useTransform(scrollYProgress, [0, 1], [18, -18]);

    const filteredProjects = useMemo(() => {
        if (activeCategory === "All") return PROFILE.projects;
        return PROFILE.projects.filter((p) => p.category === activeCategory);
    }, [activeCategory]);

    useEffect(() => {
        if (!selectedProject) return;
        const onKey = (e) => {
            if (e.key === "Escape") onSelectProject(null);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [selectedProject, onSelectProject]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };

    return (
        <section id="projects" className="section" ref={sectionRef}>
            <Motion.div
                className="section-header"
                style={prefersReduced ? undefined : { y: headerY }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <span className="section-kicker">05 // CASE STUDIES &amp; BUILDS</span>
                <h2 className="section-title">
                    Featured <span className="gradient-text">Projects &amp; FDE Work</span>
                </h2>
                <p className="section-subtitle">
                    Click any card to inspect the system architecture, engineering decisions, and verified outcomes.
                </p>
            </Motion.div>

            <div className="project-filters">
                {categories.map((cat) => {
                    const isActive = activeCategory === cat;
                    return (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => setActiveCategory(cat)}
                            className={`filter-pill ${isActive ? "active" : ""}`}
                        >
                            {isActive && (
                                <Motion.span
                                    layoutId="project-filter-bg"
                                    className="filter-pill-bg"
                                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                                />
                            )}
                            <span className="filter-pill-inner">
                                {CATEGORY_META[cat].icon}
                                {cat}
                            </span>
                        </button>
                    );
                })}
            </div>

            <Motion.div layout className="projects-grid">
                <AnimatePresence mode="popLayout">
                    {filteredProjects.map((project, index) => (
                        <Motion.article
                            layout
                            key={project.id}
                            className={`bento-card project-card spotlight-card ${
                                index === 0 && activeCategory === "All" ? "project-featured" : ""
                            }`}
                            onMouseMove={handleMouseMove}
                            onClick={() => onSelectProject(project)}
                            initial={{ opacity: 0, y: 20, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.96 }}
                            transition={{ duration: 0.3 }}
                            whileHover={{ y: -5 }}
                        >
                            <div className="project-top-row">
                                <span className="project-cat-badge">
                                    {CATEGORY_META[project.category]?.icon}
                                    {project.category}
                                </span>
                                <span className="project-period">{project.period}</span>
                            </div>

                            <h3 className="project-title">{project.title}</h3>
                            <div className="project-highlight">{project.highlight}</div>
                            <p className="project-desc">{project.description}</p>

                            <div className="tech-stack">
                                {project.tech.map((t, idx) => (
                                    <span key={idx} className="tech-tag">
                                        {t}
                                    </span>
                                ))}
                            </div>

                            <div className="project-footer-cta">
                                <span>Inspect Architecture</span>
                                <FaArrowRight />
                            </div>
                        </Motion.article>
                    ))}
                </AnimatePresence>
            </Motion.div>

            {/* Architecture Deep-Dive Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <Motion.div
                        className="proj-modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => onSelectProject(null)}
                    >
                        <Motion.div
                            className="proj-modal"
                            role="dialog"
                            aria-modal="true"
                            aria-label={selectedProject.title}
                            initial={{ opacity: 0, scale: 0.95, y: 16 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 16 }}
                            transition={{ type: "spring", stiffness: 330, damping: 28 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="proj-modal-header">
                                <div>
                                    <span className="project-cat-badge">
                                        {CATEGORY_META[selectedProject.category]?.icon}
                                        {selectedProject.category} · {selectedProject.period}
                                    </span>
                                    <h3 className="proj-modal-title">{selectedProject.title}</h3>
                                </div>
                                <button
                                    type="button"
                                    className="proj-modal-close"
                                    onClick={() => onSelectProject(null)}
                                    aria-label="Close project details"
                                >
                                    <FaTimes />
                                </button>
                            </div>

                            <div className="proj-modal-highlight">
                                {selectedProject.highlight}
                            </div>

                            <p className="proj-modal-desc">{selectedProject.description}</p>

                            <div className="proj-modal-blocks">
                                <div className="proj-detail-box">
                                    <div className="proj-detail-label">
                                        <FaSitemap /> Architecture &amp; Technical Execution
                                    </div>
                                    <p>{selectedProject.architecture}</p>
                                </div>
                                <div className="proj-detail-box">
                                    <div className="proj-detail-label">
                                        <FaChartLine /> Verified Outcomes &amp; Impact
                                    </div>
                                    <p>{selectedProject.impact}</p>
                                </div>
                            </div>

                            <div className="tech-stack">
                                {selectedProject.tech.map((t, idx) => (
                                    <span key={idx} className="tech-tag">
                                        {t}
                                    </span>
                                ))}
                            </div>

                            {selectedProject.repos && selectedProject.repos.length > 0 && (
                                <div className="proj-modal-repos">
                                    <div className="proj-detail-label">
                                        <FaGithub /> GitHub Repositories
                                    </div>
                                    <div className="repo-links-wrap">
                                        {selectedProject.repos.map((r) => (
                                            <a
                                                key={r.name}
                                                href={r.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="repo-link-pill"
                                            >
                                                <FaGithub /> {r.name}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </Motion.div>
                    </Motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
