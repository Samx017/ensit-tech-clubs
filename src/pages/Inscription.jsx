import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { clubs } from "../data/clubs.js";
import { SCRIPT_URL } from "../config.js";

const LEVELS = ["PREPA1", "PREPA2", "ING1", "ING2", "ING3"];

export default function Inscription() {
  const location = useLocation();

  const [form, setForm] = useState({
    fullname: "",
    email: "",
    phone: "",
    level: "",
  });
  const [club1, setClub1] = useState("");
  const [club2, setClub2] = useState("");
  const [showSecond, setShowSecond] = useState(false);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState(null); // { type: "ok" | "error", text }

  // Si on vient du bouton "Rejoindre ce club", le club est déjà coché
  useEffect(() => {
    window.scrollTo(0, 0);
    const preselect = location.state?.club;
    if (preselect) setClub1(preselect);
  }, [location.state]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleClub1 = (e) => {
    const value = e.target.value;
    setClub1(value);
    if (value === club2) setClub2(""); // pas deux fois le même club
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const selected = [club1, showSecond ? club2 : ""].filter(Boolean);

    if (selected.length === 0) {
      setMessage({ type: "error", text: "Choisis au moins un club." });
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
      setClub1("");
      setClub2("");
      setShowSecond(false);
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
              placeholder="Ex : Nom et prénoms"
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

          <div className="form-group">
            <label htmlFor="club1">Club choisi</label>
            <select
              id="club1"
              value={club1}
              onChange={handleClub1}
              required
            >
              <option value="">Choisir un club</option>
              {clubs.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {club1 && !showSecond && (
            <button
              type="button"
              className="add-club-btn"
              onClick={() => setShowSecond(true)}
            >
              + Ajouter un deuxième club
            </button>
          )}

          {club1 && showSecond && (
            <div className="form-group">
              <label htmlFor="club2">Deuxième club (facultatif)</label>
              <select
                id="club2"
                value={club2}
                onChange={(e) => setClub2(e.target.value)}
              >
                <option value="">Aucun</option>
                {clubs
                  .filter((c) => c.name !== club1)
                  .map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
              </select>
              <button
                type="button"
                className="add-club-btn"
                onClick={() => {
                  setShowSecond(false);
                  setClub2("");
                }}
              >
                Retirer le deuxième club
              </button>
            </div>
          )}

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