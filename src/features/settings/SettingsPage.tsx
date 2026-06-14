import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { exportAllCsv, exportAllJson } from "@/services/csv/exportAll";
import { importApplicationsCsv } from "@/services/csv/importer";
import { downloadSqliteBackup } from "@/services/csv/backup";
import { restoreSqliteBackup } from "@/services/csv/restore";
import { useApplicationsStore } from "@/store/applicationsStore";
import { useInterviewsStore } from "@/store/interviewsStore";
import { useContactsStore } from "@/store/contactsStore";
import { useFollowupsStore } from "@/store/followupsStore";
import { useOffersStore } from "@/store/offersStore";
import { useResumesStore } from "@/store/resumesStore";
import { useCoverLettersStore } from "@/store/coverLettersStore";
import { useNotesStore } from "@/store/notesStore";
import { useWeeklyReviewsStore } from "@/store/weeklyReviewsStore";

export function SettingsPage() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const backupInputRef = useRef<HTMLInputElement | null>(null);
  const loadApplications = useApplicationsStore((s) => s.load);
  const loadInterviews = useInterviewsStore((s) => s.load);
  const loadContacts = useContactsStore((s) => s.load);
  const loadFollowups = useFollowupsStore((s) => s.load);
  const loadOffers = useOffersStore((s) => s.load);
  const loadResumes = useResumesStore((s) => s.load);
  const loadCoverLetters = useCoverLettersStore((s) => s.load);
  const loadNotes = useNotesStore((s) => s.load);
  const loadWeeklyReviews = useWeeklyReviewsStore((s) => s.load);
  const [importResult, setImportResult] = useState<string>("");

  const handleImport = async (file: File) => {
    const text = await file.text();
    const count = await importApplicationsCsv(text);
    await Promise.all([
      loadApplications(),
      loadInterviews(),
      loadContacts(),
      loadFollowups(),
      loadOffers(),
      loadResumes(),
      loadCoverLetters(),
      loadNotes(),
      loadWeeklyReviews(),
    ]);
    setImportResult(`Imported ${count} applications.`);
  };

  const handleRestore = async (file: File) => {
    await restoreSqliteBackup(file);
    await Promise.all([
      loadApplications(),
      loadInterviews(),
      loadContacts(),
      loadFollowups(),
      loadOffers(),
      loadResumes(),
      loadCoverLetters(),
      loadNotes(),
      loadWeeklyReviews(),
    ]);
    setImportResult("Database restored.");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Settings</h2>
        <p className="text-xs text-muted">Data ownership and offline storage controls.</p>
      </div>

      <div className="card-surface rounded-lg p-4">
        <h3 className="text-sm font-semibold">CSV Import / Export</h3>
        <p className="mt-1 text-xs text-muted">Import applications or export full CSV snapshots.</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) handleImport(file);
            }}
          />
          <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
            Import Applications CSV
          </Button>
          <Button variant="outline" onClick={exportAllCsv}>
            Export All CSV
          </Button>
          <Button variant="outline" onClick={exportAllJson}>
            Export JSON Backup
          </Button>
        </div>
        {importResult ? <p className="mt-2 text-xs text-muted">{importResult}</p> : null}
      </div>

      <div className="card-surface rounded-lg p-4">
        <h3 className="text-sm font-semibold">SQLite Backup</h3>
        <p className="mt-1 text-xs text-muted">Download or restore the raw SQLite database.</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Button variant="outline" onClick={downloadSqliteBackup}>
            Download SQLite Backup
          </Button>
          <input
            ref={backupInputRef}
            type="file"
            accept=".sqlite"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) handleRestore(file);
            }}
          />
          <Button variant="outline" onClick={() => backupInputRef.current?.click()}>
            Restore SQLite Backup
          </Button>
        </div>
      </div>
    </div>
  );
}
