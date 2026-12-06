import React, { useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { FaRobot, FaCloud, FaShieldAlt } from "react-icons/fa";
import { PROFILE } from "../constants";
import "./MissionProfile.css";

const TAB_ICONS = {
    fde: <FaRobot />,
    cloud: <FaCloud />,
    iam: <FaShieldAlt />,
};

const MissionProfile = () => {
    const [activeId, setActiveId] = useState(PROFILE.telemetryModes[0].id);
    const activeMode =
        PROFILE.telemetryModes.find((m) => m.id === activeId) ||
        PROFILE.telemetryModes[0];

    return (
        <div className="telemetry-console">
            <div className="telemetry-topbar">
                <div className="telemetry-dots">
                    <span className="dot slate" />
                    <span className="dot slate" />
                    <span className="dot slate" />
                    <span className="telemetry-label">architecture.blueprint</span>
                </div>
                <span className="telemetry-live">
                    <span className="pulse-dot" /> PRODUCTION PROVEN
                </span>
            </div>

            <div className="telemetry-tabs">
                {PROFILE.telemetryModes.map((mode) => {
                    const isActive = mode.id === activeId;
                    return (
                        <button
                            key={mode.id}
                            type="button"
                            onClick={() => setActiveId(mode.id)}
                            className={`telemetry-tab ${isActive ? "active" : ""}`}
                        >
                            {isActive && (
                                <Motion.span
                                    layoutId="telemetry-tab-pill"
                                    className="telemetry-tab-bg"
                                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                                />
                            )}
                            <span className="telemetry-tab-inner">
                                {TAB_ICONS[mode.id]}
                                {mode.label}
                            </span>
                        </button>
                    );
                })}
            </div>

            <div className="telemetry-body">
                <AnimatePresence mode="wait">
                    <Motion.div
                        key={activeMode.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="telemetry-head">
                            <h3 className="telemetry-title">{activeMode.title}</h3>
                            <p className="telemetry-sub">{activeMode.subtitle}</p>
                        </div>

                        <div className="telemetry-pipeline">
                            <div className="pipeline-rail">
                                <Motion.div
                                    className="pipeline-signal"
                                    animate={{ top: ["0%", "85%", "0%"] }}
                                    transition={{
                                        duration: 3.6,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }}
                                />
                            </div>
                            {activeMode.nodes.map((node, idx) => (
                                <Motion.div
                                    key={node.step}
                                    className="pipeline-node"
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.06, duration: 0.3 }}
                                >
                                    <span className="node-step">{node.step}</span>
                                    <div className="node-content">
                                        <div className="node-name">{node.name}</div>
                                        <div className="node-detail">{node.detail}</div>
                                    </div>
                                </Motion.div>
                            ))}
                        </div>

                        <div className="telemetry-metrics">
                            {activeMode.metrics.map((m, idx) => (
                                <div key={idx} className="telemetry-metric-box">
                                    <span className="metric-label">{m.label}</span>
                                    <span className="metric-val">{m.value}</span>
                                </div>
                            ))}
                        </div>
                    </Motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};

export default MissionProfile;
