import { cn } from "@/utils/cn";

export function Tag({ label, tone = "default" }: { label: string; tone?: "default" | "blue" | "green" | "amber" | "red" }) {
  const toneClasses = {
    default: "bg-white/5 text-text",
    blue: "bg-accentBlue/15 text-accentBlue",
    green: "bg-accentGreen/15 text-accentGreen",
    amber: "bg-accentAmber/15 text-accentAmber",
    red: "bg-accentRed/15 text-accentRed",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] uppercase tracking-[0.14em]",
        toneClasses[tone]
      )}
    >
      {label}
    </span>
  );
}
