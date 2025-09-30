import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import { Features } from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import DemoCTA from "../components/DemoCTA";
import Footer from "../components/Footer";
import Hyperspeed from "../components/Hyperspeed";

function Home() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <main className="max-w-screen mx-auto ">
        {/* Hyperspeed background */}
        <div className="absolute -inset-y-28 inset-x-0 z-0 pointer-events-none ">
          <Hyperspeed />
          {/* Optional overlay to improve text contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />
        </div>
        <Hero />
        <div id="features">
          <Features />
        </div>
        <div id="how-it-works">
          <HowItWorks />
        </div>
        <div id="demo">
          <DemoCTA />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Home;
