"use client";

import { HeroSection } from "@/components/HeroSection";
import { GlassCard } from "@/components/GlassCard";
import { Users, Calendar, Zap, ArrowRight, UserCheck, ShieldCheck, Globe, Trophy } from "lucide-react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="bg-background selection:bg-primary/30">
      {/* Scroll Progress Bar */}
      <motion.div className="scroll-progress" style={{ scaleX }} />

      {/* Cinematic Scroll Hero */}
      <HeroSection />

      {/* Post-Scroll Dark Content */}
      <div className="relative z-20 bg-background pt-24 pb-48 px-6 overflow-hidden">
        {/* Animated Background Blobs */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-accent/5 blur-[150px] rounded-full animate-pulse delay-1000" />

        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-transparent to-background -translate-y-full" />

        <div className="max-w-7xl mx-auto">

          {/* How NEXLEARN Works */}
          <motion.section
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-48"
          >
            <div className="text-center mb-20">
              <span className="text-primary font-mono text-sm uppercase tracking-[0.4em] glow-text">The Process</span>
              <h2 className="text-5xl md:text-7xl font-black text-white mt-4 tracking-tighter font-mono">Unified Intelligence.</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                {
                  icon: <div className="p-4 bg-primary/10 rounded-2xl border border-primary/20"><Users className="w-10 h-10 text-primary" /></div>,
                  title: "Cognitive Profiling",
                  desc: "Our neural engine analyzes your learning archetypes and subject mastery levels."
                },
                {
                  icon: <div className="p-4 bg-accent/10 rounded-2xl border border-accent/20"><Zap className="w-10 h-10 text-accent" /></div>,
                  title: "Ecosystem Sync",
                  desc: "Instant matching with peers who complement your strengths and fill your gaps."
                },
                {
                  icon: <div className="p-4 bg-white/5 rounded-2xl border border-white/10"><Globe className="w-10 h-10 text-white" /></div>,
                  title: "Global Collaboration",
                  desc: "Enter a borderless study environment designed for high-focus intellectual growth."
                }
              ].map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.2 }}
                  className="group relative"
                >
                  <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
                  <div className="relative p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
                    <div className="mb-8">{step.icon}</div>
                    <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">{step.title}</h3>
                    <p className="text-muted-text leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Match Features */}
          <motion.section
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="mb-48 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center"
          >
            <div className="relative">
              <div className="absolute -left-12 -top-12 w-64 h-64 bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary text-xs font-mono font-black uppercase tracking-widest mb-6 border border-primary/20">
                Neural Matchmaking
              </span>
              <h2 className="text-6xl font-black text-white mb-8 leading-[0.9] tracking-tighter font-mono">
                A system built <br /> for <span className="text-primary italic">clarity.</span>
              </h2>
              <p className="text-xl text-muted-text mb-12 max-w-lg leading-relaxed">
                NEXLEARN doesn't just find people. It finds the <span className="text-white font-bold">Right Minds</span> — optimized for compatibility, availability, and collective success.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { icon: <ShieldCheck className="w-5 h-5 text-accent" />, text: "Verified Tutor Nodes" },
                  { icon: <Trophy className="w-5 h-5 text-accent" />, text: "Competitive Ranking" },
                  { icon: <UserCheck className="w-5 h-5 text-accent" />, text: "Dynamic Group Sizing" },
                  { icon: <Calendar className="w-5 h-5 text-accent" />, text: "Live Calendar Sync" }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-3 text-white/80 font-medium bg-white/5 p-4 rounded-xl border border-white/10"
                  >
                    {item.icon}
                    <span className="text-sm uppercase tracking-widest font-mono">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 relative">
              <div className="absolute -right-24 -bottom-24 w-96 h-96 bg-accent/10 blur-[150px] rounded-full pointer-events-none" />
              <GlassCard className="translate-y-12 border-primary/20 hover:border-primary/40 transition-colors">
                <div className="text-primary font-black text-5xl mb-2 glow-text tracking-tighter font-mono">24k+</div>
                <div className="text-muted-text font-mono text-[10px] uppercase tracking-widest">Global Peers</div>
              </GlassCard>
              <GlassCard className="border-accent/20 hover:border-accent/40 transition-colors">
                <div className="text-accent font-black text-5xl mb-2 glow-text tracking-tighter font-mono">99.9%</div>
                <div className="text-muted-text font-mono text-[10px] uppercase tracking-widest">Match Reliability</div>
              </GlassCard>
              <GlassCard className="col-span-2 mt-6 flex items-center justify-between border-white/20 hover:border-white/40 transition-colors">
                <div>
                  <div className="font-bold text-xl text-white">Advanced Quantum Study</div>
                  <div className="text-muted-text font-mono text-[10px] uppercase tracking-[0.2em] mt-1">Status: Session Live</div>
                </div>
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent shadow-[0_0_15px_#10b981]">
                  <Zap className="w-6 h-6 fill-current" />
                </div>
              </GlassCard>
            </div>
          </motion.section>

          {/* Epic CTA */}
          <motion.section
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-[3rem] p-12 md:p-32 text-center text-white overflow-hidden border border-white/10"
          >
            <div className="absolute inset-0 bg-[#0c0e14] pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <span className="text-primary font-mono text-xs uppercase tracking-[0.5em] mb-8 block">Ready for the transformation?</span>
              <h2 className="text-6xl md:text-8xl font-black mb-12 tracking-tighter leading-[0.85] font-mono">Join the <br /> <span className="text-primary">Intelligence</span>.</h2>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link href="/login" className="px-12 py-6 bg-primary text-white font-black rounded-2xl hover:scale-105 transition-all shadow-[0_0_40px_rgba(99,102,241,0.5)] flex items-center justify-center gap-3 active:scale-95 group">
                  GET STARTED <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/login" className="px-12 py-6 bg-white/5 backdrop-blur-xl border border-white/10 text-white font-black rounded-2xl hover:bg-white/10 transition-all active:scale-95 text-center">
                  LOGIN
                </Link>
              </div>
            </div>
          </motion.section>

        </div>
      </div>

      {/* Footer */}
      <footer className="py-24 px-6 border-t border-white/5 bg-[#050505] text-center">
        <div className="text-primary font-black text-2xl mb-4 tracking-tighter glow-text font-mono">NEXLEARN</div>
        <div className="text-muted-text font-mono text-[10px] uppercase tracking-[0.5em] mb-12 opacity-40">
          Engineered for the Digital Cortex
        </div>
        <div className="flex justify-center gap-12 text-white/30 font-mono text-[9px] uppercase tracking-[0.2em]">
          <span>Decentralized Learning</span>
          <span>Peer Matching v4.0.2</span>
          <span>Calyx-Verified</span>
        </div>
      </footer>
    </main>
  );
}
