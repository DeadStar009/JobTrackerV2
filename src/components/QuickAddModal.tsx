import { useMemo, useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Select } from "./ui/select";
import { Button } from "./ui/button";
import { useUiStore } from "@/store";
import { createId } from "@/utils/ids";
import { toISODate, toTime } from "@/utils/date";
import { useInterviewsStore } from "@/store/interviewsStore";
import { useContactsStore } from "@/store/contactsStore";
import { useApplicationsStore } from "@/store/applicationsStore";
import { KanbanSquare, CalendarClock, Users } from "lucide-react";
import { cn } from "@/utils/cn";

const types = ["Application", "Interview", "Contact"] as const;
type AddType = (typeof types)[number];

const typeConfig: Record<AddType, { icon: typeof KanbanSquare; accent: string; description: string }> = {
  Application: { icon: KanbanSquare, accent: "accentBlue", description: "Track a new job application" },
  Interview: { icon: CalendarClock, accent: "accentPurple", description: "Log an interview round" },
  Contact: { icon: Users, accent: "accentAmber", description: "Save a networking contact" },
};

export function QuickAddModal() {
  const open = useUiStore((s) => s.quickAddOpen);
  const setOpen = useUiStore((s) => s.setQuickAdd);
  const addApplication = useApplicationsStore((s) => s.add);
  const addInterview = useInterviewsStore((s) => s.add);
  const addContact = useContactsStore((s) => s.add);
  const applications = useApplicationsStore((s) => s.items);

  const [type, setType] = useState<AddType>("Application");
  const [form, setForm] = useState<Record<string, string>>({});

  const fields = useMemo(() => {
    if (type === "Interview") {
      return ["application_id", "round_name", "round_type", "date", "time", "interviewer", "result", "notes"];
    }
    if (type === "Contact") {
      return ["name", "company", "role", "linkedin", "email", "last_contact", "relationship_strength", "notes"];
    }
    return ["company", "role", "location", "status", "priority", "date_applied", "source", "notes"];
  }, [type]);

  const config = typeConfig[type];
  const Icon = config.icon;

  const handleSubmit = async () => {
    const now = new Date();
    const timestamp = now.toISOString();

    if (type === "Application") {
      await addApplication({
        id: createId(),
        company: form.company || "",
        role: form.role || "",
        location: form.location || "",
        salary_range: "",
        job_url: "",
        source: form.source || "",
        referral: "",
        status: (form.status || "Applied") as any,
        priority: form.priority || "Medium",
        date_saved: form.date_applied || toISODate(now),
        date_applied: form.date_applied || toISODate(now),
        resume_version: "",
        cover_letter_version: "",
        notes: form.notes || "",
        tags: [],
        created_at: timestamp,
        updated_at: timestamp,
      });
    }

    if (type === "Interview") {
      await addInterview({
        id: createId(),
        application_id: form.application_id || "",
        round_name: form.round_name || "",
        round_type: (form.round_type || "Recruiter") as any,
        date: form.date || toISODate(now),
        time: form.time || toTime(now),
        interviewer: form.interviewer || "",
        feedback: "",
        result: form.result || "",
        notes: form.notes || "",
        created_at: timestamp,
        updated_at: timestamp,
      });
    }

    if (type === "Contact") {
      await addContact({
        id: createId(),
        name: form.name || "",
        company: form.company || "",
        role: form.role || "",
        linkedin: form.linkedin || "",
        email: form.email || "",
        phone: "",
        last_contact: form.last_contact || toISODate(now),
        relationship_strength: form.relationship_strength || "Warm",
        notes: form.notes || "",
        created_at: timestamp,
        updated_at: timestamp,
      });
    }

    setForm({});
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-xl">
        <DialogTitle className="sr-only">Quick Add</DialogTitle>

        <div className="flex items-center gap-3">
          <div className={cn(
            "flex h-9 w-9 items-center justify-center rounded-lg",
            config.accent === "accentBlue" && "bg-accentBlue/15",
            config.accent === "accentPurple" && "bg-accentPurple/15",
            config.accent === "accentAmber" && "bg-accentAmber/15",
          )}>
            <Icon size={18} className={cn(
              config.accent === "accentBlue" && "text-accentBlue",
              config.accent === "accentPurple" && "text-accentPurple",
              config.accent === "accentAmber" && "text-accentAmber",
            )} />
          </div>
          <div>
            <p className="text-sm font-semibold text-text">Quick Add</p>
            <p className="text-[11px] text-muted">{config.description}</p>
          </div>
        </div>

        <div className="mt-4 flex gap-1.5 rounded-lg bg-base/60 p-1">
          {types.map((t) => {
            const tc = typeConfig[t];
            const Ti = tc.icon;
            const active = t === type;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={cn(
                  "flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-xs font-medium transition",
                  active
                    ? "bg-surface/80 text-text shadow-soft"
                    : "text-muted hover:text-text"
                )}
              >
                <Ti size={14} />
                {t}
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
          {fields.map((field) => (
            <div key={field} className={cn(
              field === "notes" && "col-span-2"
            )}>
              <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.1em] text-muted">
                {field.replace(/_/g, " ")}
              </label>
              {field === "notes" ? (
                <Textarea
                  value={form[field] ?? ""}
                  onChange={(event) => setForm({ ...form, [field]: event.target.value })}
                />
              ) : field === "application_id" ? (
                <Select
                  value={form[field] ?? ""}
                  onChange={(event) => setForm({ ...form, [field]: event.target.value })}
                >
                  <option value="">Select application</option>
                  {applications.map((app) => (
                    <option key={app.id} value={app.id}>
                      {app.company} - {app.role}
                    </option>
                  ))}
                </Select>
              ) : field === "round_type" ? (
                <Select
                  value={form[field] ?? "Recruiter"}
                  onChange={(event) => setForm({ ...form, [field]: event.target.value })}
                >
                  {[
                    "Recruiter",
                    "Technical",
                    "Coding",
                    "System Design",
                    "Behavioral",
                    "Hiring Manager",
                    "Final",
                  ].map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </Select>
              ) : (
                <Input
                  value={form[field] ?? ""}
                  onChange={(event) => setForm({ ...form, [field]: event.target.value })}
                />
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <p className="text-[11px] text-muted">
            {fields.length} fields
          </p>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={handleSubmit}>
              Add {type}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
