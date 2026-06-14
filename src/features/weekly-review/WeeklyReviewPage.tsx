import { useState } from "react";
import { useWeeklyReviewsStore } from "@/store/weeklyReviewsStore";
import { useApplicationsStore } from "@/store/applicationsStore";
import { useInterviewsStore } from "@/store/interviewsStore";
import { useFollowupsStore } from "@/store/followupsStore";
import { Button } from "@/components/ui/button";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { createId } from "@/utils/ids";
import { toISODate } from "@/utils/date";

export function WeeklyReviewPage() {
  const reviews = useWeeklyReviewsStore((s) => s.items);
  const add = useWeeklyReviewsStore((s) => s.add);
  const applications = useApplicationsStore((s) => s.items);
  const interviews = useInterviewsStore((s) => s.items);
  const followups = useFollowupsStore((s) => s.items);
  const [generating, setGenerating] = useState(false);

  const interviewsCompleted = interviews.map(
    (item) => `- ${item.round_name} (${item.date})`
  );

  const generateReview = async () => {
    setGenerating(true);
    const now = new Date();
    const weekStart = toISODate(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7));
    const wins = applications.filter((app) => app.status === "Offer").map((app) => `- Offer from ${app.company}`);
    const followupsDue = followups.filter((item) => !item.completed).map((item) => `- Follow-up due ${item.date_due}`);

    await add({
      id: createId(),
      week_start: weekStart,
      wins_md: wins.length ? wins.join("\n") : "- No offers this week",
      missed_md: "- Review follow-ups to avoid stalls",
      stalled_md: applications.filter((app) => app.status === "Applied").map((app) => `- ${app.company}`).join("\n") || "- None",
      followups_md: followupsDue.join("\n") || "- No follow-ups due",
      generated_at: toISODate(now),
      created_at: now.toISOString(),
      updated_at: now.toISOString(),
    });
    setGenerating(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Weekly Review</h2>
          <p className="text-xs text-muted">Capture wins and unblock the pipeline.</p>
        </div>
        <Button onClick={generateReview} disabled={generating}>
          {generating ? "Generating..." : "Generate Review"}
        </Button>
      </div>
      <div className="grid gap-4">
        {reviews.map((review) => (
          <div key={review.id} className="card-surface rounded-lg p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">Week of {review.week_start}</h3>
              <span className="text-xs text-muted">Generated {review.generated_at}</span>
            </div>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold text-muted">Wins</h4>
                <ReactMarkdown remarkPlugins={[remarkGfm]} className="mt-2 text-sm text-muted">
                  {review.wins_md}
                </ReactMarkdown>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-muted">Missed Opportunities</h4>
                <ReactMarkdown remarkPlugins={[remarkGfm]} className="mt-2 text-sm text-muted">
                  {review.missed_md}
                </ReactMarkdown>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-muted">Stalled Applications</h4>
                <ReactMarkdown remarkPlugins={[remarkGfm]} className="mt-2 text-sm text-muted">
                  {review.stalled_md}
                </ReactMarkdown>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-muted">Follow-ups Needed</h4>
                <ReactMarkdown remarkPlugins={[remarkGfm]} className="mt-2 text-sm text-muted">
                  {review.followups_md}
                </ReactMarkdown>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-muted">Interviews Completed</h4>
                <ReactMarkdown remarkPlugins={[remarkGfm]} className="mt-2 text-sm text-muted">
                  {interviewsCompleted.join("\n") || "- None"}
                </ReactMarkdown>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
