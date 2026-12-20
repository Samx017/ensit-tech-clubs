import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useGoTo } from "../hooks/useGoTo.js";
import { asset } from "../config.js";

export default function Header() {
  const goTo = useGoTo();
  const [open, setOpen] = useState(false);

  // Échap ferme le menu
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Aller à une section puis refermer le menu (utile sur mobile)
  const go = (id) => (event) => {
    goTo(id)(event);
    setOpen(false);
  };

  return (
    <header>
      <Link to="/" onClick={go("hero")}>
        <img
          src={asset("img/cropped-logo-ensitok.png")}
          alt="Logo ENSIT"
          className="ecole-log"
        />
      </Link>

      <button
        type="button"
        className={`menu-btn ${open ? "is-open" : ""}`}
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav id="main-nav" className={open ? "open" : ""}>
        <ul>
          <li><a href="#hero" onClick={go("hero")}>Accueil</a></li>
          <li><a href="#clubs" onClick={go("clubs")}>Nos clubs</a></li>
          <li><a href="#sign" onClick={go("sign")}>Inscriptions</a></li>
          <li><a href="#about" onClick={go("about")}>À propos</a></li>
        </ul>
      </nav>
    </header>
  );
}