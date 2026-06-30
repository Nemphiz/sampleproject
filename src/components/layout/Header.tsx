"use client";

import { useState } from "react";
import { Bell, Search } from "lucide-react";

const environments = ["Production", "Staging", "Lab"] as const;

export default function Header() {
  const [env, setEnv] = useState<string>("Production");

  return (
    <header className="flex h-14 shrink-0 items-center gap-4 border-b border-gray-200 bg-white px-5">
      <div className="shrink-0 text-sm font-semibold text-gray-900 tracking-tight">
        Ops Command Center
      </div>

      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400 pointer-events-none" />
        <input
          type="text"
          placeholder="Search alerts, SOPs, hosts..."
          className="w-full rounded-lg bg-gray-100 border-transparent py-1.5 pl-9 pr-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:bg-white focus:border focus:border-gray-300 focus:ring-1 focus:ring-gray-300 transition-all"
        />
      </div>

      <div className="ml-auto flex items-center gap-3">
        <select
          value={env}
          onChange={(e) => setEnv(e.target.value)}
          className="rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs text-gray-600 focus:outline-none focus:border-gray-300 cursor-pointer shadow-sm"
        >
          {environments.map((e) => (
            <option key={e} value={e}>
              {e}
            </option>
          ))}
        </select>

        <button className="relative flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-red-500" />
        </button>

        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-semibold text-white shrink-0">
          JR
        </div>
      </div>
    </header>
  );
}
