import React, { useState } from "react";
import { motion as Motion } from "framer-motion";
import {
    FaEnvelope,
    FaLinkedin,
    FaPhone,
    FaMapMarkerAlt,
    FaFilePdf,
    FaCopy,
    FaCheck,
} from "react-icons/fa";
import { PROFILE } from "../constants";
import "./Contact.css";

const Contact = () => {
    const [copied, setCopied] = useState(false);

    const copyEmail = () => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(PROFILE.contact.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <>
            <section id="contact" className="section contact-section">
                <Motion.div
                    className="bento-card contact-card"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className="section-kicker">07 // CONNECT</span>
                    <h2 className="section-title">
                        Let&apos;s Build <span className="gradient-text">Together</span>
                    </h2>

                    <p className="contact-text">
                        Exploring impactful engineering opportunities in <strong>Google Cloud</strong>,{" "}
                        <strong>Agentic AI / Forward Deployed Engineering</strong>, and{" "}
                        <strong>Enterprise Automation</strong>.
                    </p>

                    <div className="contact-grid">
                        <div className="contact-pill">
                            <FaEnvelope className="cp-icon cyan" />
                            <a href={`mailto:${PROFILE.contact.email}`}>{PROFILE.contact.email}</a>
                            <button
                                type="button"
                                onClick={copyEmail}
                                className="copy-email-btn"
                                title="Copy email"
                            >
                                {copied ? <FaCheck /> : <FaCopy />}
                            </button>
                        </div>

                        <div className="contact-pill">
                            <FaPhone className="cp-icon purple" />
                            <span>{PROFILE.contact.phone}</span>
                        </div>

                        <a
                            href={PROFILE.contact.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-pill clickable"
                        >
                            <FaLinkedin className="cp-icon indigo" />
                            <span>linkedin.com/in/aishwariyakk</span>
                        </a>

                        <div className="contact-pill">
                            <FaMapMarkerAlt className="cp-icon emerald" />
                            <span>{PROFILE.contact.location}</span>
                        </div>
                    </div>

                    <div className="contact-actions">
                        <a href={`mailto:${PROFILE.contact.email}`} className="btn-primary">
                            <FaEnvelope /> Say Hello
                        </a>
                        <a
                            href={PROFILE.contact.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline"
                        >
                            <FaFilePdf /> Download Resume (PDF)
                        </a>
                    </div>
                </Motion.div>
            </section>

            <footer className="footer">
                <p>
                    Engineered by <strong>{PROFILE.name}</strong> · Press <kbd>⌘K</kbd> anywhere to navigate
                </p>
            </footer>
        </>
    );
};

export default Contact;
