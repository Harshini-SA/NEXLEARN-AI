"use client";

import { OnboardingData } from "./OnboardingFlow";

const allSubjects = [
    "Mathematics", "Physics", "Chemistry", "Biology", "Computer Science",
    "Data Science", "Machine Learning", "Web Development", "Economics",
    "Psychology", "Literature", "History",
];

interface StrengthsStepProps {
    data: OnboardingData;
    updateData: (updates: Partial<OnboardingData>) => void;
}

export function StrengthsStep({ data, updateData }: StrengthsStepProps) {
    const toggleStrength = (s: string) => {
        const strengths = data.strengths.includes(s)
            ? data.strengths.filter((x) => x !== s)
            : [...data.strengths, s];
        updateData({ strengths });
    };

    const toggleWeakness = (s: string) => {
        const weaknesses = data.weaknesses.includes(s)
            ? data.weaknesses.filter((x) => x !== s)
            : [...data.weaknesses, s];
        updateData({ weaknesses });
    };

    return (
        <div>
            <h2 className="text-2xl font-black text-white mb-2">Strengths & Growth Areas</h2>
            <p className="text-muted-text mb-8 text-sm">This helps us create balanced study groups.</p>

            <div className="mb-8">
                <h3 className="text-sm font-bold text-accent uppercase tracking-widest mb-4">💪 I&apos;m strong in</h3>
                <div className="flex flex-wrap gap-2">
                    {allSubjects.map((s) => (
                        <button
                            key={s}
                            onClick={() => toggleStrength(s)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider border transition-all ${data.strengths.includes(s)
                                    ? "bg-accent/20 text-accent border-accent/30"
                                    : "bg-white/5 text-muted-text border-white/10 hover:border-white/20"
                                }`}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="text-sm font-bold text-primary uppercase tracking-widest mb-4">📈 I want to improve</h3>
                <div className="flex flex-wrap gap-2">
                    {allSubjects.map((s) => (
                        <button
                            key={s}
                            onClick={() => toggleWeakness(s)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider border transition-all ${data.weaknesses.includes(s)
                                    ? "bg-primary/20 text-primary border-primary/30"
                                    : "bg-white/5 text-muted-text border-white/10 hover:border-white/20"
                                }`}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
