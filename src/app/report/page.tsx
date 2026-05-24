"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Camera,
  Users,
  Flame,
  AlertOctagon,
  CheckCircle2,
  Loader2,
  Upload,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  ShieldAlert,
  X
} from "lucide-react";
import { getSavedIncidents, saveIncidents, Incident, getSavedContacts } from "@/lib/mock-data";

export default function EmergencyReportPage() {
  const router = useRouter();

  // Form State
  const [gpsLoading, setGpsLoading] = useState(false);
  const [location, setLocation] = useState<{ lat: number; lng: number; address: string } | null>(null);
  const [severity, setSeverity] = useState<Incident["severity"] | "">("");
  const [peopleTrapped, setPeopleTrapped] = useState(0);
  const [notes, setNotes] = useState("");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [broadcastFamily, setBroadcastFamily] = useState(true);

  // Workflow State
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [newIncidentId, setNewIncidentId] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Auto-detect GPS on mount
  useEffect(() => {
    detectLocation();
  }, []);

  // Draw simulated map on canvas
  useEffect(() => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;

    // Clear and draw grid
    const width = canvasRef.current.width;
    const height = canvasRef.current.height;
    ctx.clearRect(0, 0, width, height);

    // Draw grid background
    ctx.fillStyle = document.documentElement.classList.contains("dark") ? "#18181b" : "#f1f5f9";
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = document.documentElement.classList.contains("dark") ? "#27272a" : "#e2e8f0";
    ctx.lineWidth = 1;
    const gridSize = 20;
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

    // Draw main roads
    ctx.strokeStyle = document.documentElement.classList.contains("dark") ? "#3f3f46" : "#cbd5e1";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.moveTo(width / 3, 0);
    ctx.lineTo(width / 3, height);
    ctx.stroke();

    // Draw target marker circle
    if (location) {
      const pinX = width / 2;
      const pinY = height / 2;

      // Pulse ring
      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(pinX, pinY, 24 + Math.sin(Date.now() / 150) * 4, 0, Math.PI * 2);
      ctx.stroke();

      // Inner solid point
      ctx.fillStyle = "#dc2626";
      ctx.beginPath();
      ctx.arc(pinX, pinY, 8, 0, Math.PI * 2);
      ctx.fill();

      // Marker flag hook
      ctx.strokeStyle = "#991b1b";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(pinX, pinY);
      ctx.lineTo(pinX, pinY - 20);
      ctx.lineTo(pinX + 15, pinY - 15);
      ctx.lineTo(pinX, pinY - 10);
      ctx.stroke();
      ctx.fillStyle = "#dc2626";
      ctx.beginPath();
      ctx.moveTo(pinX, pinY - 20);
      ctx.lineTo(pinX + 15, pinY - 15);
      ctx.lineTo(pinX, pinY - 10);
      ctx.fill();
    }
  }, [location]);

  // GPS geolocation fetch simulation
  const detectLocation = () => {
    setGpsLoading(true);
    setErrorMsg("");

    if (!navigator.geolocation) {
      setTimeout(() => {
        setLocation({
          lat: 40.730610,
          lng: -73.935242,
          address: "128 East Broadway, Manhattan, NY"
        });
        setGpsLoading(false);
      }, 1000);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          address: `Detected Coordinates: ${position.coords.latitude.toFixed(6)}, ${position.coords.longitude.toFixed(6)}`
        });
        setGpsLoading(false);
      },
      () => {
        // Fallback to municipal default coordinates
        setLocation({
          lat: 40.730610,
          lng: -73.935242,
          address: "128 East Broadway, Manhattan, NY"
        });
        setGpsLoading(false);
      },
      { enableHighAccuracy: true, timeout: 5000 }
    );
  };

  // Image Upload Simulation
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Simulate scanning
    setIsScanning(true);
    setScanResult(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setUploadedImage(event.target.result as string);

        // Run AI scanning simulation
        setTimeout(() => {
          setIsScanning(false);
          // Auto triage severity based on mock image
          setScanResult("AI DETECTED: Structural Inferno. High Confidence (93%)");
          setSeverity("Severe");
        }, 2200);
      }
    };
    reader.readAsDataURL(file);
  };

  // Submit report handler
  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!location) {
      setErrorMsg("GPS coordinates required. Please wait for detection or refresh.");
      return;
    }
    if (!severity) {
      setErrorMsg("Please select the incident severity.");
      return;
    }

    setSubmitting(true);
    setErrorMsg("");

    // Simulate database write
    setTimeout(() => {
      const db = getSavedIncidents();
      const newId = `INC-${Math.floor(1000 + Math.random() * 9000)}`;

      const newIncident: Incident = {
        id: newId,
        severity,
        location,
        status: "Reported",
        timestamp: new Date().toISOString(),
        mediaUrl: uploadedImage || undefined,
        peopleTrapped,
        notes: notes || "No additional notes provided.",
        reporterPhone: "+1 (555) 789-2244",
        reporterName: "Surya Verma"
      };

      db.unshift(newIncident);
      saveIncidents(db);

      setNewIncidentId(newId);
      setSubmitting(false);
      setSubmitSuccess(true);
    }, 1800);
  };

  return (
    <div className="max-w-2xl mx-auto py-6 pb-20">
      <AnimatePresence mode="wait">
        {!submitSuccess ? (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            {/* Header info */}
            <div>
              <h2 className="text-3xl font-black text-red-600 dark:text-red-500 tracking-tight flex items-center gap-2">
                <AlertOctagon className="h-8 w-8 animate-pulse" />
                <span>Quick-Report Portal</span>
              </h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                Fill this form to trigger immediate municipal dispatch. System auto-logs report locations.
              </p>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="rounded-xl border border-red-200 bg-red-50 dark:border-red-900/50 dark:bg-red-950/20 p-4 flex gap-3 text-red-800 dark:text-red-400 text-sm font-bold">
                <AlertTriangle className="h-5 w-5 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleReportSubmit} className="space-y-6">
              {/* GPS Location Module */}
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-md font-bold flex items-center gap-2 text-zinc-900 dark:text-white">
                    <MapPin className="h-5 w-5 text-red-600" />
                    <span>1. Location Locking</span>
                  </h3>
                  <button
                    type="button"
                    onClick={detectLocation}
                    disabled={gpsLoading}
                    className="text-xs font-bold text-red-600 dark:text-red-500 hover:underline flex items-center gap-1.5"
                  >
                    {gpsLoading ? (
                      <>
                        <Loader2 className="h-3 w-3 animate-spin" />
                        <span>Detecting...</span>
                      </>
                    ) : (
                      <span>Force Re-Detect</span>
                    )}
                  </button>
                </div>

                {/* Simulated Canvas Map */}
                <div className="relative rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 h-44">
                  <canvas
                    ref={canvasRef}
                    width={500}
                    height={176}
                    className="w-full h-full object-cover"
                  />
                  {gpsLoading && (
                    <div className="absolute inset-0 bg-white/75 dark:bg-zinc-950/75 flex flex-col items-center justify-center gap-2">
                      <Loader2 className="h-8 w-8 animate-spin text-red-600" />
                      <span className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">Locking Coordinates...</span>
                    </div>
                  )}
                </div>

                {location && (
                  <div className="rounded-lg bg-zinc-50 dark:bg-zinc-950 p-3 border border-zinc-100 dark:border-zinc-800/80 text-xs flex gap-2.5 items-start">
                    <MapPin className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-zinc-800 dark:text-zinc-200">Active Incident Bounds</p>
                      <p className="text-zinc-500 dark:text-zinc-400 mt-0.5">{location.address}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Media Upload & AI Triage */}
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
                <h3 className="text-md font-bold flex items-center gap-2 text-zinc-900 dark:text-white">
                  <Camera className="h-5 w-5 text-red-600" />
                  <span>2. Upload Photo / Video (AI Triage)</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                  {/* Upload Dropzone */}
                  {!uploadedImage ? (
                    <label className="border-2 border-dashed border-zinc-300 dark:border-zinc-700 hover:border-red-500 dark:hover:border-red-500/50 rounded-xl p-6 flex flex-col items-center justify-center gap-2 text-center cursor-pointer transition-all h-40">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                      <Upload className="h-8 w-8 text-zinc-400" />
                      <span className="text-xs font-bold text-zinc-600 dark:text-zinc-400">Upload Incident Snapshot</span>
                      <span className="text-[10px] text-zinc-400">Triggers automated AI severity check</span>
                    </label>
                  ) : (
                    <div className="relative rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 h-40 group bg-black">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={uploadedImage}
                        alt="Incident"
                        className="w-full h-full object-cover opacity-80"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setUploadedImage(null);
                          setScanResult(null);
                        }}
                        className="absolute top-2 right-2 bg-red-600 p-1 rounded-full text-white hover:bg-red-700 transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>

                      {/* Scan vertical bar overlay */}
                      {isScanning && (
                        <div className="absolute inset-x-0 h-1 bg-red-500 shadow-[0_0_10px_2px_#ef4444] animate-scanner" />
                      )}
                    </div>
                  )}

                  {/* AI Analysis logs */}
                  <div className="space-y-3">
                    <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4 h-40 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-red-600 dark:text-red-500">COMPUTER VISION DIAGNOSTICS</span>
                        {isScanning ? (
                          <div className="flex items-center gap-2 mt-4 text-xs font-bold text-zinc-500">
                            <Loader2 className="h-4 w-4 animate-spin text-red-500" />
                            <span>Processing pixel parameters...</span>
                          </div>
                        ) : scanResult ? (
                          <div className="mt-2 text-xs space-y-1">
                            <p className="font-bold text-zinc-800 dark:text-zinc-200">{scanResult}</p>
                            <p className="text-zinc-400">Recommendation: Deploy Engine Crew + Hazmat Triage</p>
                          </div>
                        ) : (
                          <p className="text-xs text-zinc-400 mt-4">Upload an image to trigger visual fire diagnostic weight mapping.</p>
                        )}
                      </div>
                      {scanResult && (
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-500">
                          <ShieldCheck className="h-4 w-4" />
                          <span>AI Classification Succeeded</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Fire Severity Selector */}
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
                <h3 className="text-md font-bold flex items-center gap-2 text-zinc-900 dark:text-white">
                  <Flame className="h-5 w-5 text-red-600" />
                  <span>3. Fire Severity Classification</span>
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(["Small", "Medium", "Severe", "Life Threatening"] as const).map((level) => {
                    const isSelected = severity === level;
                    const colors =
                      level === "Small"
                        ? "border-green-600 text-green-600 bg-green-500/10"
                        : level === "Medium"
                        ? "border-orange-500 text-orange-500 bg-orange-500/10"
                        : level === "Severe"
                        ? "border-red-600 text-red-600 bg-red-600/10"
                        : "border-red-700 text-red-700 bg-red-900/20";

                    return (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setSeverity(level)}
                        className={`border-2 rounded-xl p-3 text-xs font-black flex flex-col items-center gap-2 transition-all ${
                          isSelected ? `${colors} scale-[1.03]` : "border-zinc-200 hover:border-zinc-400 text-zinc-500 dark:border-zinc-800"
                        }`}
                      >
                        <Flame className="h-5 w-5" />
                        <span>{level}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* People Trapped Counter */}
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-md font-bold flex items-center gap-2 text-zinc-900 dark:text-white">
                    <Users className="h-5 w-5 text-red-600" />
                    <span>4. Trapped Personnel</span>
                  </h3>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setPeopleTrapped(Math.max(0, peopleTrapped - 1))}
                      className="h-8 w-8 rounded-full border border-zinc-300 dark:border-zinc-700 flex items-center justify-center font-bold hover:bg-zinc-100 dark:hover:bg-zinc-800 text-lg"
                    >
                      -
                    </button>
                    <span className="text-lg font-black w-6 text-center">{peopleTrapped}</span>
                    <button
                      type="button"
                      onClick={() => setPeopleTrapped(peopleTrapped + 1)}
                      className="h-8 w-8 rounded-full border border-zinc-300 dark:border-zinc-700 flex items-center justify-center font-bold hover:bg-zinc-100 dark:hover:bg-zinc-800 text-lg"
                    >
                      +
                    </button>
                  </div>
                </div>
                <p className="text-xs text-zinc-500">Provide an estimate if unsure. Defaults to 0.</p>
              </div>

              {/* Additional notes */}
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 space-y-3">
                <label className="text-md font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                  <span>5. Dispatch Notes / Floor Levels</span>
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. 3rd-floor apartment, electrical room sparks, smoke color is yellow..."
                  rows={3}
                  className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 p-3 text-sm focus:ring-2 focus:ring-red-500 focus:outline-none transition-colors"
                />
              </div>

              {/* Family Contacts Broadcasting selection */}
              <div className="flex items-center gap-3 p-2">
                <input
                  type="checkbox"
                  id="broadcast"
                  checked={broadcastFamily}
                  onChange={() => setBroadcastFamily(!broadcastFamily)}
                  className="h-4 w-4 rounded accent-red-600 cursor-pointer"
                />
                <label htmlFor="broadcast" className="text-xs text-zinc-600 dark:text-zinc-300 font-semibold cursor-pointer">
                  Broadcast active alert with live coordinates to family emergency contacts via SMS
                </label>
              </div>

              {/* Submit Trigger */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-red-600 hover:bg-red-700 py-4 font-black text-lg text-white transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-600/30 active:scale-98 disabled:bg-zinc-400 dark:disabled:bg-zinc-800 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>routing alert coordinates...</span>
                  </>
                ) : (
                  <>
                    <ShieldAlert className="h-5 w-5 animate-pulse" />
                    <span>SUBMIT EMERGENCY DISPATCH ALARM</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-900 text-center space-y-6 shadow-xl"
          >
            <div className="mx-auto h-16 w-16 rounded-full bg-emerald-100 dark:bg-emerald-950/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50">
              <CheckCircle2 className="h-10 w-10 animate-bounce" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-black text-zinc-950 dark:text-white">Emergency Dispatched Successfully!</h2>
              <p className="text-sm text-zinc-500 max-w-sm mx-auto">
                Incident <strong>#{newIncidentId}</strong> was logged by the Manhattan Dispatch Unit. A responder truck is selecting routes.
              </p>
            </div>

            {broadcastFamily && (
              <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800/80 p-3 max-w-sm mx-auto text-xs text-zinc-500">
                ✔️ SMS broadcast link sent to <strong>Sarah Verma</strong> and <strong>Ramesh Verma</strong>.
              </div>
            )}

            <button
              onClick={() => router.push("/track")}
              className="mx-auto rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 text-sm flex items-center gap-1.5 active:scale-95 transition-all shadow-md shadow-red-600/20"
            >
              <span>Track Dispatched Trucks</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
