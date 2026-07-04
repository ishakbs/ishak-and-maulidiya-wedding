import Hero from "./components/Hero";
import Countdown from "./components/Countdown";
import Story from "./components/Story";
import WeddingDetails from "./components/WeddingDetails";
import Location from "./components/Location";
import Footer from "./components/Footer";
import GuestBook from "./components/GuestBook";
import Gift from "./components/Gift";

import { useRef, useState } from "react";

import OpeningScreen from "./components/OpeningScreen";

import quranAudio from "./assets/audio/quran-30-21.mp3";


function App() {

  const [opened, setOpened] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);

  const openInvitation = () => {
    audioRef.current?.play();

    setOpened(true);
  };

  return (
     <>
    <audio
      ref={audioRef}
      src={quranAudio}
      loop
      preload="auto"
    />

    {!opened && (
      <OpeningScreen onOpen={openInvitation} />
    )}

    {opened && (
    <>
    <main className="bg-[#FAF7F2]">
      <Hero />
      <Countdown />
      <Story />
      <WeddingDetails />
      <Location />
      <GuestBook />
      <Gift />
      <Footer />
    </main>
    </>
    )}
    </>
  );
}

export default App;