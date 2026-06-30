"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Bell,
  BookOpen,
  FolderKanban,
  Activity,
  Settings,
  Layers,
  Server,
  Network,
  Headphones,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Alerts", href: "/alerts", icon: Bell },
  { label: "SOP Library", href: "/sop-library", icon: BookOpen },
  { label: "Projects", href: "/projects", icon: FolderKanban },
  { label: "Activity", href: "/activity", icon: Activity },
  { label: "Settings", href: "/settings", icon: Settings },
];

const bucketSubItems = [
  { label: "System Admin", href: "/buckets", icon: Server },
  { label: "Networking", href: "/buckets", icon: Network },
  { label: "Help Desk", href: "/buckets", icon: Headphones },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-full w-60 shrink-0 flex-col bg-white border-r border-gray-200">
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-gray-100">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600">
          <Zap className="h-3.5 w-3.5 text-white" />
        </div>
        <span className="text-sm font-semibold text-gray-900 tracking-tight">Ops Command</span>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
        <NavLink href="/" label="Dashboard" icon={LayoutDashboard} pathname={pathname} />
        <NavLink href="/alerts" label="Alerts" icon={Bell} pathname={pathname} />

        <div className="pt-4 pb-1">
          <div className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
            <Layers className="h-3 w-3" />
            Buckets
          </div>
          {bucketSubItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-2.5 pl-7 pr-3 py-1.5 rounded-lg text-sm transition-colors",
                pathname === item.href
                  ? "text-indigo-600 bg-indigo-50 font-medium"
                  : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              )}
            >
              <item.icon className="h-3.5 w-3.5 shrink-0" />
              {item.label}
            </Link>
          ))}
        </div>

        <NavLink href="/sop-library" label="SOP Library" icon={BookOpen} pathname={pathname} />
        <NavLink href="/projects" label="Projects" icon={FolderKanban} pathname={pathname} />
        <NavLink href="/activity" label="Activity" icon={Activity} pathname={pathname} />

        <div className="pt-4 border-t border-gray-100 mt-2">
          <NavLink href="/settings" label="Settings" icon={Settings} pathname={pathname} />
        </div>
      </nav>
    </div>
  );
}

function NavLink({
  href,
  label,
  icon: Icon,
  pathname,
}: {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  pathname: string;
}) {
  const active = pathname === href;
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 px-3 py-1.5 rounded-lg text-sm transition-colors",
        active
          ? "text-indigo-600 bg-indigo-50 font-medium"
          : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
      )}
    >
      <Icon className={cn("h-4 w-4 shrink-0", active ? "text-indigo-600" : "text-gray-400")} />
      {label}
    </Link>
  );
}
