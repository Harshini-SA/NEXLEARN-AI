"use client";

import { OnboardingData } from "./OnboardingFlow";
import { BookOpen, Users, Headphones, Eye } from "lucide-react";

const styles = [
    { id: "visual", label: "Visual Learner", desc: "Diagrams, charts, and visual aids", icon: Eye },
    { id: "auditory", label: "Auditory Learner", desc: "Lectures, discussions, and audio", icon: Headphones },
    { id: "reading", label: "Reading/Writing", desc: "Notes, textbooks, and articles", icon: BookOpen },
    { id: "collaborative", label: "Collaborative", desc: "Group study and peer teaching", icon: Users },
];

interface LearningStyleStepProps {
    data: OnboardingData;
    updateData: (updates: Partial<OnboardingData>) => void;
}

export function LearningStyleStep({ data, updateData }: LearningStyleStepProps) {
    return (
        <div>
            <h2 className="text-2xl font-black text-white mb-2">How do you learn best?</h2>
            <p className="text-muted-text mb-8 text-sm">Choose your primary learning style.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {styles.map((style) => (
                    <button
                        key={style.id}
                        onClick={() => updateData({ learningStyle: style.id })}
                        className={`p-6 rounded-xl border text-left transition-all ${data.learningStyle === style.id
                                ? "bg-primary/10 border-primary/30 text-white"
                                : "bg-white/5 border-white/10 text-muted-text hover:border-white/20"
                            }`}
                    >
                        <style.icon className={`w-6 h-6 mb-3 ${data.learningStyle === style.id ? "text-primary" : "text-muted-text"
                            }`} />
                        <div className="font-bold text-sm mb-1">{style.label}</div>
                        <div className="text-xs opacity-60">{style.desc}</div>
                    </button>
                ))}
            </div>
        </div>
    );
}
