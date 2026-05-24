"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShieldAlert,
  Flame,
  Truck,
  Phone,
  MessageSquare,
  ChevronRight,
  Clock,
  Compass,
  AlertTriangle,
  UserCheck
} from "lucide-react";
import { getSavedIncidents, Incident, fireStations, trucks } from "@/lib/mock-data";

export default function LiveTrackingPage() {
  const [activeIncident, setActiveIncident] = useState<Incident | null>(null);
  const [eta, setEta] = useState(4);
  const [timelineStatus, setTimelineStatus] = useState<Incident["status"]>("Dispatched");
  const [truckPos, setTruckPos] = useState({ progress: 0 }); // 0 to 100%

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const requestRef = useRef<number | null>(null);

  // Retrieve active incident on mount
  useEffect(() => {
    const incidents = getSavedIncidents();
    // Get latest unresolved incident, or default to Manhattan Broadway
    const active = incidents.find(i => i.status !== "Resolved") || incidents[0];
    if (active) {
      setActiveIncident(active);
      setTimelineStatus(active.status === "Reported" ? "Dispatched" : active.status);
    }
  }, []);

  // Dispatch progress timer & animation loop
  useEffect(() => {
    if (!activeIncident) return;

    // Simulate truck moving from 0 to 100% progress
    const duration = 20000; // 20 seconds mock travel time
    const start = Date.now();

    const updateProgress = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);

      setTruckPos({ progress });

      // Update ETA dynamically
      const remainingEta = Math.max(1, Math.ceil(4 * (1 - progress)));
      setEta(remainingEta);

      // Update status on timeline
      if (progress >= 0.95) {
        setTimelineStatus("On Scene");
      } else if (progress >= 0.3) {
        setTimelineStatus("En Route");
      } else {
        setTimelineStatus("Dispatched");
      }

      if (progress < 1) {
        requestRef.current = requestAnimationFrame(updateProgress);
      }
    };

    requestRef.current = requestAnimationFrame(updateProgress);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [activeIncident]);

  // Draw live vector routing on Canvas
  useEffect(() => {
    if (!canvasRef.current || !activeIncident) return;
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;

    const width = canvasRef.current.width;
    const height = canvasRef.current.height;
    ctx.clearRect(0, 0, width, height);

    // Dark/Light background colors
    const isDark = document.documentElement.classList.contains("dark");
    ctx.fillStyle = isDark ? "#09090b" : "#f8fafc";
    ctx.fillRect(0, 0, width, height);

    // Draw Grid mesh
    ctx.strokeStyle = isDark ? "#18181b" : "#e2e8f0";
    ctx.lineWidth = 1;
    const gridSize = 25;
    for (let x = 0; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Coordinates definition
    // Station starts at bottom left, Incident is top right
    const stationX = 80;
    const stationY = height - 60;
    const incidentX = width - 80;
    const incidentY = 60;

    // Draw optimized routing path (dashed line)
    ctx.strokeStyle = isDark ? "#dc2626" : "#ef4444";
    ctx.lineWidth = 4;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(stationX, stationY);
    // Draw L-shaped routing
    ctx.lineTo(incidentX, stationY);
    ctx.lineTo(incidentX, incidentY);
    ctx.stroke();
    ctx.setLineDash([]); // Reset line dash

    // Draw Station marker
    ctx.fillStyle = isDark ? "#0284c7" : "#0ea5e9";
    ctx.beginPath();
    ctx.arc(stationX, stationY, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = "bold 10px Inter";
    ctx.fillStyle = isDark ? "#71717a" : "#64748b";
    ctx.fillText("STA-12", stationX - 20, stationY + 20);

    // Calculate current Truck position along the L-route
    // Total path length is deltaX + deltaY
    const deltaX = incidentX - stationX;
    const deltaY = stationY - incidentY;
    const totalDist = deltaX + deltaY;
    const currentDist = truckPos.progress * totalDist;

    let truckX = stationX;
    let truckY = stationY;

    if (currentDist <= deltaX) {
      // Horizontal stretch
      truckX = stationX + currentDist;
      truckY = stationY;
    } else {
      // Vertical stretch
      truckX = incidentX;
      truckY = stationY - (currentDist - deltaX);
    }

    // Draw target incident circle pulse
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(incidentX, incidentY, 15 + Math.sin(Date.now() / 100) * 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "rgba(220, 38, 38, 0.15)";
    ctx.beginPath();
    ctx.arc(incidentX, incidentY, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#dc2626";
    ctx.beginPath();
    ctx.arc(incidentX, incidentY, 4, 0, Math.PI * 2);
    ctx.fill();

    // Draw Dispatch Truck marker (flashing red square with engine labels)
    ctx.fillStyle = "#dc2626";
    ctx.fillRect(truckX - 10, truckY - 10, 20, 20);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(truckX - 10, truckY - 10, 20, 20);

    // Draw wheels
    ctx.fillStyle = "#000";
    ctx.fillRect(truckX - 8, truckY - 13, 4, 3);
    ctx.fillRect(truckX + 4, truckY - 13, 4, 3);
    ctx.fillRect(truckX - 8, truckY + 10, 4, 3);
    ctx.fillRect(truckX + 4, truckY + 10, 4, 3);

    // Label Truck
    ctx.font = "black 9px Inter";
    ctx.fillStyle = "#ffffff";
    ctx.fillText("🚒", truckX - 6, truckY + 3);
  }, [activeIncident, truckPos.progress]);

  if (!activeIncident) {
    return (
      <div className="text-center py-20 space-y-4">
        <AlertTriangle className="mx-auto h-16 w-16 text-zinc-400" />
        <h2 className="text-xl font-bold">No Active Reports Logged</h2>
        <p className="text-zinc-500 max-w-sm mx-auto text-sm">
          There are no active emergency incidents registered to track in this session.
        </p>
        <Link
          href="/report"
          className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-700"
        >
          <span>File Report Now</span>
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  // Get assigned station
  const assignedStation = fireStations.find(s => s.id === activeIncident.assignedStationId) || fireStations[0];
  // Get assigned truck
  const assignedTruck = trucks.find(t => t.id === activeIncident.assignedTruckId) || trucks[2];

  const stepsTimeline = [
    { label: "Alert Received", status: "complete" },
    { label: "Dispatch Unit Selected", status: timelineStatus !== "Reported" ? "complete" : "pending" },
    { label: "En Route to Location", status: timelineStatus === "En Route" || timelineStatus === "On Scene" ? "complete" : "pending" },
    { label: "On Scene Triage", status: timelineStatus === "On Scene" ? "complete" : "pending" }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-6 pb-20">
      {/* Tracking Canvas Map - Left Column */}
      <div className="lg:col-span-8 flex flex-col space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
          <div>
            <h2 className="text-2xl font-black tracking-tight text-zinc-950 dark:text-white flex items-center gap-2">
              <Compass className="h-6 w-6 text-red-600 animate-spin-slow" />
              <span>Dispatcher Route Tracking</span>
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">Tracking route efficiency for incident <strong>#{activeIncident.id}</strong></p>
          </div>
          <span className="rounded-full bg-red-600/10 px-3 py-1 text-xs font-black text-red-600 border border-red-500/20 animate-pulse">
            Active Tracking
          </span>
        </div>

        {/* Live Canvas element */}
        <div className="relative rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 aspect-[16/9]">
          <canvas
            ref={canvasRef}
            width={800}
            height={450}
            className="w-full h-full object-cover"
          />
          {/* Radar scan ring */}
          <div className="absolute top-6 right-8 rounded-full bg-red-500/10 p-2 border border-red-500/30 flex items-center justify-center">
            <span className="h-3 w-3 rounded-full bg-red-600 animate-radar" />
          </div>
        </div>
      </div>

      {/* Dispatch Timeline Info - Right Column */}
      <div className="lg:col-span-4 space-y-6">
        {/* ETA & Core Metrics */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-zinc-400 uppercase tracking-widest">EST. ARRIVAL TIME</span>
            <span className="rounded bg-red-600/10 px-2 py-0.5 text-[10px] font-bold text-red-600">Urgent</span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-black text-zinc-950 dark:text-white tracking-tight">{eta}</span>
            <span className="text-md font-bold text-zinc-500">Minutes</span>
          </div>

          <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950 p-4 border border-zinc-100 dark:border-zinc-800/80 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-zinc-700 dark:text-zinc-300">
              <Clock className="h-4 w-4 text-red-500" />
              <span>Latest status: {timelineStatus}</span>
            </div>
            <p className="text-[11px] text-zinc-400">Truck is utilizing high-priority hazard lane access. Average speeds exceeding 45mph.</p>
          </div>
        </div>

        {/* Dispatch Progress Tracker */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 space-y-4 shadow-sm">
          <h3 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-wider">Dispatch Progress</h3>
          <div className="relative pl-6 space-y-6">
            {/* Vert line */}
            <div className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-zinc-200 dark:bg-zinc-800" />

            {stepsTimeline.map((item, idx) => {
              const isDone = item.status === "complete";
              return (
                <div key={idx} className="relative flex items-start gap-4 text-xs">
                  <div
                    className={`absolute -left-[22px] mt-0.5 h-4.5 w-4.5 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                      isDone
                        ? "bg-red-600 border-red-600 text-white"
                        : "bg-white dark:bg-zinc-900 border-zinc-300 dark:border-zinc-700 text-zinc-400"
                    }`}
                  >
                    {isDone && <span className="text-[8px] font-black">✓</span>}
                  </div>
                  <div>
                    <p className={`font-bold ${isDone ? "text-zinc-900 dark:text-white" : "text-zinc-400"}`}>{item.label}</p>
                    {isDone && idx === 0 && <p className="text-[10px] text-zinc-500 mt-0.5">Logged: {new Date(activeIncident.timestamp).toLocaleTimeString()}</p>}
                    {isDone && idx === 1 && <p className="text-[10px] text-zinc-500 mt-0.5">Assigned to: {assignedTruck.name}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Operator Call/Chat buttons */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 space-y-3 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-zinc-100 dark:bg-zinc-800/80 flex items-center justify-center text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
              <UserCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold">Assigned Responder Station</p>
              <p className="text-[11px] text-zinc-400">{assignedStation.name}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <Link
              href="/call"
              className="flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-950 py-3 text-xs font-bold text-zinc-700 dark:text-zinc-300 transition-colors"
            >
              <Phone className="h-4 w-4 text-red-500" />
              <span>Call Dispatch</span>
            </Link>
            <Link
              href="/call"
              className="flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-950 py-3 text-xs font-bold text-zinc-700 dark:text-zinc-300 transition-colors"
            >
              <MessageSquare className="h-4 w-4 text-red-500" />
              <span>Live Chat</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
