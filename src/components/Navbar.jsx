import React, { useState, useEffect } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes, FaFilePdf, FaSearch } from "react-icons/fa";
import { PROFILE } from "../constants";
import "./Navbar.css";

const Navbar = ({ onOpenPalette }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { title: "Home", href: "#home" },
        { title: "About", href: "#about" },
        { title: "Experience", href: "#experience" },
        { title: "Field", href: "#field" },
        { title: "Skills", href: "#skills" },
        { title: "Projects", href: "#projects" },
        { title: "Credentials", href: "#education" },
    ];

    return (
        <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
            <div className="navbar-container">
                <a href="#home" className="logo">
                    <span className="logo-mark">&lt;AK /&gt;</span>
                    <span className="logo-text">
                        AISH<span>WARIYA</span>
                    </span>
                </a>

                <div className="nav-links">
                    {navLinks.map((link, index) => (
                        <a key={index} href={link.href} className="nav-link">
                            {link.title}
                        </a>
                    ))}
                </div>

                <div className="nav-actions">
                    <button
                        type="button"
                        className="nav-cmd-btn"
                        onClick={onOpenPalette}
                        title="Open Quick Command Palette (Cmd/Ctrl + K)"
                    >
                        <FaSearch />
                        <span>Search</span>
                        <kbd>⌘K</kbd>
                    </button>
                    <a
                        href={PROFILE.contact.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nav-resume-btn"
                    >
                        <FaFilePdf /> Resume
                    </a>
                    <button
                        type="button"
                        className="mobile-icon"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle navigation menu"
                    >
                        {isOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <Motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mobile-menu"
                    >
                        {navLinks.map((link, index) => (
                            <a
                                key={index}
                                href={link.href}
                                className="nav-link"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.title}
                            </a>
                        ))}
                        <a
                            href={PROFILE.contact.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="nav-link nav-resume-mobile"
                            onClick={() => setIsOpen(false)}
                        >
                            <FaFilePdf /> Download Resume PDF
                        </a>
                    </Motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
