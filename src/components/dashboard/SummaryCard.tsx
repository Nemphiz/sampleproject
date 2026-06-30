import Link from "next/link";
import { cn } from "@/lib/utils";

type AccentColor = "red" | "amber" | "blue" | "indigo" | "emerald" | "slate";

interface SummaryCardProps {
  title: string;
  value: number | string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: AccentColor;
  href?: string;
}

const accentMap: Record<AccentColor, { border: string; iconBg: string; iconText: string }> = {
  red:     { border: "border-t-red-500",     iconBg: "bg-red-50",     iconText: "text-red-500"     },
  amber:   { border: "border-t-amber-500",   iconBg: "bg-amber-50",   iconText: "text-amber-500"   },
  blue:    { border: "border-t-blue-500",    iconBg: "bg-blue-50",    iconText: "text-blue-500"    },
  indigo:  { border: "border-t-indigo-500",  iconBg: "bg-indigo-50",  iconText: "text-indigo-500"  },
  emerald: { border: "border-t-emerald-500", iconBg: "bg-emerald-50", iconText: "text-emerald-600" },
  slate:   { border: "border-t-gray-400",    iconBg: "bg-gray-100",   iconText: "text-gray-500"    },
};

export default function SummaryCard({
  title,
  value,
  subtitle,
  icon: Icon,
  accentColor,
  href,
}: SummaryCardProps) {
  const accent = accentMap[accentColor];

  const card = (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-xl bg-white p-5 shadow-sm border border-gray-100 border-t-2 transition-all hover:shadow-md",
        accent.border
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">
          {title}
        </span>
        <div className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-lg", accent.iconBg)}>
          <Icon className={cn("h-3.5 w-3.5", accent.iconText)} />
        </div>
      </div>
      <div className="text-3xl font-bold tabular-nums text-gray-900">{value}</div>
      <p className="text-[11px] text-gray-400">{subtitle}</p>
    </div>
  );

  if (href) {
    return <Link href={href} className="block">{card}</Link>;
  }
  return card;
}
