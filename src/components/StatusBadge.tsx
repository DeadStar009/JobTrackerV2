import { cn } from "@/utils/cn";
import type { ApplicationStatus } from "@/types";

const toneMap: Record<ApplicationStatus, string> = {
  Wishlist: "bg-white/5 text-muted",
  "Ready To Apply": "bg-accentBlue/15 text-accentBlue",
  Applied: "bg-accentBlue/15 text-accentBlue",
  "OA Scheduled": "bg-accentAmber/15 text-accentAmber",
  "OA Completed": "bg-accentAmber/15 text-accentAmber",
  "Recruiter Screen": "bg-accentPurple/15 text-accentPurple",
  "Technical Round": "bg-accentPurple/15 text-accentPurple",
  "System Design": "bg-accentPurple/15 text-accentPurple",
  "Manager Round": "bg-accentPurple/15 text-accentPurple",
  "Final Round": "bg-accentPurple/15 text-accentPurple",
  Offer: "bg-accentGreen/15 text-accentGreen",
  Rejected: "bg-accentRed/15 text-accentRed",
  Withdrawn: "bg-accentRed/15 text-accentRed",
  Ghosted: "bg-accentRed/15 text-accentRed",
};

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[11px]",
        toneMap[status]
      )}
    >
      {status}
    </span>
  );
}
