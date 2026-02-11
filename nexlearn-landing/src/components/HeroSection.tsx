"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { TransformerScrollCanvas } from "./TransformerScrollCanvas";
import { OverlayHUD } from "./OverlayHUD";

export function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0]);

    return (
        <motion.div
            ref={containerRef}
            className="relative h-[400vh] z-10"
            style={{ opacity }}
        >
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                {/* Grain Overlay */}
                <div className="absolute inset-0 z-50 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-100 contrast-150" />

                <TransformerScrollCanvas scrollYProgress={scrollYProgress} />
                <OverlayHUD scrollYProgress={scrollYProgress} />

                {/* Scroll Reminder */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    transition={{ delay: 2, duration: 1 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <span className="font-mono text-[8px] uppercase tracking-[0.4em] text-white">Scroll to Explore</span>
                    <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
                </motion.div>
            </div>
        </motion.div>
    );
}
