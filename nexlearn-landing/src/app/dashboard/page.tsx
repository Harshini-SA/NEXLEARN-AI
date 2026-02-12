"use client";

import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { OnboardingFlow, OnboardingData } from "@/components/onboarding/OnboardingFlow";
import { GlassCard } from "@/components/GlassCard";
import { Sidebar } from "@/components/Sidebar";
import { Users, Zap, BookOpen, Calendar, Search, GraduationCap, Star, Clock, ArrowRight, CheckCircle, Sparkles } from "lucide-react";

export default function DashboardPage() {
    const { user, token, loading, logout } = useAuth();
    const router = useRouter();
    const [matches, setMatches] = useState<Array<{
        _id: string;
        name: string;
        subjects: string[];
        matchScore: number;
        learningStyle: string;
        availability: string;
    }>>([]);
    const [sessions, setSessions] = useState<Array<{
        _id: string;
        title: string;
        date: string;
        participants: number;
        subject: string;
    }>>([]);
    const [showOnboarding, setShowOnboarding] = useState(false);
    const [matchExplanations, setMatchExplanations] = useState<Record<string, string>>({});
    const [loadingExplanation, setLoadingExplanation] = useState<string | null>(null);

    useEffect(() => {
        if (!loading && !user) {
            router.push("/login");
        }
    }, [user, loading, router]);

    useEffect(() => {
        if (user && !user.onboardingComplete) {
            setShowOnboarding(true);
        }
    }, [user]);

    const fetchMatches = useCallback(async () => {
        if (!token) return;
        try {
            const res = await fetch("http://localhost:5000/api/tutors/matches", {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (res.ok) {
                const data = await res.json();
                setMatches(data.matches || []);
            }
        } catch {
            // Silently fail for now
        }
    }, [token]);

    const fetchSessions = useCallback(async () => {
        if (!token) return;
        try {
            const res = await fetch("http://localhost:5000/api/tutors/sessions", {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (res.ok) {
                const data = await res.json();
                setSessions(data.sessions || []);
            }
        } catch {
            // Silently fail
        }
    }, [token]);

    useEffect(() => {
        if (token) {
            fetchMatches();
            fetchSessions();
        }
    }, [token, fetchMatches, fetchSessions]);

    const handleOnboardingComplete = async (data: OnboardingData) => {
        try {
            await fetch("http://localhost:5000/api/onboarding/complete", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(data),
            });
            setShowOnboarding(false);
            fetchMatches();
        } catch {
            setShowOnboarding(false);
        }
    };

    const explainMatch = async (matchId: string) => {
        if (matchExplanations[matchId]) return;
        setLoadingExplanation(matchId);
        try {
            const res = await fetch("http://localhost:5000/api/agent/match-explain", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ matchId }),
            });
            const data = await res.json();
            setMatchExplanations((prev) => ({
                ...prev,
                [matchId]: data.hint || data.explanation || "This match was made based on complementary skills and availability.",
            }));
        } catch {
            setMatchExplanations((prev) => ({
                ...prev,
                [matchId]: "Match explanation unavailable.",
            }));
        } finally {
            setLoadingExplanation(null);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="text-primary font-mono text-sm animate-pulse">Loading...</div>
            </div>
        );
    }

    if (!user) return null;

    return (
        <div className="min-h-screen bg-background">
            <Sidebar />
            {/* Onboarding */}
            {showOnboarding && (
                <OnboardingFlow
                    onComplete={handleOnboardingComplete}
                />
            )}

            {/* Top Bar */}
            <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-white/5 md:pl-14">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="text-primary font-black text-xl tracking-tighter glow-text md:hidden">NEXLEARN</div>
                    <div className="hidden md:block" />
                    <div className="flex items-center gap-6">
                        <span className="text-muted-text font-mono text-xs uppercase tracking-widest hidden sm:block">{user.name}</span>
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm border border-primary/20">
                            {user.name.split(" ").map((n: string) => n[0]).join("")}
                        </div>
                    </div>
                </div>
            </header>

            {/* Dashboard Content */}
            <div className={`max-w-7xl mx-auto px-6 py-12 md:pl-20 pb-24 md:pb-12 transition-all duration-500 ${showOnboarding ? "blur-sm pointer-events-none" : ""}`}>

                {/* Welcome Header */}
                <div className="mb-12">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-black text-white tracking-tighter"
                    >
                        Welcome, <span className="text-primary">{user.name.split(" ")[0]}</span>.
                    </motion.h1>
                    <p className="text-muted-text font-mono text-xs uppercase tracking-[0.3em] mt-3">
                        Your learning command center
                    </p>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                    {[
                        { icon: Users, label: "Active Matches", value: matches.length.toString(), color: "text-primary" },
                        { icon: Calendar, label: "Sessions", value: sessions.length.toString(), color: "text-accent" },
                        { icon: BookOpen, label: "Subjects", value: user.onboardingComplete ? "Active" : "Setup", color: "text-yellow-400" },
                        { icon: Zap, label: "Streak", value: "0 days", color: "text-orange-400" },
                    ].map((stat, i) => (
                        <GlassCard key={i} className="text-center">
                            <stat.icon className={`w-6 h-6 ${stat.color} mx-auto mb-2`} />
                            <div className={`text-2xl font-black ${stat.color}`}>{stat.value}</div>
                            <div className="text-muted-text font-mono text-[9px] uppercase tracking-widest mt-1">{stat.label}</div>
                        </GlassCard>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Matches Column */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-black text-white flex items-center gap-2">
                                <Search className="w-5 h-5 text-primary" />
                                Your Matches
                            </h2>
                        </div>

                        {matches.length === 0 ? (
                            <GlassCard className="text-center py-12">
                                <GraduationCap className="w-12 h-12 text-primary/40 mx-auto mb-4" />
                                <h3 className="text-lg font-bold text-white mb-2">No matches yet</h3>
                                <p className="text-muted-text text-sm">
                                    {user.onboardingComplete
                                        ? "We're finding the best study partners for you."
                                        : "Complete onboarding to get matched with peers!"}
                                </p>
                                {!user.onboardingComplete && (
                                    <button
                                        onClick={() => setShowOnboarding(true)}
                                        className="mt-4 px-6 py-2 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all text-sm flex items-center gap-2 mx-auto"
                                    >
                                        Start Onboarding <ArrowRight className="w-4 h-4" />
                                    </button>
                                )}
                            </GlassCard>
                        ) : (
                            <div className="space-y-4">
                                {matches.map((match) => (
                                    <GlassCard key={match._id} className="hover:border-primary/20 transition-colors">
                                        <div className="flex items-start justify-between mb-3">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs border border-primary/20">
                                                    {match.name?.split(" ").map((n: string) => n[0]).join("") || "?"}
                                                </div>
                                                <div>
                                                    <h3 className="text-white font-bold">{match.name}</h3>
                                                    <div className="flex items-center gap-2 mt-0.5">
                                                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                                        <span className="text-muted-text text-[10px] font-mono">
                                                            {match.matchScore ? `${Math.round(match.matchScore)}% match` : "N/A"}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <span className="text-[9px] font-mono uppercase tracking-widest text-accent bg-accent/10 px-2 py-1 rounded-full border border-accent/20">
                                                {match.availability || "Available"}
                                            </span>
                                        </div>

                                        <div className="flex flex-wrap gap-2 mb-3">
                                            {match.subjects?.map((s: string) => (
                                                <span key={s} className="text-[10px] font-mono uppercase tracking-wider text-primary bg-primary/10 px-2 py-1 rounded-lg border border-primary/20">
                                                    {s}
                                                </span>
                                            ))}
                                        </div>

                                        <button
                                            onClick={() => explainMatch(match._id)}
                                            disabled={loadingExplanation === match._id}
                                            className="text-[10px] font-mono uppercase tracking-widest text-muted-text hover:text-primary transition-colors flex items-center gap-1"
                                        >
                                            <Sparkles className="w-3 h-3" />
                                            {loadingExplanation === match._id ? "Thinking..." : "Why this match?"}
                                        </button>

                                        <AnimatePresence>
                                            {matchExplanations[match._id] && (
                                                <motion.div
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: "auto" }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                    className="mt-3 p-3 rounded-lg bg-primary/5 border border-primary/10 text-muted-text text-xs leading-relaxed"
                                                >
                                                    {matchExplanations[match._id]}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </GlassCard>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right Sidebar */}
                    <div className="space-y-6">
                        {/* Upcoming Sessions */}
                        <div>
                            <h2 className="text-lg font-black text-white flex items-center gap-2 mb-4">
                                <Clock className="w-5 h-5 text-accent" />
                                Upcoming Sessions
                            </h2>
                            {sessions.length === 0 ? (
                                <GlassCard className="text-center py-8">
                                    <Calendar className="w-8 h-8 text-white/20 mx-auto mb-3" />
                                    <p className="text-muted-text text-xs font-mono">No sessions scheduled</p>
                                </GlassCard>
                            ) : (
                                <div className="space-y-3">
                                    {sessions.map((session) => (
                                        <GlassCard key={session._id} className="py-4">
                                            <h3 className="text-white font-bold text-sm mb-1">{session.title}</h3>
                                            <div className="flex items-center gap-3 text-muted-text text-[10px] font-mono uppercase tracking-wider">
                                                <span>{session.date}</span>
                                                <span>• {session.participants} peers</span>
                                            </div>
                                        </GlassCard>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Recommended Groups */}
                        <div>
                            <h2 className="text-lg font-black text-white flex items-center gap-2 mb-4">
                                <Users className="w-5 h-5 text-primary" />
                                Recommended Groups
                            </h2>
                            <GlassCard className="text-center py-8">
                                <Users className="w-8 h-8 text-white/20 mx-auto mb-3" />
                                <p className="text-muted-text text-xs font-mono">Groups coming soon</p>
                            </GlassCard>
                        </div>

                        {/* Quick Actions */}
                        <div>
                            <h2 className="text-lg font-black text-white flex items-center gap-2 mb-4">
                                <CheckCircle className="w-5 h-5 text-yellow-400" />
                                Quick Actions
                            </h2>
                            <div className="space-y-2">
                                {!user.onboardingComplete && (
                                    <button
                                        onClick={() => setShowOnboarding(true)}
                                        className="w-full text-left p-4 rounded-xl bg-primary/5 border border-primary/10 hover:bg-primary/10 transition-all text-sm text-white font-mono flex items-center gap-3"
                                    >
                                        <Sparkles className="w-4 h-4 text-primary" />
                                        Complete Onboarding
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
