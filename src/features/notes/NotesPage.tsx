import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useNotesStore } from "@/store/notesStore";
import { createId } from "@/utils/ids";

export function NotesPage() {
  const notes = useNotesStore((s) => s.items);
  const add = useNotesStore((s) => s.add);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleAdd = async () => {
    const now = new Date().toISOString();
    await add({
      id: createId(),
      note_type: "general",
      title,
      content_md: content,
      related_entity_type: "",
      related_entity_id: "",
      created_at: now,
      updated_at: now,
    });
    setTitle("");
    setContent("");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <div className="space-y-4">
        <div className="card-surface rounded-lg p-4">
          <h2 className="text-sm font-semibold">New Note</h2>
          <div className="mt-3 space-y-3">
            <Input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Title" />
            <Textarea value={content} onChange={(event) => setContent(event.target.value)} placeholder="Markdown content" />
            <Button onClick={handleAdd}>Save Note</Button>
          </div>
        </div>
      </div>
      <div className="space-y-4">
        {notes.map((note) => (
          <div key={note.id} className="card-surface rounded-lg p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">{note.title}</h3>
              <span className="text-xs text-muted">{note.note_type}</span>
            </div>
            <div className="mt-3 text-sm text-muted">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{note.content_md}</ReactMarkdown>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
