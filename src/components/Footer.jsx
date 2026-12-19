import { useGoTo } from "../hooks/useGoTo.js";
import { asset } from "../config.js";

export default function Footer() {
  const goTo = useGoTo();

  return (
    <footer>
      <div className="footer-cols">
        <div>
          <img
            src={asset("img/cropped-logo-ensitok.png")}
            alt="Logo ENSIT"
            className="footer-logo"
          />
          <p className="footer-desc">
            École Nouvelle d'Ingénieur et de Technologie.
          </p>
        </div>

        <div>
          <h3>Navigation</h3>
          <ul>
            <li><a href="#hero" onClick={goTo("hero")}>Accueil</a></li>
            <li><a href="#clubs" onClick={goTo("clubs")}>Nos clubs</a></li>
            <li><a href="#sign" onClick={goTo("sign")}>Inscriptions</a></li>
            <li><a href="#about" onClick={goTo("about")}>À propos</a></li>
          </ul>
        </div>

        <div>
          <h3>Contact</h3>
          <ul>
            <li>adresse</li>
          </ul>
        </div>
      </div>

      <p className="footer-copy">&copy; 2026 - Clubs ENSIT</p>
    </footer>
  );
}
