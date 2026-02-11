"use client";

import { MotionValue, motion, useTransform } from "framer-motion";

interface OverlayHUDProps {
    scrollYProgress: MotionValue<number>;
}

const phases = [
    {
        range: [0, 0.25],
        title: "NEXLEARN",
        subtitle: "Peer-to-Peer Intelligence Network",
        tag: "INITIALIZING PROTOCOL",
    },
    {
        range: [0.25, 0.5],
        title: "MATCH",
        subtitle: "Neural Ecosystem Synchronization",
        tag: "SCANNING PEER NODES",
    },
    {
        range: [0.5, 0.75],
        title: "LEARN",
        subtitle: "Adaptive Knowledge Acceleration",
        tag: "CALIBRATING TUTOR ENGINE",
    },
    {
        range: [0.75, 1],
        title: "EVOLVE",
        subtitle: "Collective Intelligence Growth",
        tag: "PROTOCOL READY",
    },
];

export function OverlayHUD({ scrollYProgress }: OverlayHUDProps) {
    return (
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
            {phases.map((phase, i) => (
                <PhaseBlock key={i} phase={phase} scrollYProgress={scrollYProgress} />
            ))}

            {/* Bottom HUD bar */}
            <div className="absolute bottom-12 left-0 right-0 flex justify-center gap-16 px-12">
                <HUDStat label="Latency" value="< 12ms" scrollYProgress={scrollYProgress} />
                <HUDStat label="Peers Online" value="24,891" scrollYProgress={scrollYProgress} />
                <HUDStat label="Protocol Load" progress scrollYProgress={scrollYProgress} />
            </div>

            {/* Corner decorations */}
            <div className="absolute top-8 left-8 font-mono text-[10px] text-muted-text/40 uppercase tracking-[0.3em]">
                sys://nexlearn.v4
            </div>
            <div className="absolute top-8 right-8 font-mono text-[10px] text-primary/40 uppercase tracking-[0.3em]">
                ● LIVE
            </div>
        </div>
    );
}

function PhaseBlock({
    phase,
    scrollYProgress,
}: {
    phase: (typeof phases)[number];
    scrollYProgress: MotionValue<number>;
}) {
    const [start, end] = phase.range;
    const mid = (start + end) / 2;
    const opacity = useTransform(
        scrollYProgress,
        [start, start + 0.05, mid, end - 0.05, end],
        [0, 1, 1, 1, 0]
    );
    const y = useTransform(scrollYProgress, [start, end], [30, -30]);

    return (
        <motion.div
            className="absolute text-center px-6"
            style={{ opacity, y, skewX: -5 }}
        >
            <div className="text-primary/40 font-mono text-[9px] uppercase tracking-[0.6em] mb-4">
                {phase.tag}
            </div>
            <h1 className="hud-text text-white mb-2 tracking-tighter drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">{phase.title}</h1>
            <p className="text-muted-text/80 font-mono text-[11px] uppercase tracking-[0.4em] max-w-md mx-auto leading-relaxed">
                {phase.subtitle}
            </p>
        </motion.div>
    );
}

function HUDStat({
    label,
    value,
    progress,
    scrollYProgress,
}: {
    label: string;
    value?: string;
    progress?: boolean;
    scrollYProgress: MotionValue<number>;
}) {
    const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.1], [0, 0.4]);

    return (
        <motion.div
            className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-text/50 hidden md:block"
            style={{ opacity }}
        >
            <span className="text-primary/40 mr-2">{label}</span>
            {progress ? (
                <div className="inline-block w-24 h-1 bg-white/10 rounded-full overflow-hidden align-middle">
                    <motion.div
                        className="h-full bg-primary/60 rounded-full"
                        style={{ width }}
                    />
                </div>
            ) : (
                <span className="text-white/40">{value}</span>
            )}
        </motion.div>
    );
}
