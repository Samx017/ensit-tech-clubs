import { Link } from "react-router-dom";
import { useGoTo } from "../hooks/useGoTo.js";
import { asset } from "../config.js";

export default function Header() {
  const goTo = useGoTo();

  return (
    <header>
      <Link to="/" onClick={goTo("hero")}>
        <img
          src={asset("img/cropped-logo-ensitok.png")}
          alt="Logo ENSIT"
          className="ecole-log"
        />
      </Link>

      <nav>
        <ul>
          <li><a href="#hero" onClick={goTo("hero")}>Accueil</a></li>
          <li><a href="#clubs" onClick={goTo("clubs")}>Nos clubs</a></li>
          <li><a href="#sign" onClick={goTo("sign")}>Inscriptions</a></li>
          <li><a href="#about" onClick={goTo("about")}>À propos</a></li>
        </ul>
      </nav>
    </header>
  );
}
