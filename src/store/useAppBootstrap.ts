import { useEffect } from "react";
import { getDb } from "@/db/client";
import { buildSeedData } from "@/db/seed";
import { listApplications, createApplication } from "@/db/repositories/applicationsRepo";
import { createInterview } from "@/db/repositories/interviewsRepo";
import { createContact } from "@/db/repositories/contactsRepo";
import { createFollowup } from "@/db/repositories/followupsRepo";
import { createOffer } from "@/db/repositories/offersRepo";
import { createResume } from "@/db/repositories/resumesRepo";
import { createCoverLetter } from "@/db/repositories/coverLettersRepo";
import { createNote } from "@/db/repositories/notesRepo";
import { createWeeklyReview } from "@/db/repositories/weeklyReviewsRepo";
import { useApplicationsStore } from "./applicationsStore";
import { useInterviewsStore } from "./interviewsStore";
import { useContactsStore } from "./contactsStore";
import { useFollowupsStore } from "./followupsStore";
import { useOffersStore } from "./offersStore";
import { useResumesStore } from "./resumesStore";
import { useCoverLettersStore } from "./coverLettersStore";
import { useNotesStore } from "./notesStore";
import { useWeeklyReviewsStore } from "./weeklyReviewsStore";

async function ensureSeed() {
  await getDb();
  const existing = await listApplications();
  if (existing.length > 0) return;
  const seed = buildSeedData();
  for (const item of seed.applications) await createApplication(item);
  for (const item of seed.interviews) await createInterview(item);
  for (const item of seed.contacts) await createContact(item);
  for (const item of seed.followups) await createFollowup(item);
  for (const item of seed.offers) await createOffer(item);
  for (const item of seed.resumes) await createResume(item);
  for (const item of seed.coverLetters) await createCoverLetter(item);
  for (const item of seed.notes) await createNote(item);
  for (const item of seed.weeklyReviews) await createWeeklyReview(item);
}

export function useAppBootstrap() {
  const loadApplications = useApplicationsStore((s) => s.load);
  const loadInterviews = useInterviewsStore((s) => s.load);
  const loadContacts = useContactsStore((s) => s.load);
  const loadFollowups = useFollowupsStore((s) => s.load);
  const loadOffers = useOffersStore((s) => s.load);
  const loadResumes = useResumesStore((s) => s.load);
  const loadCoverLetters = useCoverLettersStore((s) => s.load);
  const loadNotes = useNotesStore((s) => s.load);
  const loadWeeklyReviews = useWeeklyReviewsStore((s) => s.load);

  useEffect(() => {
    let mounted = true;
    (async () => {
      await ensureSeed();
      if (!mounted) return;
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
    })();

    return () => {
      mounted = false;
    };
  }, [
    loadApplications,
    loadInterviews,
    loadContacts,
    loadFollowups,
    loadOffers,
    loadResumes,
    loadCoverLetters,
    loadNotes,
    loadWeeklyReviews,
  ]);
}
