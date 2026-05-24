"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShieldAlert,
  Flame,
  Clock,
  MapPin,
  Heart,
  Users,
  CheckCircle,
  ArrowRight,
  TrendingUp,
  FileText,
  PhoneCall
} from "lucide-react";
import { getSavedIncidents } from "@/lib/mock-data";

export default function LandingPage() {
  const [activeReports, setActiveReports] = useState(0);

  useEffect(() => {
    const incidents = getSavedIncidents();
    setActiveReports(incidents.filter(i => i.status !== "Resolved").length);
  }, []);

  const stats = [
    { label: "Avg. Dispatch Time", value: "4.8 Mins", desc: "Fastest response nationwide", icon: Clock },
    { label: "Municipalities Served", value: "45+", desc: "Verified system integrations", icon: MapPin },
    { label: "Active Dispatchers", value: "240+", desc: "Standby 24/7/365", icon: Users },
    { label: "Successful Saves", value: "99.8%", desc: "Direct response efficiency", icon: Heart }
  ];

  const steps = [
    {
      step: "01",
      title: "Quick-Tap Emergency",
      desc: "One-click activation alerts the municipal network instantly. No complex login required for urgent reports."
    },
    {
      step: "02",
      title: "Automatic GPS & AI",
      desc: "System grabs high-precision GPS coordinates while AI analyzes media uploads to estimate fire category."
    },
    {
      step: "03",
      title: "En-Route Tracking",
      desc: "Track dispatch route in real time. Coordinate with emergency call operators over live chat, voice, or video."
    }
  ];

  const safetyTips = [
    {
      title: "Structure Fire Protocol",
      tips: [
        "Stay low under the smoke and crawl to safety.",
        "Touch doors with back of hand before opening.",
        "Never use elevators; use designated escape stairs."
      ],
      theme: "red"
    },
    {
      title: "Kitchen Fire Protocol",
      tips: [
        "Never throw water on a grease fire.",
        "Smother fire by sliding a metal lid over the pan.",
        "Turn off the heat source immediately if safe."
      ],
      theme: "orange"
    },
    {
      title: "Evacuation Guidelines",
      tips: [
        "Establish a family assembly point outside.",
        "Do not return inside for pets or valuables.",
        "Call 911 / FireConnect immediately upon exit."
      ],
      theme: "sky"
    }
  ];

  return (
    <div className="space-y-16 py-6 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-zinc-900 border border-zinc-800 text-white p-8 md:p-16">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 h-80 w-80 rounded-full bg-red-600/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            {/* Live Indicator */}
            <div className="inline-flex items-center gap-2 rounded-full bg-red-950/60 border border-red-800 px-3 py-1 text-xs font-bold text-red-400">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500 animate-ping" />
              <span>SYSTEM READY: {activeReports} ACTIVE MUNICIPAL DISPATCHES</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
              Seconds Save Lives.<br />
              <span className="text-red-500">Report Incidents Instantly.</span>
            </h1>

            <p className="text-zinc-400 text-md md:text-lg max-w-xl">
              FireConnect provides direct, milliseconds-grade alert routing to municipal fire departments. Get automated GPS dispatching, AI severity assessment, and live route tracking.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link
                href="/report"
                className="flex items-center justify-center gap-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-lg px-8 py-5 transition-all shadow-lg shadow-red-600/40 hover:-translate-y-0.5 active:translate-y-0 animate-siren"
              >
                <ShieldAlert className="h-6 w-6 animate-pulse" />
                <span>REPORT FIRE NOW</span>
              </Link>

              <Link
                href="/call"
                className="flex items-center justify-center gap-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-md px-6 py-5 border border-zinc-700 transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <PhoneCall className="h-5 w-5 text-red-500" />
                <span>Call Emergency Operator</span>
              </Link>
            </div>
          </div>

          {/* Quick Info Box / Triage Status */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-6 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">Active Live Report Triage</span>
                <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/20">Operational</span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1 rounded-full bg-red-950/60 p-1 text-red-500 border border-red-900">
                    <Flame className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">Automatic Dispatch Link</h3>
                    <p className="text-xs text-zinc-400 mt-0.5">Alerts mapped stations matching geographical region parameters.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1 rounded-full bg-amber-950/60 p-1 text-amber-500 border border-amber-900">
                    <TrendingUp className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">AI Damage Assessment</h3>
                    <p className="text-xs text-zinc-400 mt-0.5">Identifies smoke structure, flames, and threat levels from upload logs.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1 rounded-full bg-sky-950/60 p-1 text-sky-500 border border-sky-900">
                    <CheckCircle className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">SMS Broadcasting</h3>
                    <p className="text-xs text-zinc-400 mt-0.5">Alerts designated family members with active live-tracking links.</p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-zinc-900/60 p-4 text-xs text-zinc-400 border border-zinc-800">
                <strong>Important Notice:</strong> Filing false reports is a serious municipal offense. All submissions log geolocation coordinates and IP headers.
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trusted By Municipalities */}
      <section className="text-center space-y-4">
        <h2 className="text-xs font-black uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
          Trusted & Integrated Municipal Networks
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-16 opacity-75 grayscale hover:grayscale-0 transition-all duration-300">
          <div className="flex items-center gap-2 text-md font-bold tracking-tight text-zinc-600 dark:text-zinc-400">
            <ShieldAlert className="h-6 w-6 text-red-500" />
            <span>Manhattan Fire Board</span>
          </div>
          <div className="flex items-center gap-2 text-md font-bold tracking-tight text-zinc-600 dark:text-zinc-400">
            <Flame className="h-6 w-6 text-red-500 animate-pulse" />
            <span>Metro Dispatch Alliance</span>
          </div>
          <div className="flex items-center gap-2 text-md font-bold tracking-tight text-zinc-600 dark:text-zinc-400">
            <CheckCircle className="h-6 w-6 text-red-500" />
            <span>Dept of Civil Defense</span>
          </div>
          <div className="flex items-center gap-2 text-md font-bold tracking-tight text-zinc-600 dark:text-zinc-400">
            <MapPin className="h-6 w-6 text-red-500" />
            <span>NY Emergency Dispatch</span>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 transition-all hover:border-red-500/30"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-3xl font-black tracking-tight mt-4 text-zinc-900 dark:text-white">
                {stat.value}
              </h3>
              <p className="text-sm font-bold text-zinc-700 dark:text-zinc-300 mt-1">
                {stat.label}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-0.5">
                {stat.desc}
              </p>
            </div>
          );
        })}
      </section>

      {/* How It Works */}
      <section className="space-y-10">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white">
            System Operations Pipeline
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            How FireConnect coordinates with response agencies during emergency calls.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 space-y-4"
            >
              <span className="absolute top-4 right-4 text-5xl font-black text-zinc-100 dark:text-zinc-800 select-none">
                {item.step}
              </span>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white relative z-10">
                {item.title}
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 relative z-10 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Safety Advisory */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white">
              Critical Safety Protocols
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Immediate action sheets. Read and save these guidelines.
            </p>
          </div>
          <Link
            href="/citizen"
            className="flex items-center gap-1.5 text-sm font-bold text-red-600 dark:text-red-500 hover:underline"
          >
            <span>View Family Emergency Contacts</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {safetyTips.map((card, idx) => {
            const colors =
              card.theme === "red"
                ? "border-red-200 bg-red-50/30 dark:border-red-900/40 dark:bg-red-950/10 text-red-800 dark:text-red-400"
                : card.theme === "orange"
                ? "border-orange-200 bg-orange-50/30 dark:border-orange-900/40 dark:bg-orange-950/10 text-orange-800 dark:text-orange-400"
                : "border-sky-200 bg-sky-50/30 dark:border-sky-900/40 dark:bg-sky-950/10 text-sky-800 dark:text-sky-400";

            return (
              <div
                key={idx}
                className={`rounded-2xl border p-6 space-y-4 ${colors}`}
              >
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Flame className="h-5 w-5 shrink-0" />
                  {card.title}
                </h3>
                <ul className="space-y-2.5 text-xs">
                  {card.tips.map((tip, tipIdx) => (
                    <li key={tipIdx} className="flex gap-2 items-start leading-relaxed">
                      <span className="font-bold text-zinc-500 mt-0.5">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
