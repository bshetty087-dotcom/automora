import Navbar from "./Navbar";
import Hero from "./Hero";
import Services from "./Services";
import HowItWorks from "./HowItWorks";
import WhyAutomora from "./WhyAutomora";
import Contact from "./Contact";
import Footer from "./Footer";

function App() {
  return (
    <div>
      <Navbar />

      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <WhyAutomora />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;