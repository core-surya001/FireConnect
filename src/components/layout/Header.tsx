"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame, Bell, PhoneCall, ShieldAlert, MonitorCheck, LayoutDashboard, Sun, Moon } from "lucide-react";
import { getSavedIncidents } from "@/lib/mock-data";

export default function Header() {
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(true);
  const [activeAlerts, setActiveAlerts] = useState(0);

  useEffect(() => {
    // Check local storage or set dark mode by default
    const savedTheme = localStorage.getItem("fireconnect_theme");
    const dark = savedTheme ? savedTheme === "dark" : true;
    setIsDark(dark);
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    // Read active incidents
    const incidents = getSavedIncidents();
    const active = incidents.filter(i => i.status !== "Resolved").length;
    setActiveAlerts(active);

    // Listen to local incidents updates
    const interval = setInterval(() => {
      const updated = getSavedIncidents();
      setActiveAlerts(updated.filter(i => i.status !== "Resolved").length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("fireconnect_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("fireconnect_theme", "light");
    }
  };

  const navItems = [
    { name: "Landing", path: "/", icon: Flame },
    { name: "Track Live", path: "/track", icon: ShieldAlert },
    { name: "Call Operator", path: "/call", icon: PhoneCall },
    { name: "Citizen Panel", path: "/citizen", icon: LayoutDashboard },
    { name: "Responder Desk", path: "/station", icon: MonitorCheck },
    { name: "Admin Dashboard", path: "/admin", icon: Bell },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/90 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/90 text-zinc-900 dark:text-zinc-100 transition-colors duration-200">
      {/* Live Warning Banner */}
      <div className="flex h-9 w-full items-center justify-between bg-red-600 px-4 text-xs font-bold uppercase tracking-widest text-white animate-pulse">
        <div className="flex items-center gap-2">
          <Flame className="h-4 w-4 animate-bounce" />
          <span>OFFICIAL GOVERNMENT PORTAL • FIRE DISPATCH STANDBY: ACTIVE</span>
        </div>
        <div className="hidden sm:flex items-center gap-4">
          <span>RESPONSE DELAY: &lt; 5 MINS</span>
          <span className="h-2 w-2 rounded-full bg-white animate-ping"></span>
          <span>{activeAlerts} ACTIVE EMERGENCIES</span>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="rounded-lg bg-red-600 p-2 text-white group-hover:bg-red-700 transition-colors animate-siren">
            <Flame className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tight text-red-600 dark:text-red-500">FIRE<span className="text-zinc-900 dark:text-white">CONNECT</span></h1>
            <p className="text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Emergency Dispatch Network</p>
          </div>
        </Link>

        {/* Desktop Navigation links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400"
                    : "hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-600 dark:text-zinc-400"
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? "text-red-500" : ""}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Utilities & CTAs */}
        <div className="flex items-center gap-3">
          {/* Light/Dark Toggle */}
          <button
            onClick={toggleTheme}
            className="rounded-lg p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors border border-zinc-200 dark:border-zinc-800"
            aria-label="Toggle Theme"
          >
            {isDark ? (
              <Sun className="h-5 w-5 text-amber-500 animate-spin-slow" />
            ) : (
              <Moon className="h-5 w-5 text-slate-700" />
            )}
          </button>

          {/* Quick Alarm Button */}
          <Link
            href="/report"
            className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-black text-white hover:bg-red-700 active:scale-95 transition-all shadow-md shadow-red-600/30 animate-siren"
          >
            <ShieldAlert className="h-4 w-4" />
            <span>REPORT FIRE</span>
          </Link>
        </div>
      </div>

      {/* Mobile Nav Sticky Ticker (Visible on mobile screens) */}
      <div className="flex lg:hidden overflow-x-auto border-t border-zinc-100 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-900/50 py-2 px-4 gap-4 no-scrollbar">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? "bg-red-600 text-white"
                  : "bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
              }`}
            >
              <Icon className="h-3 w-3" />
              {item.name}
            </Link>
          );
        })}
      </div>
    </header>
  );
}
