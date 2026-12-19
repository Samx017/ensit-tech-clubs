import Reveal from "./Reveal.jsx";
import ClubCard from "./ClubCard.jsx";
import { clubs } from "../data/clubs.js";

export default function Clubs() {
  return (
    <section id="clubs">
      <Reveal as="h2">Nos Clubs</Reveal>

      <div className="articles">
        {clubs.map((club, i) => (
          <ClubCard key={club.id} club={club} index={i} />
        ))}
      </div>
    </section>
  );
}
