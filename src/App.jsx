import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Highlights from "./components/Highlights";
import WhyUs from "./components/WhyUs";
import Location from "./components/Location";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-ivory overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Highlights />
        <WhyUs />
        <Location />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;