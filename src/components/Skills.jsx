import React from "react";
import { motion as Motion } from "framer-motion";
import { FaCloud, FaShieldAlt, FaCode, FaCogs } from "react-icons/fa";
import { PROFILE } from "../constants";
import "./Skills.css";

const CATEGORY_ICONS = [
    <FaCloud key="cloud" />,
    <FaShieldAlt key="iam" />,
    <FaCode key="code" />,
    <FaCogs key="ops" />,
];

const Skills = () => {
    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };

    return (
        <section id="skills" className="section">
            <Motion.div
                className="section-header"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <span className="section-kicker">04 // TECH MATRIX</span>
                <h2 className="section-title">
                    Technical <span className="gradient-text">Arsenal</span>
                </h2>
                <p className="section-subtitle">
                    End-to-end engineering stack spanning Google Cloud, Agentic AI &amp; LLMs, Enterprise IAM, SAP SuccessFactors, and Automation.
                </p>
            </Motion.div>

            <div className="skills-container">
                {Object.entries(PROFILE.skills).map(([category, skills], index) => (
                    <Motion.div
                        key={category}
                        className="bento-card skills-category spotlight-card"
                        onMouseMove={handleMouseMove}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: index * 0.08 }}
                        viewport={{ once: true }}
                    >
                        <div className="category-head">
                            <span className="category-icon">{CATEGORY_ICONS[index % CATEGORY_ICONS.length]}</span>
                            <h3 className="category-title">{category}</h3>
                        </div>
                        <div className="skills-list">
                            {skills.map((skill, idx) => (
                                <span key={idx} className="skill-tag">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </Motion.div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
