import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import Clubs from "../components/Clubs.jsx";
import Sign from "../components/Sign.jsx";
import About from "../components/About.jsx";
import Footer from "../components/Footer.jsx";

export default function Home() {
  const location = useLocation();

  // Arrivée depuis une autre page avec une section à atteindre
  useEffect(() => {
    const id = location.state?.scrollTo;
    if (id) {
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 50);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <>
      <main>
        <Hero />
        <Clubs />
        <Sign />
        <About />
      </main>
      <Footer />
    </>
  );
}
