import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { clubs } from "../data/clubs.js";
import { SCRIPT_URL } from "../config.js";

const LEVELS = ["PREPA1", "PREPA2", "ING1", "ING2", "ING3"];
const MAX_CLUBS = 2;

export default function Inscription() {
  const location = useLocation();

  const [form, setForm] = useState({
    fullname: "",
    email: "",
    phone: "",
    level: "",
  });
  const [selected, setSelected] = useState([]);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState(null); // { type: "ok" | "error", text }

  // Si on vient du bouton "Rejoindre ce club", le club est déjà coché
  useEffect(() => {
    window.scrollTo(0, 0);
    const preselect = location.state?.club;
    if (preselect) setSelected([preselect]);
  }, [location.state]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const toggleClub = (name) => {
    setMessage(null);
    if (selected.includes(name)) {
      setSelected(selected.filter((c) => c !== name));
    } else if (selected.length >= MAX_CLUBS) {
      setMessage({
        type: "error",
        text: "Tu ne peux sélectionner que deux clubs maximum !",
      });
    } else {
      setSelected([...selected, name]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (selected.length === 0 || selected.length > MAX_CLUBS) {
      setMessage({
        type: "error",
        text: "Choisis au moins un club et deux maximum.",
      });
      return;
    }

    const data = { ...form, clubs: selected };
    const body = new URLSearchParams();
    body.append("data", JSON.stringify(data));

    setSending(true);
    setMessage(null);

    try {
      await fetch(SCRIPT_URL, { method: "POST", mode: "no-cors", body });
      setMessage({ type: "ok", text: "Ta demande a été transmise !" });
      setForm({ fullname: "", email: "", phone: "", level: "" });
      setSelected([]);
    } catch (error) {
      console.error(error);
      setMessage({
        type: "error",
        text: "Une erreur est survenue lors de l'envoi.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <main id="registration">
        <div className="registration-intro">
          <h1>Rejoignez nos clubs.</h1>
          <p>
            Partagez vos passions, développez vos compétences et construisez des
            projets innovants.
          </p>
        </div>

        <form id="registration-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="fullname">Nom et prénom</label>
            <input
              type="text"
              id="fullname"
              name="fullname"
              placeholder="Nom et prénoms"
              autoComplete="name"
              value={form.fullname}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Adresse e-mail</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Ex : test@example.com"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Numéro de téléphone</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="Ex : 0700000000"
              autoComplete="tel"
              value={form.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="level">Niveau d'études</label>
            <select
              id="level"
              name="level"
              value={form.level}
              onChange={handleChange}
              required
            >
              <option value="">Choisir son niveau</option>
              {LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>

          <fieldset className="form-group club-selection">
            <legend>Choisis tes clubs (2 maximum)</legend>

            {clubs.map((club) => (
              <label className="club-option" key={club.id}>
                <input
                  type="checkbox"
                  name="clubs"
                  value={club.name}
                  checked={selected.includes(club.name)}
                  onChange={() => toggleClub(club.name)}
                />
                <span>{club.name}</span>
              </label>
            ))}
          </fieldset>

          {message && (
            <p className={`form-message ${message.type}`} role="status">
              {message.text}
            </p>
          )}

          <button type="submit" className="submit-btn" disabled={sending}>
            {sending ? "Envoi en cours..." : "Envoyer mon inscription"}
          </button>
        </form>
      </main>

      <footer className="registration-footer">
        <p>&copy; 2026 - ENSIT Tech Clubs. Tous droits réservés.</p>
      </footer>
    </>
  );
}
