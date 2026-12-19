import { useLocation, useNavigate } from "react-router-dom";

// Aller vers une section de la page d'accueil (depuis n'importe quelle page).
export function useGoTo() {
  const navigate = useNavigate();
  const location = useLocation();

  return (id) => (event) => {
    if (event) event.preventDefault();

    if (location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/", { state: { scrollTo: id } });
    }
  };
}
