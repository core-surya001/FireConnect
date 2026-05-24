"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PhoneCall,
  Video,
  Mic,
  MicOff,
  VideoOff,
  Send,
  User,
  Shield,
  Loader2,
  PhoneOff,
  Volume2,
  Compass
} from "lucide-react";
import { mockChatMessages, ChatMessage } from "@/lib/mock-data";

export default function CallCenterPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [inputText, setInputText] = useState("");
  const [callState, setCallState] = useState<"idle" | "connecting" | "active">("idle");
  const [callType, setCallType] = useState<"audio" | "video">("audio");
  const [micMuted, setMicMuted] = useState(false);
  const [videoMuted, setVideoMuted] = useState(false);
  const [callDuration, setCallDuration] = useState(0);

  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const durationTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-scroll chat to bottom on updates
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Call duration counter
  useEffect(() => {
    if (callState === "active") {
      durationTimerRef.current = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    } else {
      if (durationTimerRef.current) clearInterval(durationTimerRef.current);
      setCallDuration(0);
    }

    return () => {
      if (durationTimerRef.current) clearInterval(durationTimerRef.current);
    };
  }, [callState]);

  const formatDuration = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Start Voice/Video Call
  const startCall = (type: "audio" | "video") => {
    setCallType(type);
    setCallState("connecting");

    setTimeout(() => {
      setCallState("active");
    }, 1500);
  };

  // Terminate Call
  const endCall = () => {
    setCallState("idle");
  };

  // Chat message send handler
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg: ChatMessage = {
      id: `chat-${Date.now()}`,
      sender: "Citizen",
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText("");

    // Simulate Operator response
    setTimeout(() => {
      const opMsg: ChatMessage = {
        id: `chat-op-${Date.now()}`,
        sender: "Operator",
        text: "Understood. The dispatch crew is receiving these updates. Please stay calm, keep low under any smoke, and maintain secure positions.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };
      setMessages((prev) => [...prev, opMsg]);
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-6 pb-20">
      {/* Call UI Screen - Left Side */}
      <div className="lg:col-span-6 flex flex-col space-y-4">
        <div className="border-b border-zinc-200 dark:border-zinc-800 pb-3">
          <h2 className="text-2xl font-black tracking-tight text-zinc-950 dark:text-white flex items-center gap-2">
            <PhoneCall className="h-6 w-6 text-red-600" />
            <span>Emergency Call Center</span>
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">Reach local dispatcher via voice, video, or real-time text.</p>
        </div>

        {/* Dynamic Display based on Call State */}
        <div className="relative rounded-2xl border border-zinc-200 dark:border-zinc-800 aspect-[4/3] bg-zinc-950 flex flex-col items-center justify-center overflow-hidden shadow-inner">
          <AnimatePresence mode="wait">
            {callState === "idle" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center space-y-6 px-6"
              >
                <div className="mx-auto h-20 w-20 rounded-full bg-red-600/10 border border-red-500/20 text-red-600 flex items-center justify-center animate-siren">
                  <PhoneCall className="h-10 w-10 animate-bounce" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white">Start Dispatch Call</h3>
                  <p className="text-xs text-zinc-400 max-w-xs mx-auto">
                    Initiate direct communication channels with the closest municipal emergency hub.
                  </p>
                </div>

                <div className="flex gap-4 justify-center">
                  <button
                    onClick={() => startCall("audio")}
                    className="flex items-center gap-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-4 text-sm transition-all shadow-md shadow-red-600/20"
                  >
                    <Mic className="h-4 w-4" />
                    <span>Start Voice Call</span>
                  </button>
                  <button
                    onClick={() => startCall("video")}
                    className="flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-white font-bold px-6 py-4 text-sm transition-all"
                  >
                    <Video className="h-4 w-4 text-red-500" />
                    <span>Start Video Call</span>
                  </button>
                </div>
              </motion.div>
            )}

            {callState === "connecting" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center space-y-4"
              >
                <Loader2 className="h-12 w-12 animate-spin text-red-600 mx-auto" />
                <p className="text-sm font-bold text-zinc-300 uppercase tracking-widest animate-pulse">Establishing Dispatch Line...</p>
                <p className="text-[10px] text-zinc-500">Locking secure line ID #9821-M</p>
              </motion.div>
            )}

            {callState === "active" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 w-full h-full flex flex-col justify-between p-6"
              >
                {/* Header controls info */}
                <div className="flex justify-between items-start z-10 w-full">
                  <div className="rounded bg-black/60 backdrop-blur-sm border border-zinc-800 px-3 py-1 text-xs flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-red-500 animate-ping" />
                    <span className="font-bold text-white uppercase tracking-wider">LIVE OPERATOR 401</span>
                  </div>
                  <div className="rounded bg-black/60 backdrop-blur-sm border border-zinc-800 px-3 py-1 text-xs text-white font-bold tracking-widest">
                    {formatDuration(callDuration)}
                  </div>
                </div>

                {/* Main Video Viewport (if video) */}
                {callType === "video" && (
                  <div className="absolute inset-0 w-full h-full z-0 bg-gradient-to-t from-black via-zinc-900 to-transparent flex items-center justify-center">
                    {!videoMuted ? (
                      <div className="relative text-center">
                        <Video className="h-20 w-20 text-zinc-800 animate-pulse" />
                        <p className="text-[10px] text-zinc-500 mt-2 font-bold uppercase tracking-wider">CAMERA FEED ENCRYPTED</p>
                      </div>
                    ) : (
                      <VideoOff className="h-16 w-16 text-red-500" />
                    )}

                    {/* Small self-preview window */}
                    <div className="absolute bottom-20 right-6 h-28 w-20 border border-zinc-800 rounded-lg overflow-hidden bg-zinc-950 shadow-lg flex items-center justify-center">
                      <User className="h-6 w-6 text-zinc-500" />
                      <div className="absolute bottom-1 left-1 text-[8px] bg-black/60 px-1 py-0.5 rounded text-white font-bold uppercase">You</div>
                    </div>
                  </div>
                )}

                {callType === "audio" && (
                  <div className="absolute inset-0 w-full h-full z-0 flex flex-col items-center justify-center gap-4 bg-zinc-950">
                    <div className="h-24 w-24 rounded-full bg-red-600/10 border border-red-500/20 flex items-center justify-center text-red-600 animate-siren">
                      <Volume2 className="h-10 w-10 animate-bounce" />
                    </div>
                    <span className="text-xs text-zinc-400 font-bold uppercase tracking-wider">Direct Voice link Connected</span>
                  </div>
                )}

                {/* Footer Call Actions */}
                <div className="z-10 w-full flex justify-center gap-4 pt-4 mt-auto">
                  {/* Mute Mic */}
                  <button
                    onClick={() => setMicMuted(!micMuted)}
                    className={`rounded-full p-4 border transition-colors ${
                      micMuted ? "bg-red-600/20 border-red-600 text-red-600" : "bg-black/60 border-zinc-700 text-white hover:bg-zinc-900"
                    }`}
                  >
                    {micMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                  </button>

                  {/* End Call */}
                  <button
                    onClick={endCall}
                    className="rounded-full p-4 bg-red-600 hover:bg-red-700 text-white border border-red-500 shadow-lg shadow-red-600/40"
                  >
                    <PhoneOff className="h-5 w-5" />
                  </button>

                  {/* Toggle Video (Only on Video call) */}
                  {callType === "video" && (
                    <button
                      onClick={() => setVideoMuted(!videoMuted)}
                      className={`rounded-full p-4 border transition-colors ${
                        videoMuted ? "bg-red-600/20 border-red-600 text-red-600" : "bg-black/60 border-zinc-700 text-white hover:bg-zinc-900"
                      }`}
                    >
                      {videoMuted ? <VideoOff className="h-5 w-5" /> : <Video className="h-5 w-5" />}
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Live Chat Interface - Right Side */}
      <div className="lg:col-span-6 flex flex-col space-y-4">
        <div className="border-b border-zinc-200 dark:border-zinc-800 pb-3">
          <h2 className="text-2xl font-black tracking-tight text-zinc-950 dark:text-white flex items-center gap-2">
            <Compass className="h-6 w-6 text-red-600" />
            <span>Interactive Dispatch Chat</span>
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">Updates are routed directly to responders en route.</p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900 flex flex-col h-[400px] shadow-sm">
          {/* Scrollable messages container */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-2 select-text">
            {messages.map((msg) => {
              const isOperator = msg.sender === "Operator";
              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 max-w-[85%] ${isOperator ? "" : "ml-auto flex-row-reverse"}`}
                >
                  {/* Avatar */}
                  <div
                    className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 border text-xs font-bold ${
                      isOperator
                        ? "bg-red-600 text-white border-red-600"
                        : "bg-zinc-200 text-zinc-700 border-zinc-300 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700"
                    }`}
                  >
                    {isOperator ? <Shield className="h-4 w-4" /> : <User className="h-4 w-4" />}
                  </div>

                  {/* Message body */}
                  <div className="space-y-1">
                    <div
                      className={`rounded-2xl p-3 text-xs leading-relaxed ${
                        isOperator
                          ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-200"
                          : "bg-red-600 text-white"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <p className={`text-[9px] text-zinc-400 ${isOperator ? "" : "text-right"}`}>{msg.timestamp}</p>
                  </div>
                </div>
              );
            })}
            <div ref={chatEndRef} />
          </div>

          {/* Form message sender */}
          <form onSubmit={handleSendMessage} className="mt-4 flex gap-3 border-t border-zinc-100 dark:border-zinc-800 pt-4">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Provide exact coordinates or status updates..."
              className="flex-1 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-4 py-3 text-xs focus:ring-2 focus:ring-red-500 focus:outline-none transition-colors"
            />
            <button
              type="submit"
              className="rounded-xl bg-red-600 hover:bg-red-700 px-4 text-white flex items-center justify-center transition-colors shadow-md shadow-red-600/10 active:scale-95 cursor-pointer"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
