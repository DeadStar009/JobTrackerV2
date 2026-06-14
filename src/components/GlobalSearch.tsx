import { useMemo, useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";
import { useUiStore } from "@/store";
import { buildSearchIndex } from "@/services/search/globalSearch";
import { useApplicationsStore } from "@/store/applicationsStore";
import { useInterviewsStore } from "@/store/interviewsStore";
import { useContactsStore } from "@/store/contactsStore";
import { useNotesStore } from "@/store/notesStore";

export function GlobalSearch() {
  const open = useUiStore((s) => s.globalSearchOpen);
  const setOpen = useUiStore((s) => s.setGlobalSearch);
  const applications = useApplicationsStore((s) => s.items);
  const interviews = useInterviewsStore((s) => s.items);
  const contacts = useContactsStore((s) => s.items);
  const notes = useNotesStore((s) => s.items);
  const [query, setQuery] = useState("");

  const { fuse, items } = useMemo(
    () => buildSearchIndex(applications, interviews, contacts, notes),
    [applications, interviews, contacts, notes]
  );

  const results = query ? fuse.search(query).map((res) => res.item) : items.slice(0, 6);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-xl">
        <DialogTitle>Global Search</DialogTitle>
        <div className="mt-4 space-y-3">
          <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search applications, interviews, contacts, notes" />
          <div className="space-y-2">
            {results.map((item) => (
              <div key={item.id} className="rounded-md bg-surface/70 px-3 py-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-text">{item.title}</span>
                  <span className="text-xs text-muted">{item.type}</span>
                </div>
                <p className="text-xs text-muted">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
