"use client";

import { OnboardingData } from "./OnboardingFlow";

const subjects = [
    "Mathematics", "Physics", "Chemistry", "Biology", "Computer Science",
    "Data Science", "Machine Learning", "Web Development", "Economics",
    "Psychology", "Literature", "History", "Philosophy", "Art",
    "Music Theory", "Statistics", "Engineering", "Medicine",
];

interface InterestStepProps {
    data: OnboardingData;
    updateData: (updates: Partial<OnboardingData>) => void;
}

export function InterestStep({ data, updateData }: InterestStepProps) {
    const toggle = (subject: string) => {
        const interests = data.interests.includes(subject)
            ? data.interests.filter((s) => s !== subject)
            : [...data.interests, subject];
        updateData({ interests });
    };

    return (
        <div>
            <h2 className="text-2xl font-black text-white mb-2">What do you study?</h2>
            <p className="text-muted-text mb-8 text-sm">Select all subjects you&apos;re interested in.</p>
            <div className="flex flex-wrap gap-3">
                {subjects.map((s) => (
                    <button
                        key={s}
                        onClick={() => toggle(s)}
                        className={`px-4 py-2 rounded-xl text-sm font-mono uppercase tracking-wider transition-all border ${data.interests.includes(s)
                                ? "bg-primary/20 text-primary border-primary/30"
                                : "bg-white/5 text-muted-text border-white/10 hover:border-white/20"
                            }`}
                    >
                        {s}
                    </button>
                ))}
            </div>
        </div>
    );
}
