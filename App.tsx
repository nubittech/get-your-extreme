import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import Events from './pages/Events';
import RoutesPage from './pages/Routes';
import Gallery from './pages/Gallery';
import Shop from './pages/Shop';
import AdminDashboard from './pages/AdminDashboard';
import AdminMembers from './pages/AdminMembers';
import PublicLayout from './components/PublicLayout';
import { ExperienceProvider } from './context/ExperienceContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import AuthModal from './components/AuthModal';
import { isSupabaseConfigured } from './services/supabase';
import { LanguageProvider } from './context/LanguageContext';

// Failsafe component to handle legacy hash URLs if the index.html script fails
const HashRedirectHandler = () => {
  const navigate = useNavigate();
  useEffect(() => {
    if (window.location.hash.startsWith('#/')) {
      const path = window.location.hash.slice(1);
      navigate(path, { replace: true });
    }
  }, [navigate]);
  return null;
};

const RequireAdmin: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, profile, authLoading, openAuthModal } = useAuth();

  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#101a22] text-white">
        <div className="rounded-xl border border-white/15 bg-[#16202a] px-6 py-5 text-center">
          <p className="font-bold">Supabase env eksik.</p>
          <p className="mt-1 text-sm text-white/70">
            VITE_SUPABASE_URL ve VITE_SUPABASE_PUBLISHABLE_KEY eklenmeli.
          </p>
        </div>
      </div>
    );
  }

  useEffect(() => {
    if (!authLoading && !user) {
      openAuthModal('signin');
    }
  }, [authLoading, user, openAuthModal]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#101a22] text-white/80">
        Hesap yukleniyor...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (profile?.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#101a22] text-white">
        <div className="rounded-xl border border-white/15 bg-[#16202a] px-6 py-5 text-center">
          <p className="font-bold">Admin erisimi gerekli.</p>
          <p className="mt-1 text-sm text-white/70">Bu alan sadece admin rolune aciktir.</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AuthProvider>
        <ExperienceProvider>
        <BrowserRouter>
          <HashRedirectHandler />
          <Routes>
            {/* Public Routes wrapped in PublicLayout */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/events" element={<Events />} />
              <Route path="/routes" element={<RoutesPage />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/shop" element={<Shop />} />
            </Route>

            {/* Admin Route - role protected */}
            <Route
              path="/admin"
              element={
                <RequireAdmin>
                  <AdminDashboard />
                </RequireAdmin>
              }
            />
            <Route
              path="/admin/members"
              element={
                <RequireAdmin>
                  <AdminMembers />
                </RequireAdmin>
              }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <AuthModal />
        </BrowserRouter>
        </ExperienceProvider>
      </AuthProvider>
    </LanguageProvider>
  );
};

export default App;
