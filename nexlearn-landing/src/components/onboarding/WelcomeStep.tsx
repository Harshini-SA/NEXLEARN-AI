"use client";

import { Sparkles } from "lucide-react";

export function WelcomeStep() {
    return (
        <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8 border border-primary/20">
                <Sparkles className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-3xl font-black text-white mb-4">Welcome to NEXLEARN</h2>
            <p className="text-muted-text max-w-md mx-auto leading-relaxed">
                Let&apos;s set up your learning profile. This will help us match you with the perfect
                study partners and tutors based on your unique learning DNA.
            </p>
            <div className="mt-8 p-4 rounded-xl bg-primary/5 border border-primary/10">
                <p className="text-primary font-mono text-xs uppercase tracking-wider">
                    ⚡ This takes about 2 minutes
                </p>
            </div>
        </div>
    );
}
