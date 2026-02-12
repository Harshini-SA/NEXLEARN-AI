"use client";

import { OnboardingData } from "./OnboardingFlow";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const timeSlots = ["Morning (6-12)", "Afternoon (12-17)", "Evening (17-21)", "Night (21-00)"];

interface AvailabilityStepProps {
    data: OnboardingData;
    updateData: (updates: Partial<OnboardingData>) => void;
}

export function AvailabilityStep({ data, updateData }: AvailabilityStepProps) {
    const toggleDay = (day: string) => {
        const newDays = data.availability.days.includes(day)
            ? data.availability.days.filter((d) => d !== day)
            : [...data.availability.days, day];
        updateData({ availability: { ...data.availability, days: newDays } });
    };

    const toggleSlot = (slot: string) => {
        const newSlots = data.availability.timeSlots.includes(slot)
            ? data.availability.timeSlots.filter((s) => s !== slot)
            : [...data.availability.timeSlots, slot];
        updateData({ availability: { ...data.availability, timeSlots: newSlots } });
    };

    return (
        <div>
            <h2 className="text-2xl font-black text-white mb-2">When are you free?</h2>
            <p className="text-muted-text mb-8 text-sm">We&apos;ll match you with peers who share your schedule.</p>

            <div className="mb-8">
                <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-4">Days</h3>
                <div className="flex flex-wrap gap-2">
                    {days.map((day) => (
                        <button
                            key={day}
                            onClick={() => toggleDay(day)}
                            className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider border transition-all ${data.availability.days.includes(day)
                                    ? "bg-primary/20 text-primary border-primary/30"
                                    : "bg-white/5 text-muted-text border-white/10 hover:border-white/20"
                                }`}
                        >
                            {day.slice(0, 3)}
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-4">Time Slots</h3>
                <div className="grid grid-cols-2 gap-3">
                    {timeSlots.map((slot) => (
                        <button
                            key={slot}
                            onClick={() => toggleSlot(slot)}
                            className={`px-4 py-3 rounded-xl text-xs font-mono uppercase tracking-wider border transition-all text-center ${data.availability.timeSlots.includes(slot)
                                    ? "bg-accent/20 text-accent border-accent/30"
                                    : "bg-white/5 text-muted-text border-white/10 hover:border-white/20"
                                }`}
                        >
                            {slot}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
