"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WelcomeStep } from "./WelcomeStep";
import { InterestStep } from "./InterestStep";
import { LearningStyleStep } from "./LearningStyleStep";
import { StrengthsStep } from "./StrengthsStep";
import { AvailabilityStep } from "./AvailabilityStep";
import { Sparkles, ArrowRight, ArrowLeft } from "lucide-react";

export interface OnboardingData {
    interests: string[];
    learningStyle: string;
    strengths: string[];
    weaknesses: string[];
    availability: { days: string[]; timeSlots: string[] };
    goals: string;
}

interface OnboardingFlowProps {
    onComplete: (data: OnboardingData) => void;
}

const steps = ["welcome", "interests", "learningStyle", "strengths", "availability"] as const;

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
    const [currentStep, setCurrentStep] = useState(0);
    const [data, setData] = useState<OnboardingData>({
        interests: [],
        learningStyle: "",
        strengths: [],
        weaknesses: [],
        availability: { days: [], timeSlots: [] },
        goals: "",
    });

    const next = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep((s) => s + 1);
        } else {
            onComplete(data);
        }
    };

    const back = () => {
        if (currentStep > 0) setCurrentStep((s) => s - 1);
    };

    const updateData = (updates: Partial<OnboardingData>) => {
        setData((prev) => ({ ...prev, ...updates }));
    };

    return (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 backdrop-blur-md px-4">
            <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="w-full max-w-2xl glass-card p-10 max-h-[90vh] overflow-y-auto"
            >
                {/* Progress bar */}
                <div className="flex items-center gap-2 mb-8">
                    {steps.map((_, i) => (
                        <div
                            key={i}
                            className={`flex-1 h-1 rounded-full transition-colors ${i <= currentStep ? "bg-primary" : "bg-white/10"
                                }`}
                        />
                    ))}
                </div>

                {/* Step content */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentStep}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.2 }}
                    >
                        {currentStep === 0 && <WelcomeStep />}
                        {currentStep === 1 && <InterestStep data={data} updateData={updateData} />}
                        {currentStep === 2 && <LearningStyleStep data={data} updateData={updateData} />}
                        {currentStep === 3 && <StrengthsStep data={data} updateData={updateData} />}
                        {currentStep === 4 && <AvailabilityStep data={data} updateData={updateData} />}
                    </motion.div>
                </AnimatePresence>

                {/* Navigation */}
                <div className="flex justify-between items-center mt-10">
                    {currentStep > 0 ? (
                        <button
                            onClick={back}
                            className="flex items-center gap-2 text-muted-text hover:text-white transition-colors font-mono text-sm uppercase tracking-wider"
                        >
                            <ArrowLeft className="w-4 h-4" /> Back
                        </button>
                    ) : (
                        <div />
                    )}
                    <button
                        onClick={next}
                        className="flex items-center gap-2 px-8 py-3 bg-primary text-white font-black rounded-xl hover:bg-primary/90 transition-all"
                    >
                        {currentStep === steps.length - 1 ? (
                            <>COMPLETE <Sparkles className="w-4 h-4" /></>
                        ) : (
                            <>NEXT <ArrowRight className="w-4 h-4" /></>
                        )}
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
