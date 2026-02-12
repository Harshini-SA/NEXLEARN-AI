"use client";

import { useEffect, useState } from "react";
import { GlassCard } from "./GlassCard";
import { Star, Loader2 } from "lucide-react";

interface Tutor {
    _id: string;
    name: string;
    subjects: string[];
    rating: number;
    availability: string;
}

export function TutorGrid() {
    const [tutors, setTutors] = useState<Tutor[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("http://localhost:5000/api/tutors")
            .then((r) => r.json())
            .then((data) => {
                setTutors(data.tutors || []);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center py-12">
                <Loader2 className="w-6 h-6 text-primary animate-spin" />
            </div>
        );
    }

    if (tutors.length === 0) {
        return (
            <div className="text-center text-muted-text py-12 font-mono text-sm">
                No tutors available yet. Complete onboarding to get matched!
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tutors.map((tutor) => (
                <GlassCard key={tutor._id} className="hover:border-primary/30 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <h3 className="text-white font-bold text-lg">{tutor.name}</h3>
                            <div className="flex items-center gap-1 mt-1">
                                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                <span className="text-muted-text text-xs font-mono">{tutor.rating?.toFixed(1) || "N/A"}</span>
                            </div>
                        </div>
                        <span className="text-[9px] font-mono uppercase tracking-widest text-accent bg-accent/10 px-2 py-1 rounded-full border border-accent/20">
                            {tutor.availability || "Available"}
                        </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {tutor.subjects?.map((s) => (
                            <span key={s} className="text-[10px] font-mono uppercase tracking-wider text-primary bg-primary/10 px-2 py-1 rounded-lg border border-primary/20">
                                {s}
                            </span>
                        ))}
                    </div>
                </GlassCard>
            ))}
        </div>
    );
}
