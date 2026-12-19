import { useReveal } from "../hooks/useReveal.js";

// Fait apparaître son contenu en glissant quand on arrive dessus en scrollant.
// delay : décalage en millisecondes (pour faire apparaître les éléments un par un).
export default function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const [ref, visible] = useReveal();

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
