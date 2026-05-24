import React from "react";
import { Shield, Phone, Flame, HeartHandshake } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400 py-10 transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand & Purpose */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="rounded bg-red-600 p-1 text-white">
                <Flame className="h-5 w-5" />
              </div>
              <span className="text-md font-bold tracking-tight text-zinc-900 dark:text-white">
                FIRECONNECT
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm">
              FireConnect is the official federal-grade disaster response infrastructure, serving municipalities with millisecond-accuracy dispatch mapping, AI severity triage, and direct fire department link portals.
            </p>
            <div className="flex items-center gap-2 text-xs text-red-600 dark:text-red-500 font-semibold uppercase tracking-wider">
              <Shield className="h-4 w-4" />
              <span>WCAG 2.1 AA Compliant Platform</span>
            </div>
          </div>

          {/* Hotline Quick Connect */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
              Emergency Hotlines
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-red-500" />
                <span>Fire & Rescue: <strong>911 / 112</strong></span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-orange-500" />
                <span>Medical Assistance: <strong>988</strong></span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-sky-500" />
                <span>Municipal Hotline: <strong>311</strong></span>
              </li>
            </ul>
          </div>

          {/* Safety & Training */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
              Community Programs
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-red-500 transition-colors">
                <a href="#rules">Fire Drill Scheduling</a>
              </li>
              <li className="hover:text-red-500 transition-colors">
                <a href="#detector">Free Smoke Detector Application</a>
              </li>
              <li className="hover:text-red-500 transition-colors">
                <a href="#volunteer">Volunteer Firefighter Sign-up</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-zinc-200 dark:border-zinc-800 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs gap-4">
          <p>© {new Date().getFullYear()} FireConnect Network. All rights reserved. Authorized municipal utility.</p>
          <div className="flex items-center gap-4">
            <a href="#privacy" className="hover:underline">Privacy Policy</a>
            <span>•</span>
            <a href="#terms" className="hover:underline">Terms of Emergency Use</a>
            <span>•</span>
            <div className="flex items-center gap-1 text-emerald-500 font-bold">
              <HeartHandshake className="h-3 w-3" />
              <span>Network Status: 100% Operational</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
