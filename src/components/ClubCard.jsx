import { Link } from "react-router-dom";
import Reveal from "./Reveal.jsx";
import { asset } from "../config.js";

export default function ClubCard({ club, index }) {
  return (
    <Reveal as="article" delay={index * 150} className="club-card">
      {club.photo && (
        <img
          src={asset(club.photo)}
          alt={`Photo du club ${club.name}`}
          className="club-photo"
          loading="lazy"
        />
      )}

      <img src={asset(club.logo)} alt="" className="club-logo" />
      <h3>{club.name}</h3>
      <p className="club-desc">{club.description}</p>

      <Link to="/inscription" state={{ club: club.name }} className="club-cta">
        Rejoindre ce club
      </Link>
    </Reveal>
  );
}
