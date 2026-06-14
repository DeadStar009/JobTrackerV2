import { createId } from "@/utils/ids";
import { toISODate } from "@/utils/date";
import type { Application, Contact, Followup, Interview, Note, Offer, Resume, CoverLetter, WeeklyReview } from "@/types";

export function buildSeedData() {
  const now = new Date();
  const today = toISODate(now);
  const weekStart = toISODate(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 4));

  const applications: Application[] = [
    {
      id: createId(),
      company: "Atlas Systems",
      role: "Senior Product Designer",
      location: "Remote",
      salary_range: "$155k-$185k",
      job_url: "https://careers.atlassystems.io/roles/123",
      source: "LinkedIn",
      referral: "",
      status: "Recruiter Screen",
      priority: "High",
      date_saved: today,
      date_applied: today,
      resume_version: "Product-Design-2026-A",
      cover_letter_version: "Design-Lead-Alpha",
      notes: "Focus on platform design systems and internal tooling experience.",
      tags: ["design-system", "remote", "fast-track"],
      created_at: today,
      updated_at: today,
    },
    {
      id: createId(),
      company: "Northwind Cloud",
      role: "Staff Product Manager",
      location: "Seattle, WA",
      salary_range: "$190k-$220k",
      job_url: "https://northwindcloud.com/jobs/staff-pm",
      source: "Referral",
      referral: "Priya G.",
      status: "Applied",
      priority: "Medium",
      date_saved: today,
      date_applied: today,
      resume_version: "PM-Strategy-2026",
      cover_letter_version: "PM-Scale-Story",
      notes: "Tie metrics to marketplace growth and experimentation cadence.",
      tags: ["pm", "marketplace"],
      created_at: today,
      updated_at: today,
    },
    {
      id: createId(),
      company: "Signal Forge",
      role: "Lead UX Researcher",
      location: "Austin, TX",
      salary_range: "$145k-$170k",
      job_url: "https://signalforge.ai/careers/ux-researcher",
      source: "Recruiter",
      referral: "",
      status: "Wishlist",
      priority: "Low",
      date_saved: today,
      date_applied: "",
      resume_version: "Research-2026",
      cover_letter_version: "",
      notes: "Consider once current pipeline stabilizes.",
      tags: ["ux", "research"],
      created_at: today,
      updated_at: today,
    },
  ];

  const interviews: Interview[] = [
    {
      id: createId(),
      application_id: applications[0].id,
      round_name: "Recruiter Intro",
      round_type: "Recruiter",
      date: today,
      time: "15:00",
      interviewer: "Lena M.",
      feedback: "Strong alignment on design system experience.",
      result: "Advance",
      notes: "Bring portfolio case studies for platform redesign.",
      created_at: today,
      updated_at: today,
    },
  ];

  const contacts: Contact[] = [
    {
      id: createId(),
      name: "Priya Gupta",
      company: "Northwind Cloud",
      role: "Director of Product",
      linkedin: "https://linkedin.com/in/priyagupta",
      email: "priya@northwindcloud.com",
      phone: "",
      last_contact: today,
      relationship_strength: "Strong",
      notes: "Met at Design Ops summit. Offered to intro hiring manager.",
      created_at: today,
      updated_at: today,
    },
  ];

  const followups: Followup[] = [
    {
      id: createId(),
      application_id: applications[1].id,
      date_due: toISODate(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 2)),
      completed: 0,
      priority: "High",
      notes: "Send update on GTM launch metrics.",
      created_at: today,
      updated_at: today,
    },
  ];

  const offers: Offer[] = [
    {
      id: createId(),
      company: "Brightline Labs",
      base_salary: 175000,
      bonus: 25000,
      equity: 60000,
      joining_bonus: 10000,
      benefits: "Health, 401k match, education stipend",
      deadline: toISODate(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 14)),
      created_at: today,
      updated_at: today,
    },
  ];

  const resumes: Resume[] = [
    {
      id: createId(),
      version_name: "Product-Design-2026-A",
      focus: "Design systems & platform",
      creation_date: today,
      file_path: "/Users/me/Documents/resumes/Product-Design-2026-A.pdf",
      notes: "Highlights enterprise platform redesign work.",
      created_at: today,
      updated_at: today,
    },
  ];

  const coverLetters: CoverLetter[] = [
    {
      id: createId(),
      version: "Design-Lead-Alpha",
      target_role: "Senior Product Designer",
      date_created: today,
      file_path: "/Users/me/Documents/cover-letters/Design-Lead-Alpha.pdf",
      created_at: today,
      updated_at: today,
    },
  ];

  const notes: Note[] = [
    {
      id: createId(),
      note_type: "company",
      title: "Atlas Systems: platform priorities",
      content_md:
        "- Multi-team design system consolidation\n- Partner with developer experience\n- Emphasize measurable adoption metrics",
      related_entity_type: "company",
      related_entity_id: "Atlas Systems",
      created_at: today,
      updated_at: today,
    },
  ];

  const weeklyReviews: WeeklyReview[] = [
    {
      id: createId(),
      week_start: weekStart,
      wins_md: "- Closed recruiter screen with Atlas Systems\n- Finalized updated PM resume",
      missed_md: "- Delayed follow-up to recruiter at Signal Forge",
      stalled_md: "- Wishlist roles not prioritized",
      followups_md: "- Send follow-up to Northwind Cloud hiring team",
      generated_at: today,
      created_at: today,
      updated_at: today,
    },
  ];

  return {
    applications,
    interviews,
    contacts,
    followups,
    offers,
    resumes,
    coverLetters,
    notes,
    weeklyReviews,
  };
}
