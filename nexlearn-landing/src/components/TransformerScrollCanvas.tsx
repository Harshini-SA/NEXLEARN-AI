"use client";

import { useRef, useEffect, useCallback } from "react";
import { MotionValue, useTransform } from "framer-motion";

interface Particle {
    x: number;
    y: number;
    baseX: number;
    baseY: number;
    vx: number;
    vy: number;
    size: number;
    color: string;
    alpha: number;
}

interface TransformerScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
}

export function TransformerScrollCanvas({ scrollYProgress }: TransformerScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particlesRef = useRef<Particle[]>([]);
    const animFrameRef = useRef<number>(0);
    const progressRef = useRef(0);

    useEffect(() => {
        const unsubscribe = scrollYProgress.on("change", (v) => {
            progressRef.current = v;
        });
        return () => unsubscribe();
    }, [scrollYProgress]);

    const initParticles = useCallback((width: number, height: number) => {
        const particles: Particle[] = [];
        const count = Math.min(200, Math.floor((width * height) / 8000));
        const colors = ["#6366f1", "#818cf8", "#a5b4fc", "#10b981", "#34d399", "#ffffff"];

        for (let i = 0; i < count; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            particles.push({
                x, y, baseX: x, baseY: y,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2.5 + 0.5,
                color: colors[Math.floor(Math.random() * colors.length)],
                alpha: Math.random() * 0.6 + 0.2,
            });
        }
        particlesRef.current = particles;
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles(canvas.width, canvas.height);
        };

        resize();
        window.addEventListener("resize", resize);

        const animate = () => {
            if (!ctx || !canvas) return;
            const progress = progressRef.current;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const particles = particlesRef.current;
            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;

            for (const p of particles) {
                const pullStrength = progress * 0.05;
                const dx = centerX - p.x;
                const dy = centerY - p.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (progress < 0.3) {
                    p.x += p.vx;
                    p.y += p.vy;
                    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
                } else if (progress < 0.6) {
                    p.x += dx * pullStrength * 0.02;
                    p.y += dy * pullStrength * 0.02;
                } else {
                    const angle = Math.atan2(dy, dx) + (progress - 0.6) * 5;
                    const targetDist = dist * (1 - (progress - 0.6) * 0.5);
                    p.x += (centerX - Math.cos(angle) * targetDist - p.x) * 0.02;
                    p.y += (centerY - Math.sin(angle) * targetDist - p.y) * 0.02;
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size * (1 + progress * 0.5), 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.alpha * (0.5 + progress * 0.5);
                ctx.fill();

                // Draw connections
                for (const q of particles) {
                    const d = Math.sqrt((p.x - q.x) ** 2 + (p.y - q.y) ** 2);
                    const maxDist = 100 + progress * 80;
                    if (d < maxDist && d > 0) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.strokeStyle = p.color;
                        ctx.globalAlpha = (1 - d / maxDist) * 0.15 * (0.5 + progress);
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }

            ctx.globalAlpha = 1;
            animFrameRef.current = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(animFrameRef.current);
        };
    }, [initParticles]);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
            style={{ background: "linear-gradient(180deg, #0a0c12 0%, #0d0f18 100%)" }}
        />
    );
}
