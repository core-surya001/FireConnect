"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldAlert,
  Flame,
  Truck,
  MapPin,
  Clock,
  Compass,
  AlertTriangle,
  UserCheck,
  CheckCircle,
  Play,
  CheckCircle2,
  TrendingUp,
  Layers,
  ThermometerSnowflake
} from "lucide-react";
import {
  getSavedIncidents,
  saveIncidents,
  fireStations,
  trucks,
  Incident,
  FireStation,
  Truck as TruckType,
  weatherCondition
} from "@/lib/mock-data";

export default function FireStationDashboard() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [selectedStationId, setSelectedStationId] = useState(fireStations[0].id);
  const [selectedTruckId, setSelectedTruckId] = useState("");
  const [dispatchSuccess, setDispatchSuccess] = useState(false);

  // Load data
  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const data = getSavedIncidents();
    setIncidents(data);
    // Find first unresolved incident to select by default
    const active = data.find(i => i.status !== "Resolved") || data[0] || null;
    setSelectedIncident(active);
  };

  // Re-sync truck selection when station changes
  useEffect(() => {
    const stationTrucks = trucks.filter(t => t.stationId === selectedStationId && t.status === "Available");
    if (stationTrucks.length > 0) {
      setSelectedTruckId(stationTrucks[0].id);
    } else {
      setSelectedTruckId("");
    }
  }, [selectedStationId]);

  // Dispatch trigger handler
  const handleDispatch = () => {
    if (!selectedIncident || !selectedTruckId) return;

    const db = getSavedIncidents();
    const updated = db.map((inc) => {
      if (inc.id === selectedIncident.id) {
        return {
          ...inc,
          status: "Dispatched" as const,
          assignedTruckId: selectedTruckId,
          assignedStationId: selectedStationId,
          etaMinutes: 5
        };
      }
      return inc;
    });

    saveIncidents(updated);
    setDispatchSuccess(true);

    setTimeout(() => {
      setDispatchSuccess(false);
      loadData();
    }, 2000);
  };

  // Mark incident resolved
  const handleResolve = (id: string) => {
    const db = getSavedIncidents();
    const updated = db.map((inc) => {
      if (inc.id === id) {
        return {
          ...inc,
          status: "Resolved" as const
        };
      }
      return inc;
    });

    saveIncidents(updated);
    loadData();
  };

  // Helper sorting priorities: Life Threatening > Severe > Medium > Small
  const getPriorityWeight = (sev: Incident["severity"]) => {
    if (sev === "Life Threatening") return 4;
    if (sev === "Severe") return 3;
    if (sev === "Medium") return 2;
    return 1;
  };

  const sortedIncidents = [...incidents].sort((a, b) => {
    // Resolved incidents go to bottom
    if (a.status === "Resolved" && b.status !== "Resolved") return 1;
    if (a.status !== "Resolved" && b.status === "Resolved") return -1;
    // Then sort by severity
    return getPriorityWeight(b.severity) - getPriorityWeight(a.severity);
  });

  const activeCount = incidents.filter(i => i.status !== "Resolved").length;
  const availableTrucksCount = trucks.filter(t => t.status === "Available").length;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 py-6 pb-20 select-none">
      {/* HEADER BAR */}
      <div className="xl:col-span-12 flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4 gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-zinc-950 dark:text-white flex items-center gap-2">
            <ShieldAlert className="h-7 w-7 text-red-600 animate-siren" />
            <span>Station Command Deck</span>
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">Municipal Dispatch & Priority Triage Terminal</p>
        </div>

        {/* Dashboard widgets ticker */}
        <div className="flex flex-wrap gap-4 text-xs">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2 flex items-center gap-3">
            <Flame className="h-4 w-4 text-red-600" />
            <div>
              <p className="text-zinc-400 font-semibold">Active Incidents</p>
              <p className="font-black text-sm text-zinc-900 dark:text-white">{activeCount}</p>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2 flex items-center gap-3">
            <Truck className="h-4 w-4 text-emerald-500" />
            <div>
              <p className="text-zinc-400 font-semibold">Fleet Available</p>
              <p className="font-black text-sm text-zinc-900 dark:text-white">{availableTrucksCount} / {trucks.length}</p>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2 flex items-center gap-3">
            <Clock className="h-4 w-4 text-sky-500" />
            <div>
              <p className="text-zinc-400 font-semibold">Avg Response</p>
              <p className="font-black text-sm text-zinc-900 dark:text-white">4.8 min</p>
            </div>
          </div>
        </div>
      </div>

      {/* Incident Queue - Left 4 Columns */}
      <div className="xl:col-span-4 space-y-4">
        <h3 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-wider">Active Incident Queue</h3>

        <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
          {sortedIncidents.map((inc) => {
            const isSelected = selectedIncident?.id === inc.id;
            const isResolved = inc.status === "Resolved";
            const severityColor =
              inc.severity === "Life Threatening"
                ? "bg-red-900/10 text-red-700 border-red-300 dark:border-red-900/50"
                : inc.severity === "Severe"
                ? "bg-red-500/10 text-red-600 border-red-200"
                : inc.severity === "Medium"
                ? "bg-orange-500/10 text-orange-600 border-orange-200"
                : "bg-green-500/10 text-green-600 border-green-200";

            return (
              <button
                key={inc.id}
                onClick={() => setSelectedIncident(inc)}
                className={`w-full text-left rounded-xl border p-4 transition-all flex flex-col gap-2 ${
                  isSelected
                    ? "border-red-600 bg-red-500/5 dark:bg-red-950/20"
                    : "border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-black text-xs text-zinc-950 dark:text-white">{inc.id}</span>
                  <span className={`text-[9px] font-black border rounded px-1.5 py-0.5 uppercase tracking-wider ${severityColor}`}>
                    {inc.severity}
                  </span>
                </div>

                <div className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1">
                  <p className="font-bold flex items-center gap-1">
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span className="truncate">{inc.location.address}</span>
                  </p>
                  <p className="text-[10px] text-zinc-400 truncate italic">&ldquo;{inc.notes}&rdquo;</p>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800 pt-2 w-full text-[9px] font-bold text-zinc-400">
                  <span>Logged: {new Date(inc.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  <span className={`rounded-full px-2 py-0.5 uppercase ${
                    isResolved ? "bg-zinc-100 text-zinc-500" : "bg-red-600 text-white animate-pulse"
                  }`}>{inc.status}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Incident & Dispatch Console - Middle 5 Columns */}
      <div className="xl:col-span-5 space-y-4">
        <h3 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-wider">Triage & Dispatch Deck</h3>

        {selectedIncident ? (
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 space-y-5 shadow-sm relative">
            {/* Success overlay */}
            <AnimatePresence>
              {dispatchSuccess && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-white/95 dark:bg-zinc-900/95 z-20 flex flex-col items-center justify-center gap-2 rounded-2xl"
                >
                  <CheckCircle2 className="h-10 w-10 text-emerald-500 animate-bounce" />
                  <p className="font-black text-sm uppercase tracking-wider">VEHICLE DISPATCHED SUCCESSFULLY</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Info detail Card */}
            <div className="space-y-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-black text-lg text-zinc-950 dark:text-white">Incident Details</h4>
                  <p className="text-xs text-zinc-400">Reporter: {selectedIncident.reporterName || "Anonymous"}</p>
                </div>
                {selectedIncident.status !== "Resolved" && (
                  <button
                    onClick={() => handleResolve(selectedIncident.id)}
                    className="rounded bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] uppercase px-2.5 py-1.5 transition-colors cursor-pointer"
                  >
                    Mark Resolved
                  </button>
                )}
              </div>

              {/* Photo preview if present */}
              {selectedIncident.mediaUrl && (
                <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 h-36">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={selectedIncident.mediaUrl}
                    alt="Active Incident"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950 p-4 border border-zinc-100 dark:border-zinc-800/80 text-xs space-y-2">
                <p>📍 Location: <strong>{selectedIncident.location.address}</strong></p>
                <p>👥 Trapped Count: <strong>{selectedIncident.peopleTrapped} Citizens</strong></p>
                <p className="text-zinc-500 leading-relaxed italic">&ldquo;{selectedIncident.notes}&rdquo;</p>
              </div>
            </div>

            {/* Active Dispatch form */}
            {selectedIncident.status !== "Resolved" && selectedIncident.status !== "En Route" && selectedIncident.status !== "On Scene" ? (
              <div className="space-y-4">
                <h4 className="font-bold text-sm text-zinc-950 dark:text-white">Assign Dispatch Crew</h4>

                <div className="space-y-3 text-xs">
                  {/* Select Station */}
                  <div className="space-y-1">
                    <label className="font-bold text-zinc-400 uppercase tracking-wide">Select Station Hub</label>
                    <select
                      value={selectedStationId}
                      onChange={(e) => setSelectedStationId(e.target.value)}
                      className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 p-2.5 focus:ring-1 focus:ring-red-500 focus:outline-none transition-colors"
                    >
                      {fireStations.map((station) => (
                        <option key={station.id} value={station.id}>
                          {station.name} (Response: {station.avgResponseTime}m)
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Select Truck */}
                  <div className="space-y-1">
                    <label className="font-bold text-zinc-400 uppercase tracking-wide">Select Available Truck</label>
                    <select
                      value={selectedTruckId}
                      onChange={(e) => setSelectedTruckId(e.target.value)}
                      disabled={!selectedTruckId}
                      className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 p-2.5 focus:ring-1 focus:ring-red-500 focus:outline-none transition-colors disabled:bg-zinc-200 dark:disabled:bg-zinc-800"
                    >
                      {trucks
                        .filter(t => t.stationId === selectedStationId && t.status === "Available")
                        .map((truck) => (
                          <option key={truck.id} value={truck.id}>
                            {truck.name} - {truck.type} ({truck.crewNames.join(", ")})
                          </option>
                        ))}
                      {trucks.filter(t => t.stationId === selectedStationId && t.status === "Available").length === 0 && (
                        <option value="">No trucks available at this station</option>
                      )}
                    </select>
                  </div>
                </div>

                <button
                  onClick={handleDispatch}
                  disabled={!selectedTruckId}
                  className="w-full rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-sm py-4 flex items-center justify-center gap-1.5 transition-all shadow-md shadow-red-600/10 disabled:bg-zinc-400 dark:disabled:bg-zinc-800 cursor-pointer"
                >
                  <Play className="h-4 w-4" />
                  <span>CONFIRM VEHICLE DISPATCH</span>
                </button>
              </div>
            ) : (
              <div className="rounded-xl bg-green-500/10 border border-green-500/20 p-4 text-xs text-green-700 dark:text-green-400 flex items-center gap-2.5 font-bold">
                <CheckCircle className="h-5 w-5 shrink-0" />
                <span>Responder vehicles are already dispatched or incident is resolved.</span>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-2xl border border-zinc-200 bg-white p-10 dark:border-zinc-800 dark:bg-zinc-900 text-center text-zinc-400 text-xs shadow-sm">
            Select an incident from the queue to start triage management.
          </div>
        )}
      </div>

      {/* Fleet & Regional Statistics - Right 3 Columns */}
      <div className="xl:col-span-3 space-y-6">
        <h3 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-wider">Fleet & Hazards</h3>

        {/* Weather Hazards */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 space-y-4 shadow-sm">
          <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-500 flex items-center gap-1.5">
            <ThermometerSnowflake className="h-4.5 w-4.5 text-red-500" />
            <span>Weather Risk Factors</span>
          </h4>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-zinc-400">Local Temp:</span>
              <span className="font-black">{weatherCondition.temp}°F</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Humidity:</span>
              <span className="font-black text-red-500">{weatherCondition.humidity}% (Dry)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Wind Speeds:</span>
              <span className="font-black">{weatherCondition.windSpeed} mph {weatherCondition.windDirection}</span>
            </div>
            <div className="border-t border-zinc-100 dark:border-zinc-800 pt-2 flex items-center justify-between">
              <span className="font-bold text-zinc-700 dark:text-zinc-300">Spread Danger:</span>
              <span className="rounded bg-red-600 px-2 py-0.5 text-[9px] font-black text-white uppercase tracking-widest">{weatherCondition.riskFactor}</span>
            </div>
          </div>
        </div>

        {/* Fleet roster status */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 space-y-4 shadow-sm">
          <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-500 flex items-center gap-1.5">
            <Layers className="h-4.5 w-4.5 text-red-500" />
            <span>Fleet Live Roster</span>
          </h4>

          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
            {trucks.map((truck) => {
              const isAvailable = truck.status === "Available";
              return (
                <div key={truck.id} className="rounded-xl border border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-950 p-3 text-[10px] space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-zinc-900 dark:text-white">{truck.name}</span>
                    <span className={`rounded-full px-1.5 py-0.5 uppercase text-[8px] font-bold ${
                      isAvailable ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" : "bg-red-600 text-white animate-pulse"
                    }`}>{truck.status}</span>
                  </div>
                  <p className="text-zinc-400 font-semibold">{truck.type}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
