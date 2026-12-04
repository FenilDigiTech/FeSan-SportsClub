import React from 'react';
import { useApp, AppProvider } from './context/AppContext';

// Public components
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { VisualTableLayout } from './components/VisualTableLayout';
import { LiveAvailability } from './components/LiveAvailability';
import { LiveClubStatus } from './components/LiveClubStatus';
import { Pricing } from './components/Pricing';
import { SpecialOffers } from './components/SpecialOffers';
import { Tournaments } from './components/Tournaments';
import { Membership } from './components/Membership';
import { Loyalty } from './components/Loyalty';
import { Gallery360 } from './components/Gallery360';
import { Reviews } from './components/Reviews';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Facilities } from './components/Facilities';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';

// Portals
import { AdminPortal } from './portals/AdminPortal';
import { SupervisorPortal } from './portals/SupervisorPortal';
import { PlayerPortal } from './portals/PlayerPortal';

// Modals & Utilities
import { BookingModal } from './components/BookingModal';
import { RoleModal } from './components/RoleModal';
import { AuthModal } from './components/AuthModal';
import { AIChatbot } from './components/AIChatbot';
import { UIUXControlBar } from './components/UIUXControlBar';
import { ToastContainer } from './components/ToastContainer';
import { UIStateOverlays } from './components/UIStateOverlays';

function AppContent() {
  const appCtx = useApp();
  const currentPortal = appCtx?.currentPortal || 'public';

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white selection:bg-[#D4AF37] selection:text-black font-sans relative overflow-x-hidden">
      {/* Dynamic Portal View Rendering */}
      {currentPortal === 'admin' || currentPortal === 'super_owner' ? (
        <AdminPortal />
      ) : currentPortal === 'supervisor' ? (
        <SupervisorPortal />
      ) : currentPortal === 'player' ? (
        <PlayerPortal />
      ) : (
        <>
          {/* Announcement Ticker */}
          <div className="bg-gradient-to-r from-amber-950 via-[#D4AF37]/30 to-amber-950 py-1.5 px-4 text-center text-xs font-subheading uppercase tracking-widest text-amber-200 border-b border-[#D4AF37]/30">
            🔥 SPECIAL OFFER: Launch Rate ₹120/hr until 15 September! • Desk Call: <strong className="text-white">9925029882</strong>
          </div>

          <Header />
          <main>
            <Hero />
            <VisualTableLayout />
            <LiveAvailability />
            <LiveClubStatus />
            <Pricing />
            <SpecialOffers />
            <Tournaments />
            <Membership />
            <Loyalty />
            <Gallery360 />
            <Reviews />
            <WhyChooseUs />
            <Facilities />
            <FAQ />
            <Contact />
          </main>
          <Footer />
          <MobileBottomNav />
        </>
      )}

      {/* Persistent Global UI Overlays & Modals */}
      <BookingModal />
      <RoleModal />
      <AuthModal />
      <AIChatbot />
      <UIUXControlBar />
      <ToastContainer />
      <UIStateOverlays />
    </div>
  );
}

export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
