import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { AudioPlayerProvider } from '@/context/AudioPlayerContext';
import { ThemeProvider } from '@/context/ThemeContext';
import PersistentAudioPlayer from '@/components/studio/PersistentAudioPlayer';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import Home from './pages/Home';
import Booking from './pages/Booking';
import Services from './pages/Services';
import About from './pages/About';
import Dashboard from './pages/Dashboard';
import Portfolio from './pages/Portfolio';
import Studio from './pages/Studio';
import Equipment from './pages/Equipment';
import Datenschutz from './pages/Datenschutz';
import Impressum from './pages/Impressum';
import ManageBooking from './pages/ManageBooking';
import AdminBookings from './pages/AdminBookings';
import AdminPackages from './pages/AdminPackages';
import AdminContent from './pages/AdminContent';
import AdminStudio from './pages/AdminStudio';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import AuthorProfile from './pages/AuthorProfile';
import CookieBanner from '@/components/studio/CookieBanner';
import Contact from './pages/Contact';
import Bewertung from './pages/Bewertung';
import TeamMemberProfile from './pages/TeamMemberProfile';
import AdminReviews from './pages/AdminReviews';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/booking" element={<Booking />} />
      <Route path="/services" element={<Services />} />
      <Route path="/about" element={<About />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path="/studio" element={<Studio />} />
      <Route path="/equipment" element={<Equipment />} />
      <Route path="/datenschutz" element={<Datenschutz />} />
      <Route path="/impressum" element={<Impressum />} />
      <Route path="/booking/manage" element={<ManageBooking />} />
      <Route path="/admin" element={<AdminBookings />} />
      <Route path="/admin/packages" element={<AdminPackages />} />
      <Route path="/admin/content" element={<AdminContent />} />
      <Route path="/admin/studio" element={<AdminStudio />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogPost />} />
      <Route path="/autor/:slug" element={<AuthorProfile />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/bewertung" element={<Bewertung />} />
      <Route path="/team/:slug" element={<TeamMemberProfile />} />
      <Route path="/admin/reviews" element={<AdminReviews />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <ThemeProvider>
        <AudioPlayerProvider>
          <Router>
            <AuthenticatedApp />
            <PersistentAudioPlayer />
            <CookieBanner />
          </Router>
          <Toaster />
        </AudioPlayerProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App