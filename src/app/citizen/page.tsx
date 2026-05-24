"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  User,
  History,
  Shield,
  Heart,
  Plus,
  Compass,
  MapPin,
  Settings,
  BellRing,
  Trash2,
  AlertOctagon,
  ChevronRight
} from "lucide-react";
import { getSavedIncidents, getSavedContacts, saveContacts, Incident, SavedContact } from "@/lib/mock-data";

export default function CitizenDashboardPage() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [contacts, setContacts] = useState<SavedContact[]>([]);
  const [newContactName, setNewContactName] = useState("");
  const [newContactRelation, setNewContactRelation] = useState("");
  const [newContactPhone, setNewContactPhone] = useState("");

  // Notification configuration states
  const [pushEnabled, setPushEnabled] = useState(true);
  const [smsEnabled, setSmsEnabled] = useState(true);
  const [broadcastEnabled, setBroadcastEnabled] = useState(true);

  useEffect(() => {
    setIncidents(getSavedIncidents());
    setContacts(getSavedContacts());
  }, []);

  // Toggle SMS broadcast inclusion
  const toggleContactBroadcast = (id: string) => {
    const updated = contacts.map(c => c.id === id ? { ...c, broadcastSelected: !c.broadcastSelected } : c);
    setContacts(updated);
    saveContacts(updated);
  };

  // Add a new emergency contact
  const handleAddContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContactName.trim() || !newContactPhone.trim()) return;

    const newContact: SavedContact = {
      id: `c-${Date.now()}`,
      name: newContactName,
      relation: newContactRelation || "General",
      phone: newContactPhone,
      broadcastSelected: true
    };

    const updated = [...contacts, newContact];
    setContacts(updated);
    saveContacts(updated);

    setNewContactName("");
    setNewContactRelation("");
    setNewContactPhone("");
  };

  // Remove contact
  const handleDeleteContact = (id: string) => {
    const updated = contacts.filter(c => c.id !== id);
    setContacts(updated);
    saveContacts(updated);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-6 pb-20">
      {/* Sidebar Profile Card & Settings - Left 4 Columns */}
      <div className="lg:col-span-4 space-y-6">
        {/* User Card */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 text-center space-y-4 shadow-sm">
          <div className="mx-auto h-20 w-20 rounded-full bg-red-100 dark:bg-red-950/40 text-red-600 border border-red-200 dark:border-red-800/50 flex items-center justify-center">
            <User className="h-10 w-10" />
          </div>
          <div>
            <h2 className="text-lg font-black text-zinc-900 dark:text-white">Surya Verma</h2>
            <p className="text-xs text-zinc-500">Registered Citizen ID #440-S</p>
          </div>

          <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800/80 p-3 text-xs text-left space-y-1.5 text-zinc-500">
            <p>📍 Home: <strong>128 East Broadway, NY</strong></p>
            <p>📞 Phone: <strong>+1 (555) 789-2244</strong></p>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 space-y-4 shadow-sm">
          <h3 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <BellRing className="h-4.5 w-4.5 text-red-600" />
            <span>Alert Configurations</span>
          </h3>

          <div className="space-y-4 text-xs">
            {/* Toggle Push */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-zinc-800 dark:text-zinc-200">Push Notifications</p>
                <p className="text-zinc-500 text-[10px]">Receive active dispatch route pings</p>
              </div>
              <input
                type="checkbox"
                checked={pushEnabled}
                onChange={() => setPushEnabled(!pushEnabled)}
                className="h-4 w-4 accent-red-600 cursor-pointer"
              />
            </div>

            {/* Toggle SMS */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-zinc-800 dark:text-zinc-200">SMS Alerts</p>
                <p className="text-zinc-500 text-[10px]">Get offline text updates from dispatchers</p>
              </div>
              <input
                type="checkbox"
                checked={smsEnabled}
                onChange={() => setSmsEnabled(!smsEnabled)}
                className="h-4 w-4 accent-red-600 cursor-pointer"
              />
            </div>

            {/* Toggle Broadcast */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-zinc-800 dark:text-zinc-200">Emergency Broadcasts</p>
                <p className="text-zinc-500 text-[10px]">Auto-SMS GPS links to family on report file</p>
              </div>
              <input
                type="checkbox"
                checked={broadcastEnabled}
                onChange={() => setBroadcastEnabled(!broadcastEnabled)}
                className="h-4 w-4 accent-red-600 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Dashboard Panel - Right 8 Columns */}
      <div className="lg:col-span-8 space-y-6">
        {/* Incident History Grid */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 space-y-4 shadow-sm">
          <h3 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <History className="h-4.5 w-4.5 text-red-600" />
            <span>Incident Report Log ({incidents.length})</span>
          </h3>

          <div className="space-y-3">
            {incidents.map((inc) => {
              const isResolved = inc.status === "Resolved";
              const severityColor =
                inc.severity === "Life Threatening"
                  ? "bg-red-900/10 text-red-700 border-red-300 dark:border-red-900/50"
                  : inc.severity === "Severe"
                  ? "bg-red-500/10 text-red-600 border-red-200 dark:border-red-900/30"
                  : inc.severity === "Medium"
                  ? "bg-orange-500/10 text-orange-600 border-orange-200"
                  : "bg-green-500/10 text-green-600 border-green-200";

              return (
                <div
                  key={inc.id}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-950 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all hover:border-red-500/20"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-black text-sm text-zinc-900 dark:text-white">{inc.id}</span>
                      <span className={`text-[10px] font-black border rounded px-1.5 py-0.5 uppercase tracking-wider ${severityColor}`}>
                        {inc.severity}
                      </span>
                      <span className={`text-[10px] font-bold rounded px-1.5 py-0.5 uppercase tracking-wider ${
                        isResolved ? "bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300" : "bg-red-600 text-white animate-pulse"
                      }`}>
                        {inc.status}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
                      <span>{inc.location.address}</span>
                    </p>
                    <p className="text-[11px] text-zinc-400 leading-relaxed italic">&ldquo;{inc.notes}&rdquo;</p>
                  </div>

                  {!isResolved && (
                    <Link
                      href="/track"
                      className="rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold px-3 py-1.5 text-xs flex items-center gap-1.5 shrink-0 shadow-sm shadow-red-600/10 self-start sm:self-center"
                    >
                      <span>Track Dispatch</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Emergency Contacts Management */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 space-y-5 shadow-sm">
          <h3 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <Heart className="h-4.5 w-4.5 text-red-600" />
            <span>Family emergency broadcast list</span>
          </h3>

          {/* Add new contact form */}
          <form onSubmit={handleAddContact} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input
              type="text"
              value={newContactName}
              onChange={(e) => setNewContactName(e.target.value)}
              placeholder="Contact Name"
              required
              className="sm:col-span-1 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs focus:ring-1 focus:ring-red-500 focus:outline-none"
            />
            <input
              type="text"
              value={newContactRelation}
              onChange={(e) => setNewContactRelation(e.target.value)}
              placeholder="Relation (e.g. Brother)"
              className="sm:col-span-1 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs focus:ring-1 focus:ring-red-500 focus:outline-none"
            />
            <input
              type="tel"
              value={newContactPhone}
              onChange={(e) => setNewContactPhone(e.target.value)}
              placeholder="Phone Number"
              required
              className="sm:col-span-1 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs focus:ring-1 focus:ring-red-500 focus:outline-none"
            />
            <button
              type="submit"
              className="sm:col-span-1 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-3 py-2 flex items-center justify-center gap-1 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Add contact</span>
            </button>
          </form>

          {/* Contacts list */}
          <div className="space-y-3 pt-2">
            {contacts.map((contact) => (
              <div
                key={contact.id}
                className="rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950 p-4 flex items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className="font-bold text-xs text-zinc-900 dark:text-white">
                    {contact.name} <span className="text-[10px] text-zinc-400 font-normal">({contact.relation})</span>
                  </p>
                  <p className="text-[10px] text-zinc-500">{contact.phone}</p>
                </div>

                <div className="flex items-center gap-4">
                  {/* Broadcast check */}
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id={`bc-${contact.id}`}
                      checked={contact.broadcastSelected}
                      onChange={() => toggleContactBroadcast(contact.id)}
                      className="h-3.5 w-3.5 rounded accent-red-600 cursor-pointer"
                    />
                    <label htmlFor={`bc-${contact.id}`} className="text-[10px] font-bold text-zinc-500 cursor-pointer">
                      SMS Broadcast
                    </label>
                  </div>

                  {/* Delete */}
                  <button
                    onClick={() => handleDeleteContact(contact.id)}
                    className="text-zinc-400 hover:text-red-500 transition-colors p-1.5 rounded-lg hover:bg-red-500/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
