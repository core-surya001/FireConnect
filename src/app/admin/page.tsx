"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  ShieldAlert,
  Flame,
  Truck,
  MapPin,
  Clock,
  Compass,
  AlertTriangle,
  BarChart4,
  Layers,
  ThermometerSnowflake,
  Users,
  Building,
  TrendingDown
} from "lucide-react";
import {
  getSavedIncidents,
  fireStations,
  trucks,
  Incident,
  weatherCondition
} from "@/lib/mock-data";

export default function AdminDashboardPage() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setIncidents(getSavedIncidents());
  }, []);

  // Draw regional heatmap on Canvas
  useEffect(() => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;

    const width = canvasRef.current.width;
    const height = canvasRef.current.height;
    ctx.clearRect(0, 0, width, height);

    // Background Map Outline
    const isDark = document.documentElement.classList.contains("dark");
    ctx.fillStyle = isDark ? "#09090b" : "#f8fafc";
    ctx.fillRect(0, 0, width, height);

    // Draw grid
    ctx.strokeStyle = isDark ? "#18181b" : "#e2e8f0";
    ctx.lineWidth = 1;
    const size = 30;
    for (let x = 0; x < width; x += size) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += size) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Heatmap clusters - Draw overlay circles based on active incidents
    incidents.forEach((inc) => {
      // Scale coordinates roughly to fit canvas (Manhattan bounds)
      // Latitudes around 40.71 to 40.75, Longitudes around -73.93 to -74.01
      const latNormalized = (inc.location.lat - 40.70) / 0.06; // 0 to 1
      const lngNormalized = (inc.location.lng - (-74.02)) / 0.10; // 0 to 1

      // Convert to canvas coordinates
      const x = lngNormalized * width;
      const y = height - (latNormalized * height); // invert Y

      // Draw glowing heatmap circle
      const gradient = ctx.createRadialGradient(x, y, 5, x, y, 45);
      if (inc.severity === "Life Threatening" || inc.severity === "Severe") {
        gradient.addColorStop(0, "rgba(220, 38, 38, 0.6)");
        gradient.addColorStop(0.5, "rgba(220, 38, 38, 0.2)");
        gradient.addColorStop(1, "rgba(220, 38, 38, 0)");
      } else {
        gradient.addColorStop(0, "rgba(249, 115, 22, 0.5)");
        gradient.addColorStop(0.5, "rgba(249, 115, 22, 0.15)");
        gradient.addColorStop(1, "rgba(249, 115, 22, 0)");
      }

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, 45, 0, Math.PI * 2);
      ctx.fill();

      // Core point marker
      ctx.fillStyle = inc.status === "Resolved" ? "#22c55e" : "#dc2626";
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draw municipal bounds label
    ctx.font = "bold 9px Inter";
    ctx.fillStyle = isDark ? "#52525b" : "#94a3b8";
    ctx.fillText("Manhattan Grid Sector 4", 15, 25);
  }, [incidents]);

  const activeCount = incidents.filter(i => i.status !== "Resolved").length;
  const resolvedCount = incidents.filter(i => i.status === "Resolved").length;
  const dispatchActive = trucks.filter(t => t.status === "Dispatched").length;

  // Chart data: Monthly Response Times
  const chartData = [
    { label: "Dec", val: 5.6 },
    { label: "Jan", val: 5.2 },
    { label: "Feb", val: 5.1 },
    { label: "Mar", val: 4.9 },
    { label: "Apr", val: 4.8 },
    { label: "May", val: 4.6 }
  ];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 py-6 pb-20 select-none">
      {/* Metric Cards Row */}
      <div className="xl:col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Active Emergencies */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-sm flex items-center gap-4">
          <div className="rounded-xl bg-red-100 dark:bg-red-950/40 p-3 text-red-600">
            <Flame className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Active Alerts</p>
            <h3 className="text-xl font-black text-zinc-900 dark:text-white mt-0.5">{activeCount} Incidents</h3>
          </div>
        </div>

        {/* Dispatch Truck Fleet */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-sm flex items-center gap-4">
          <div className="rounded-xl bg-orange-100 dark:bg-orange-950/40 p-3 text-orange-600">
            <Truck className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">En Route Fleet</p>
            <h3 className="text-xl font-black text-zinc-900 dark:text-white mt-0.5">{dispatchActive} Trucks</h3>
          </div>
        </div>

        {/* Average response time */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-sm flex items-center gap-4">
          <div className="rounded-xl bg-sky-100 dark:bg-sky-950/40 p-3 text-sky-600">
            <Clock className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Avg Response</p>
            <h3 className="text-xl font-black text-zinc-900 dark:text-white mt-0.5">4.8 Minutes</h3>
          </div>
        </div>

        {/* Resolved Count */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-sm flex items-center gap-4">
          <div className="rounded-xl bg-green-100 dark:bg-green-950/40 p-3 text-green-600">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Resolved Today</p>
            <h3 className="text-xl font-black text-zinc-900 dark:text-white mt-0.5">{resolvedCount} Reports</h3>
          </div>
        </div>
      </div>

      {/* Interactive Map Heatmap Canvas - Left 7 Columns */}
      <div className="xl:col-span-7 flex flex-col space-y-4">
        <div className="border-b border-zinc-200 dark:border-zinc-800 pb-3">
          <h3 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <Compass className="h-5 w-5 text-red-600" />
            <span>Geographic Incident Heatmap</span>
          </h3>
          <p className="text-xs text-zinc-500 mt-0.5">Geographic density distribution mapping based on severity categories.</p>
        </div>

        <div className="relative rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 aspect-[16/10]">
          <canvas
            ref={canvasRef}
            width={600}
            height={375}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Performance Reports Chart - Right 5 Columns */}
      <div className="xl:col-span-5 flex flex-col space-y-4">
        <div className="border-b border-zinc-200 dark:border-zinc-800 pb-3">
          <h3 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <BarChart4 className="h-5 w-5 text-red-600" />
            <span>Response Time Trends</span>
          </h3>
          <p className="text-xs text-zinc-500 mt-0.5">Response metrics chart showing average dispatch speeds (in minutes).</p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 h-full flex flex-col justify-between shadow-sm min-h-[300px]">
          {/* Custom SVG Column Chart */}
          <div className="flex-1 flex items-end justify-between gap-3 px-2 pt-6 pb-2 border-b border-zinc-100 dark:border-zinc-800">
            {chartData.map((data, idx) => {
              // Scale height based on response speed (max 7m)
              const pct = (data.val / 7.0) * 100;
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                  {/* Tooltip bar */}
                  <span className="text-[10px] font-black text-red-600 dark:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    {data.val}m
                  </span>
                  {/* Custom SVG Column */}
                  <div className="w-full bg-zinc-100 dark:bg-zinc-950 rounded-t-lg overflow-hidden h-36 flex items-end">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${pct}%` }}
                      transition={{ duration: 0.8, delay: idx * 0.1 }}
                      className="w-full bg-red-600 group-hover:bg-red-700 transition-colors"
                    />
                  </div>
                  <span className="text-[10px] font-bold text-zinc-400 uppercase">{data.label}</span>
                </div>
              );
            })}
          </div>

          <div className="pt-3 flex items-center justify-between text-xs text-zinc-500">
            <span className="flex items-center gap-1">
              <TrendingDown className="h-4 w-4 text-emerald-500" />
              <span>Response speeds increased by <strong>18%</strong> since Dec</span>
            </span>
          </div>
        </div>
      </div>

      {/* Fire Station Directory Grid - Bottom 12 Columns */}
      <div className="xl:col-span-12 space-y-4">
        <div className="border-b border-zinc-200 dark:border-zinc-800 pb-3">
          <h3 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <Building className="h-5 w-5 text-red-600" />
            <span>Fire Station Management Directory</span>
          </h3>
          <p className="text-xs text-zinc-500 mt-0.5">Municipal fleet directory, response capacities, and active firefighter coverage.</p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950 font-bold uppercase text-zinc-400 tracking-wider">
                <th className="p-4">Station ID</th>
                <th className="p-4">Station Name</th>
                <th className="p-4">Physical Address</th>
                <th className="p-4">Available / Total Trucks</th>
                <th className="p-4">Active Crews</th>
                <th className="p-4">Avg Response Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 text-zinc-700 dark:text-zinc-300">
              {fireStations.map((station) => (
                <tr key={station.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-950 transition-colors">
                  <td className="p-4 font-black">{station.id}</td>
                  <td className="p-4 font-bold text-zinc-900 dark:text-white">{station.name}</td>
                  <td className="p-4 text-zinc-400">{station.address}</td>
                  <td className="p-4">
                    <span className="font-black text-zinc-900 dark:text-white">{station.availableTrucks}</span> / {station.totalTrucks} Trucks
                  </td>
                  <td className="p-4">{station.activeCrews} Active Crews</td>
                  <td className="p-4 font-bold text-red-600 dark:text-red-500">{station.avgResponseTime} Minutes</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
