import React from "react";
import { motion as Motion } from "framer-motion";
import {
    FaCertificate,
    FaTrophy,
    FaBookOpen,
    FaGraduationCap,
    FaExternalLinkAlt,
} from "react-icons/fa";
import { PROFILE } from "../constants";
import "./Education.css";

const Education = () => {
    return (
        <section id="education" className="section">
            <Motion.div
                className="section-header"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <span className="section-kicker">06 // CREDENTIALS &amp; RESEARCH</span>
                <h2 className="section-title">
                    Certifications, <span className="gradient-text">Honors &amp; Publications</span>
                </h2>
                <p className="section-subtitle">
                    Verified multi-cloud &amp; Gemini Enterprise credentials, IBM Cloud Hero honors, and peer-reviewed IEEE / Springer research.
                </p>
            </Motion.div>

            <div className="credentials-bento">
                {/* Certifications */}
                <Motion.div
                    className="bento-card cred-panel"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="panel-head">
                        <span className="panel-icon"><FaCertificate /></span>
                        <h3 className="panel-title">Certifications</h3>
                    </div>
                    <div className="cert-grid">
                        {PROFILE.certifications.map((cert, idx) => (
                            <div key={idx} className={`cert-pill tier-${cert.tier}`}>
                                <span className="cert-name">{cert.name}</span>
                                <span className="cert-date">{cert.date}</span>
                            </div>
                        ))}
                    </div>
                </Motion.div>

                {/* Honors & Awards */}
                <Motion.div
                    className="bento-card cred-panel"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 }}
                    viewport={{ once: true }}
                >
                    <div className="panel-head">
                        <span className="panel-icon award-icon"><FaTrophy /></span>
                        <h3 className="panel-title">Honors &amp; Awards</h3>
                    </div>
                    <div className="awards-list">
                        {PROFILE.awards.map((award, idx) => (
                            <div key={idx} className="award-item">
                                <div className="award-title">{award.title}</div>
                                <div className="award-detail">{award.detail}</div>
                            </div>
                        ))}
                    </div>
                </Motion.div>

                {/* Peer-Reviewed Publications */}
                <Motion.div
                    className="bento-card cred-panel"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="panel-head">
                        <span className="panel-icon"><FaBookOpen /></span>
                        <h3 className="panel-title">Peer-Reviewed Publications</h3>
                    </div>
                    <div className="pub-list">
                        {PROFILE.publications.map((pub, idx) => (
                            <div key={idx} className="pub-card">
                                <div className="pub-title">{pub.title}</div>
                                <div className="pub-venue">{pub.venue}</div>
                                <a
                                    href={pub.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="pub-doi-link"
                                >
                                    DOI: {pub.doi} <FaExternalLinkAlt />
                                </a>
                            </div>
                        ))}
                    </div>
                </Motion.div>

                {/* Education */}
                <Motion.div
                    className="bento-card cred-panel"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 }}
                    viewport={{ once: true }}
                >
                    <div className="panel-head">
                        <span className="panel-icon"><FaGraduationCap /></span>
                        <h3 className="panel-title">Education</h3>
                    </div>
                    <div className="edu-list">
                        {PROFILE.education.map((edu, idx) => (
                            <div key={idx} className="education-card">
                                <div className="edu-degree">{edu.degree}</div>
                                <div className="edu-school">{edu.school}</div>
                                <div className="edu-meta">
                                    <span>{edu.period}</span>
                                    <span className="edu-cgpa">CGPA: {edu.cgpa}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Motion.div>
            </div>
        </section>
    );
};

export default Education;
