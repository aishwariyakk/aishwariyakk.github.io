import React, { useState, useEffect, useMemo } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import {
    FaSearch,
    FaArrowRight,
    FaFilePdf,
    FaLinkedin,
    FaEnvelope,
    FaTerminal,
    FaTimes,
} from "react-icons/fa";
import { PROFILE } from "../constants";
import "./CommandPalette.css";

const CommandPalette = ({ isOpen, onClose, onSelectProject }) => {
    const [query, setQuery] = useState("");
    const [activeIdx, setActiveIdx] = useState(0);

    const actions = useMemo(() => {
        const navItems = [
            { id: "nav-home", group: "Navigate", label: "Home & Telemetry", hint: "#home", href: "#home" },
            { id: "nav-about", group: "Navigate", label: "About & Recognition", hint: "#about", href: "#about" },
            { id: "nav-exp", group: "Navigate", label: "Work Experience Timeline", hint: "#experience", href: "#experience" },
            { id: "nav-field", group: "Navigate", label: "Field Chronicle: Montreal & IBM Photos", hint: "#field", href: "#field" },
            { id: "nav-skills", group: "Navigate", label: "Cloud, GenAI & IAM Stack", hint: "#skills", href: "#skills" },
            { id: "nav-proj", group: "Navigate", label: "Projects & Architecture", hint: "#projects", href: "#projects" },
            { id: "nav-cred", group: "Navigate", label: "Certifications, Awards & IEEE Research", hint: "#education", href: "#education" },
            { id: "nav-contact", group: "Navigate", label: "Contact", hint: "#contact", href: "#contact" },
        ];

        const projectItems = PROFILE.projects.map((p) => ({
            id: `proj-${p.id}`,
            group: "Project Case Study",
            label: p.title,
            hint: p.category,
            project: p,
        }));

        const quickItems = [
            {
                id: "act-resume",
                group: "Actions",
                label: "Open One-Page LaTeX Resume (PDF)",
                hint: "PDF",
                external: PROFILE.contact.resumeUrl,
                icon: <FaFilePdf />,
            },
            {
                id: "act-linkedin",
                group: "Actions",
                label: "Open LinkedIn Profile",
                hint: "linkedin.com/in/aishwariyakk",
                external: PROFILE.contact.linkedin,
                icon: <FaLinkedin />,
            },
            {
                id: "act-email",
                group: "Actions",
                label: `Email ${PROFILE.contact.email}`,
                hint: "mailto",
                external: `mailto:${PROFILE.contact.email}`,
                icon: <FaEnvelope />,
            },
        ];

        return [...quickItems, ...projectItems, ...navItems];
    }, []);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return actions;
        return actions.filter(
            (item) =>
                item.label.toLowerCase().includes(q) ||
                item.group.toLowerCase().includes(q) ||
                (item.hint && item.hint.toLowerCase().includes(q))
        );
    }, [actions, query]);

    const clampedIdx = filtered.length ? Math.min(activeIdx, filtered.length - 1) : 0;

    const triggerItem = (item) => {
        if (!item) return;
        if (item.external) {
            window.open(item.external, "_blank", "noopener,noreferrer");
            onClose();
            return;
        }
        if (item.project) {
            onClose();
            onSelectProject(item.project);
            const el = document.querySelector("#projects");
            if (el) el.scrollIntoView({ behavior: "smooth" });
            return;
        }
        if (item.href) {
            onClose();
            const el = document.querySelector(item.href);
            if (el) el.scrollIntoView({ behavior: "smooth" });
        }
    };

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                onClose();
            } else if (e.key === "ArrowDown") {
                e.preventDefault();
                setActiveIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
            } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActiveIdx((prev) =>
                    filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
                );
            } else if (e.key === "Enter" && filtered[clampedIdx]) {
                e.preventDefault();
                triggerItem(filtered[clampedIdx]);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    });

    return (
        <AnimatePresence>
            {isOpen && (
                <Motion.div
                    className="cmd-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <Motion.div
                        className="cmd-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Quick command palette"
                        initial={{ opacity: 0, scale: 0.96, y: -12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: -12 }}
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="cmd-input-row">
                            <FaSearch className="cmd-search-icon" />
                            <input
                                autoFocus
                                type="text"
                                value={query}
                                onChange={(e) => {
                                    setQuery(e.target.value);
                                    setActiveIdx(0);
                                }}
                                placeholder="Search projects, GCP/FDE work, IEEE paper, or actions..."
                                className="cmd-input"
                            />
                            <button className="cmd-close-btn" onClick={onClose} aria-label="Close palette">
                                <FaTimes />
                            </button>
                        </div>

                        <div className="cmd-list">
                            {filtered.length === 0 ? (
                                <div className="cmd-empty">No matching items found.</div>
                            ) : (
                                filtered.map((item, idx) => (
                                    <button
                                        key={item.id}
                                        className={`cmd-item ${idx === clampedIdx ? "active" : ""}`}
                                        onMouseEnter={() => setActiveIdx(idx)}
                                        onClick={() => triggerItem(item)}
                                    >
                                        <div className="cmd-item-left">
                                            <span className="cmd-item-icon">
                                                {item.icon || <FaTerminal />}
                                            </span>
                                            <div>
                                                <div className="cmd-item-label">{item.label}</div>
                                                <div className="cmd-item-group">{item.group}</div>
                                            </div>
                                        </div>
                                        <div className="cmd-item-right">
                                            <span className="cmd-item-hint">{item.hint}</span>
                                            <FaArrowRight className="cmd-arrow" />
                                        </div>
                                    </button>
                                ))
                            )}
                        </div>

                        <div className="cmd-footer">
                            <span>↑↓ Navigate</span>
                            <span>↵ Open</span>
                            <span>ESC Close</span>
                        </div>
                    </Motion.div>
                </Motion.div>
            )}
        </AnimatePresence>
    );
};

export default CommandPalette;
