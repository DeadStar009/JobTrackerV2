import { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { DashboardPage } from "./features/dashboard/DashboardPage";
import { ApplicationsPage } from "./features/applications/ApplicationsPage";
import { InterviewsPage } from "./features/interviews/InterviewsPage";
import { NetworkingPage } from "./features/networking/NetworkingPage";
import { FollowupsPage } from "./features/followups/FollowupsPage";
import { ResumesPage } from "./features/resumes/ResumesPage";
import { CoverLettersPage } from "./features/cover-letters/CoverLettersPage";
import { OffersPage } from "./features/offers/OffersPage";
import { AnalyticsPage } from "./features/analytics/AnalyticsPage";
import { NotesPage } from "./features/notes/NotesPage";
import { WeeklyReviewPage } from "./features/weekly-review/WeeklyReviewPage";
import { SettingsPage } from "./features/settings/SettingsPage";
import { useAppBootstrap } from "./store/useAppBootstrap";

export function App() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  useAppBootstrap();

  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/applications" element={<ApplicationsPage />} />
          <Route path="/interviews" element={<InterviewsPage />} />
          <Route path="/networking" element={<NetworkingPage />} />
          <Route path="/followups" element={<FollowupsPage />} />
          <Route path="/resumes" element={<ResumesPage />} />
          <Route path="/cover-letters" element={<CoverLettersPage />} />
          <Route path="/offers" element={<OffersPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/notes" element={<NotesPage />} />
          <Route path="/weekly-review" element={<WeeklyReviewPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}
