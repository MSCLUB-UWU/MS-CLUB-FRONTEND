import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { NotificationProvider } from './context/NotificationContext';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { PUBLIC_EVENTS_AND_HACKATHONS_ENABLED } from './config/features';
import { CursorGlow } from './components/common/CursorGlow';

// Layouts
import { PublicLayout } from './components/layout/PublicLayout';
import { AdminLayout } from './components/layout/AdminLayout';

// Public Pages
import { HomePage } from './pages/public/HomePage';
import { AboutPage } from './pages/public/AboutPage';
import { EventsPage } from './pages/public/EventsPage';
import { EventDetailPage } from './pages/public/EventDetailPage';
import { HackathonsPage } from './pages/public/HackathonsPage';
import { HackathonDetailPage } from './pages/public/HackathonDetailPage';
import { HackathonRegisterPage } from './pages/public/HackathonRegisterPage';
import { ArticlesPage } from './pages/public/ArticlesPage';
import { GalleryPage } from './pages/public/GalleryPage';
import { TeamPage } from './pages/public/TeamPage';
import { ContactPage } from './pages/public/ContactPage';

// Admin Pages
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminOverviewPage } from './pages/admin/AdminOverviewPage';
import { AdminEventsPage } from './pages/admin/AdminEventsPage';
import { AdminRegistrationsPage } from './pages/admin/AdminRegistrationsPage';
import { AdminHackathonsPage } from './pages/admin/AdminHackathonsPage';
import { AdminFormBuilderPage } from './pages/admin/AdminFormBuilderPage';
import { AdminArticlesPage } from './pages/admin/AdminArticlesPage';
import { AdminGalleryPage } from './pages/admin/AdminGalleryPage';
import { AdminTeamPage } from './pages/admin/AdminTeamPage';
import { AdminMessagesPage } from './pages/admin/AdminMessagesPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';

export function App() {
  return (
    <BrowserRouter>
      <NotificationProvider>
        <AdminAuthProvider>
          <>
            <CursorGlow />
            <Routes>
              {/* Public Website Routes */}
              <Route path="/" element={<PublicLayout />}>
                <Route index element={<HomePage />} />
                <Route path="about" element={<AboutPage />} />
                {PUBLIC_EVENTS_AND_HACKATHONS_ENABLED ? (
                  <>
                    <Route path="events" element={<EventsPage />} />
                    <Route path="events/:slug" element={<EventDetailPage />} />
                    <Route path="hackathons" element={<HackathonsPage />} />
                    <Route path="hackathons/register" element={<HackathonRegisterPage />} />
                    <Route path="hackathons/:id" element={<HackathonDetailPage />} />
                  </>
                ) : (
                  <>
                    <Route path="events/*" element={<Navigate to="/" replace />} />
                    <Route path="hackathons/*" element={<Navigate to="/" replace />} />
                  </>
                )}
                <Route path="articles" element={<ArticlesPage />} />
                <Route path="articles/:slug" element={<Navigate to="/articles" replace />} />
                <Route path="gallery" element={<GalleryPage />} />
                <Route path="team" element={<TeamPage />} />
                <Route path="contact" element={<ContactPage />} />
              </Route>

              {/* Admin Login */}
              <Route path="/admin/login" element={<AdminLoginPage />} />

              {/* Protected Admin Console Routes */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminOverviewPage />} />
                <Route path="events" element={<AdminEventsPage />} />
                <Route path="registrations" element={<AdminRegistrationsPage />} />
                <Route path="hackathons" element={<AdminHackathonsPage />} />
                <Route path="form-builder" element={<AdminFormBuilderPage />} />
                <Route path="articles" element={<AdminArticlesPage />} />
                <Route path="gallery" element={<AdminGalleryPage />} />
                <Route path="team" element={<AdminTeamPage />} />
                <Route path="messages" element={<AdminMessagesPage />} />
                <Route path="settings" element={<AdminSettingsPage />} />
              </Route>

              {/* Catch-all redirect */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </>
        </AdminAuthProvider>
      </NotificationProvider>
    </BrowserRouter>
  );
}

export default App;
