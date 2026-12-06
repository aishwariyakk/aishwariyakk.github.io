import React, { useRef } from "react";
import { motion as Motion, useScroll, useTransform } from "framer-motion";
import { FaBriefcase, FaCheckCircle } from "react-icons/fa";
import { PROFILE } from "../constants";
import "./Experience.css";

const Experience = () => {
    const timelineRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: timelineRef,
        offset: ["start 80%", "end 70%"],
    });
    const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <section id="experience" className="section">
            <Motion.div
                className="section-header"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <span className="section-kicker">02 // CAREER TIMELINE</span>
                <h2 className="section-title">
                    Work <span className="gradient-text">Experience</span>
                </h2>
                <p className="section-subtitle">
                    5+ years scaling from FPGA/embedded systems to GCP cloud migrations, enterprise IAM transformations, and GenAI automation.
                </p>
            </Motion.div>

            <div className="timeline-container" ref={timelineRef}>
                <div className="timeline-track">
                    <Motion.div
                        className="timeline-progress"
                        style={{ scaleY: lineScaleY }}
                    />
                </div>

                <div className="timeline-items">
                    {PROFILE.experience.map((exp, index) => (
                        <Motion.div
                            key={index}
                            className="timeline-row"
                            initial={{ opacity: 0, x: 24 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.08 }}
                            viewport={{ once: true, amount: 0.15 }}
                        >
                            <div className="timeline-node">
                                <FaBriefcase />
                            </div>

                            <div className="bento-card experience-card">
                                <div className="card-header">
                                    <div>
                                        <h3 className="exp-role">{exp.role}</h3>
                                        <span className="exp-company">
                                            {exp.company} · {exp.location}
                                        </span>
                                    </div>
                                    <span className="exp-period-badge">{exp.period}</span>
                                </div>

                                {exp.highlights && (
                                    <div className="exp-highlights">
                                        {exp.highlights.map((hl, hIdx) => (
                                            <span key={hIdx} className="exp-highlight-chip">
                                                <FaCheckCircle /> {hl}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                {exp.streams && (
                                    <div className="exp-streams">
                                        {exp.streams.map((stream, sIdx) => (
                                            <span key={sIdx} className="exp-stream-badge">
                                                {stream}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                <ul className="exp-list">
                                    {exp.responsibilities.map((res, i) => {
                                        const colonIdx = res.indexOf(":");
                                        const hasPrefix = colonIdx > 0 && colonIdx < 45;
                                        return (
                                            <li key={i}>
                                                {hasPrefix ? (
                                                    <>
                                                        <strong>{res.slice(0, colonIdx + 1)}</strong>
                                                        {res.slice(colonIdx + 1)}
                                                    </>
                                                ) : (
                                                    res
                                                )}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        </Motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
