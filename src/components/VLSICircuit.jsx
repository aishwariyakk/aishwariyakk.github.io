import React, { useEffect, useRef } from 'react';

const VLSICircuit = () => {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let width, height;
        let paths = [];
        let signals = [];
        let components = [];

        const resize = () => {
            if (containerRef.current) {
                width = canvas.width = containerRef.current.offsetWidth;
                height = canvas.height = containerRef.current.offsetHeight;
                initCircuit();
            }
        };

        const initCircuit = () => {
            paths = [];
            signals = [];
            components = [];
            const cols = Math.floor(width / 40);
            const rows = Math.floor(height / 40);

            // Create random circuit paths
            for (let i = 0; i < 20; i++) {
                let x = Math.floor(Math.random() * (cols - 2)) * 40 + 40;
                let y = Math.floor(Math.random() * (rows - 2)) * 40 + 40;
                let path = [{ x, y }];
                let length = Math.floor(Math.random() * 8) + 4;

                let dir = Math.floor(Math.random() * 4); // 0: up, 1: right, 2: down, 3: left

                for (let j = 0; j < length; j++) {
                    if (Math.random() > 0.6) dir = (dir + (Math.random() > 0.5 ? 1 : 3)) % 4;

                    let oldX = x;
                    let oldY = y;

                    if (dir === 0) y -= 40;
                    if (dir === 1) x += 40;
                    if (dir === 2) y += 40;
                    if (dir === 3) x -= 40;

                    if (x < 10 || x > width - 10 || y < 10 || y > height - 10) break;

                    path.push({ x, y });

                    // High Chance to add a component on this segment (50%)
                    if (Math.random() > 0.5) {
                        const midX = (oldX + x) / 2;
                        const midY = (oldY + y) / 2;
                        // More resistors than capacitors
                        const type = Math.random() > 0.3 ? 'resistor' : 'capacitor';
                        components.push({
                            type,
                            x: midX,
                            y: midY,
                            vertical: (dir === 0 || dir === 2)
                        });
                    }
                }
                if (path.length > 2) {
                    paths.push(path);
                    signals.push({
                        pathIndex: paths.length - 1,
                        currentPoint: 0,
                        progress: 0,
                        speed: Math.random() * 0.015 + 0.005,
                        color: Math.random() > 0.5 ? '#FFD700' : '#00f3ff'
                    });
                }
            }
        };

        const drawResistor = (ctx, x, y, vertical) => {
            ctx.save();
            ctx.translate(x, y);
            if (vertical) ctx.rotate(Math.PI / 2);

            // Scale up slightly
            ctx.beginPath();
            ctx.moveTo(-15, 0); // Start further out
            ctx.lineTo(-10, -8);
            ctx.lineTo(-5, 8);
            ctx.lineTo(0, -8);
            ctx.lineTo(5, 8);
            ctx.lineTo(10, -8);
            ctx.lineTo(15, 0);

            ctx.strokeStyle = '#bd00ff'; // Bright Purple for visibility
            ctx.lineWidth = 3;
            ctx.lineJoin = 'round';
            ctx.stroke();
            ctx.restore();
        };

        const drawCapacitor = (ctx, x, y, vertical) => {
            ctx.save();
            ctx.translate(x, y);
            if (vertical) ctx.rotate(Math.PI / 2);

            ctx.beginPath();
            // Gap in middle
            ctx.moveTo(-6, -8);
            ctx.lineTo(-6, 8);

            ctx.moveTo(6, -8);
            ctx.lineTo(6, 8);

            ctx.strokeStyle = '#00f3ff'; // Bright Cyan
            ctx.lineWidth = 3;
            ctx.stroke();
            ctx.restore();
        };

        const animate = () => {
            ctx.clearRect(0, 0, width, height);

            // 1. Draw Traces
            ctx.lineWidth = 2;
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';

            paths.forEach(path => {
                ctx.beginPath();
                ctx.moveTo(path[0].x, path[0].y);
                for (let i = 1; i < path.length; i++) {
                    ctx.lineTo(path[i].x, path[i].y);
                }
                ctx.stroke();

                ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
                ctx.fillRect(path[0].x - 3, path[0].y - 3, 6, 6);
                const last = path[path.length - 1];
                ctx.fillRect(last.x - 3, last.y - 3, 6, 6);
            });

            // 2. Draw Components (Overlay on middle of traces)
            components.forEach(comp => {
                // Clear wire behind (Larger area)
                ctx.save();
                ctx.translate(comp.x, comp.y);
                if (comp.vertical) ctx.rotate(Math.PI / 2);
                ctx.clearRect(-16, -10, 32, 20);
                ctx.restore();

                if (comp.type === 'resistor') drawResistor(ctx, comp.x, comp.y, comp.vertical);
                else drawCapacitor(ctx, comp.x, comp.y, comp.vertical);
            });

            // 3. Draw Signals
            signals.forEach(sig => {
                const path = paths[sig.pathIndex];
                if (!path) return;

                sig.progress += sig.speed;
                if (sig.progress >= 1) {
                    sig.currentPoint++;
                    sig.progress = 0;
                }
                if (sig.currentPoint >= path.length - 1) {
                    sig.currentPoint = 0;
                    sig.progress = 0;
                }

                const p1 = path[sig.currentPoint];
                const p2 = path[sig.currentPoint + 1];

                const curX = p1.x + (p2.x - p1.x) * sig.progress;
                const curY = p1.y + (p2.y - p1.y) * sig.progress;

                ctx.beginPath();
                ctx.arc(curX, curY, 4, 0, Math.PI * 2);
                ctx.fillStyle = sig.color;
                ctx.shadowBlur = 10;
                ctx.shadowColor = sig.color;
                ctx.fill();
                ctx.shadowBlur = 0;
            });

            requestAnimationFrame(animate);
        };

        window.addEventListener('resize', resize);
        setTimeout(resize, 100);
        animate();

        return () => {
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <div ref={containerRef} className="vlsi-container" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
            <canvas ref={canvasRef} style={{ display: 'block' }} />
        </div>
    );
};

export default VLSICircuit;
