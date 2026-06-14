import { ReactNode } from "react";
import { cn } from "@/utils/cn";

export function StatCard({
  title,
  value,
  hint,
  tone = "default",
}: {
  title: string;
  value: ReactNode;
  hint?: string;
  tone?: "default" | "blue" | "green" | "amber" | "red" | "purple";
}) {
  const toneClasses = {
    default: "",
    blue: "border-accentBlue/20",
    green: "border-accentGreen/20",
    amber: "border-accentAmber/20",
    red: "border-accentRed/20",
    purple: "border-accentPurple/20",
  };

  const railClasses = {
    default: "bg-border",
    blue: "bg-accentBlue",
    green: "bg-accentGreen",
    amber: "bg-accentAmber",
    red: "bg-accentRed",
    purple: "bg-accentPurple",
  };

  return (
    <div
      className={cn(
        "card-surface p-4",
        toneClasses[tone],
      <div className={cn("h-1 w-10 rounded-full", railClasses[tone])} />
      )}
    >
      <p className="text-[11px] uppercase tracking-[0.2em] text-muted">{title}</p>
      <div className="mt-3 text-2xl font-semibold text-text">{value}</div>
      {hint ? <p className="mt-2 text-xs text-muted">{hint}</p> : null}
    </div>
  );
}
