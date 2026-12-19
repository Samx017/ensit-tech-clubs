import { Link } from "react-router-dom";
import Reveal from "./Reveal.jsx";

export default function Sign() {
  return (
    <section id="sign">
      <Reveal>
        <h2>Inscriptions au club</h2>
        <p>Participez à la vie de clubs en vous inscrivant ici :</p>
        <Link to="/inscription">S'inscrire</Link>
      </Reveal>
    </section>
  );
}
