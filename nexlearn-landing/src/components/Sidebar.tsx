"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
    LayoutDashboard,
    Search,
    Users,
    Calendar,
    Settings,
    LogOut,
} from "lucide-react";

const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: Search, label: "Find Study Partner", href: "/dashboard" },
    { icon: Users, label: "Study Groups", href: "/dashboard" },
    { icon: Calendar, label: "Sessions", href: "/dashboard" },
    { icon: Settings, label: "Settings", href: "/dashboard" },
];

export const Sidebar = () => {
    const [expanded, setExpanded] = useState(false);
    const { user, logout } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    return (
        <>
            {/* Desktop Sidebar */}
            <aside
                onMouseEnter={() => setExpanded(true)}
                onMouseLeave={() => setExpanded(false)}
                className="fixed left-0 top-0 h-screen z-[60] hidden md:flex flex-col justify-between py-6 border-r border-white/5 bg-[#0a0c12]/80 backdrop-blur-xl transition-all duration-300 ease-in-out"
                style={{ width: expanded ? 220 : 56 }}
            >
                {/* Logo */}
                <div className="px-4 mb-8 overflow-hidden whitespace-nowrap">
                    <div className="text-primary font-black text-xl tracking-tighter glow-text">
                        {expanded ? "NEXLEARN" : "N"}
                    </div>
                </div>

                {/* Nav Items */}
                <nav className="flex-1 flex flex-col gap-1 px-2">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <button
                                key={item.label}
                                onClick={() => router.push(item.href)}
                                className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group overflow-hidden whitespace-nowrap ${isActive
                                        ? "bg-primary/10 text-primary border border-primary/20"
                                        : "text-muted-text hover:text-white hover:bg-white/5 border border-transparent"
                                    }`}
                            >
                                <item.icon className="w-5 h-5 shrink-0" />
                                <span
                                    className={`font-mono text-[11px] uppercase tracking-widest font-bold transition-opacity duration-300 ${expanded ? "opacity-100" : "opacity-0"
                                        }`}
                                >
                                    {item.label}
                                </span>
                            </button>
                        );
                    })}
                </nav>

                {/* Account & Logout */}
                <div className="px-2 space-y-2 border-t border-white/5 pt-4 mt-4">
                    <div className="flex items-center gap-3 px-3 py-3 rounded-xl overflow-hidden whitespace-nowrap">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs border border-primary/20 shrink-0">
                            {user?.name
                                ?.split(" ")
                                .map((n: string) => n[0])
                                .join("") || "U"}
                        </div>
                        <div
                            className={`transition-opacity duration-300 ${expanded ? "opacity-100" : "opacity-0"
                                }`}
                        >
                            <div className="text-white text-xs font-bold truncate max-w-[140px]">
                                {user?.name || "User"}
                            </div>
                            <div className="text-muted-text text-[10px] font-mono truncate max-w-[140px]">
                                {user?.email || ""}
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={logout}
                        className="flex items-center gap-3 px-3 py-3 rounded-xl text-muted-text hover:text-red-400 hover:bg-red-500/5 transition-all duration-200 w-full overflow-hidden whitespace-nowrap border border-transparent hover:border-red-500/10"
                    >
                        <LogOut className="w-5 h-5 shrink-0" />
                        <span
                            className={`font-mono text-[11px] uppercase tracking-widest font-bold transition-opacity duration-300 ${expanded ? "opacity-100" : "opacity-0"
                                }`}
                        >
                            Logout
                        </span>
                    </button>
                </div>
            </aside>

            {/* Mobile Bottom Navigation */}
            <nav className="fixed bottom-0 left-0 right-0 z-[60] md:hidden bg-[#0a0c12]/95 backdrop-blur-xl border-t border-white/5">
                <div className="flex items-center justify-around py-2 px-2">
                    {navItems.slice(0, 4).map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <button
                                key={item.label}
                                onClick={() => router.push(item.href)}
                                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all ${isActive ? "text-primary" : "text-muted-text"
                                    }`}
                            >
                                <item.icon className="w-5 h-5" />
                                <span className="text-[8px] font-mono uppercase tracking-wider font-bold">
                                    {item.label.split(" ")[0]}
                                </span>
                            </button>
                        );
                    })}
                    <button
                        onClick={logout}
                        className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-muted-text hover:text-red-400 transition-all"
                    >
                        <LogOut className="w-5 h-5" />
                        <span className="text-[8px] font-mono uppercase tracking-wider font-bold">
                            Logout
                        </span>
                    </button>
                </div>
            </nav>
        </>
    );
};
