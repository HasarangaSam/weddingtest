import { AnimatePresence } from "framer-motion";
import { useState } from "react";

import Opening from "./components/Opening";
import Hero from "./components/Hero";
import WeddingDetails from "./components/WeddingDetails";
import Countdown from "./components/Countdown";
import WeddingTimeline from "./components/WeddingTimeline";
import Moments from "./components/Moments";
import Venue from "./components/Venue";
import RSVP from "./components/RSVP";
import Footer from "./components/Footer";
import FloatingPetals from "./components/FloatingPetals";
import MusicPlayer from "./components/MusicPlayer";

function App() {
  // =========================================
  // INVITATION STATE
  // =========================================

  const [invitationOpened, setInvitationOpened] = useState(false);

  // =========================================
  // OPEN INVITATION
  // =========================================

  const handleOpenInvitation = () => {
    setInvitationOpened(true);
  };

  return (
    <div className="min-h-screen bg-[#FFFDFB]">
      {/* =========================================
          OPENING INVITATION
      ========================================== */}

      <AnimatePresence mode="wait">
        {!invitationOpened && (
          <Opening key="opening" onOpen={handleOpenInvitation} />
        )}
      </AnimatePresence>

      {/* =========================================
          MAIN WEDDING WEBSITE
      ========================================== */}

      {invitationOpened && (
        <>
          {/* Falling petals */}
          <FloatingPetals />

          {/* Background Music */}
          <MusicPlayer isPlaying={invitationOpened} />

          <main>
            <Hero />

            <Countdown />

            <WeddingDetails />

            <Moments />

            <WeddingTimeline />

            <Venue />

            <RSVP />

            <Footer />
          </main>
        </>
      )}
    </div>
  );
}

export default App;
