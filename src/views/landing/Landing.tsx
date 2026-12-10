import LandingNav from "./components/LandingNav";
import Hero from "./components/Hero";
import BuiltWith from "./components/BuiltWith";
import Statement from "./components/Statement";
import Pillars from "./components/Pillars";
import Consoles from "./components/Consoles";
import Details from "./components/Details";
import FinalCta from "./components/FinalCta";
import Footer from "./components/Footer";

const Landing = () => {
  return (
    <div className="min-h-[100dvh] bg-white text-black-primary">
      <LandingNav />
      <main>
        <Hero />
        <BuiltWith />
        <Statement />
        <Pillars />
        <Consoles />
        <Details />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
};

export default Landing;
