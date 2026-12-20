import { useGoTo } from "../hooks/useGoTo.js";
import { asset } from "../config.js";

export default function Hero() {
  const goTo = useGoTo();

  return (
    <section id="hero">
      <div className="hero-text">
        <h1>ENSIT Tech Clubs</h1>
        <p>
          Rejoignez les passionnés et contribuez tous ensemble à des solutions
          innovantes
        </p>
        <a href="#clubs" className="btn-club" onClick={goTo("clubs")}>
          Voir les clubs
        </a>
      </div>
    </section>
  );
}
