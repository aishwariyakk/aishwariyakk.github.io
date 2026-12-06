import React, { useRef } from "react";
import { motion as Motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";
import "./CapabilityRibbon.css";

const TOP_TRACK = [
    "Google Cloud Professional Cloud Architect",
    "Google Cloud Professional Data Engineer",
    "Google Cloud Generative AI Leader",
    "Gemini Enterprise Forward Deployed Engineer (FDE)",
    "Agent Development Kit (ADK) & Antigravity",
    "Vertex AI, Model Garden & RAG",
    "BigQuery ML & Cloud Dataflow",
];

const BOTTOM_TRACK = [
    "2x IBM Cloud Hero Winner ('25 & '26)",
    "IEEE TENCON 2025 Published Researcher",
    "28,000+ ITIM Objects Cleaned (0 Errors)",
    "Airbus & Bombardier Enterprise Delivery",
    "Oracle OUD 14c & SAP ECC PR2 Cutover",
    "10/10 Peak Client NPS · 103% Utilization",
    "Montreal Onsite UAT Deployment",
];

const CapabilityRibbon = () => {
    const prefersReduced = useReducedMotion();
    const ribbonRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ribbonRef,
        offset: ["start end", "end start"],
    });
    const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

    const xTop = useTransform(smooth, [0, 1], ["2%", "-18%"]);
    const xBottom = useTransform(smooth, [0, 1], ["-18%", "2%"]);

    return (
        <div className="capability-ribbon" ref={ribbonRef} aria-label="Core capabilities and credentials">
            <Motion.div
                className="ribbon-track"
                style={prefersReduced ? undefined : { x: xTop }}
            >
                {[...TOP_TRACK, ...TOP_TRACK].map((item, idx) => (
                    <span key={idx} className="ribbon-chip chip-blue">
                        <span className="chip-dot blue" />
                        {item}
                    </span>
                ))}
            </Motion.div>

            <Motion.div
                className="ribbon-track"
                style={prefersReduced ? undefined : { x: xBottom }}
            >
                {[...BOTTOM_TRACK, ...BOTTOM_TRACK].map((item, idx) => (
                    <span key={idx} className="ribbon-chip chip-slate">
                        <span className="chip-dot emerald" />
                        {item}
                    </span>
                ))}
            </Motion.div>
        </div>
    );
};

export default CapabilityRibbon;
