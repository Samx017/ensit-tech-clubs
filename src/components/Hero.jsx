import { useGoTo } from "../hooks/useGoTo.js";
import { asset } from "../config.js";

export default function Hero() {
  const goTo = useGoTo();

  return (
    <section id="hero">
      <div className="hero-text">
        <h1>ENSIT Tech Clubs</h1>
        <ul>
          <li>Découvrez</li>
          <li>Apprenez</li>
          <li>Innovez</li>
        </ul>
        <p>
          l'Ecole Nouvelle d'Ingénieur et de Technologie ouvre officiellement
          ses portes à tous ses étudiants.
        </p>
        <p>
          Rejoignez les passionnés et contribuez tous ensemble à des solutions
          innovantes
        </p>
        <a href="#clubs" className="btn-club" onClick={goTo("clubs")}>
          Voir les clubs
        </a>
      </div>
      <img
        src={asset("img/hero-illustration-2.svg")}
        alt="Illustration"
        className="hero-illus"
      />
    </section>
  );
}
