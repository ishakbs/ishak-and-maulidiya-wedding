import Hero from "./components/Hero";
import Countdown from "./components/Countdown";
import Story from "./components/Story";
import WeddingDetails from "./components/WeddingDetails";
import Location from "./components/Location";
import Footer from "./components/Footer";
import GuestBook from "./components/GuestBook";
import Gift from "./components/Gift";


function App() {
  return (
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
  );
}

export default App;