import Reveal from "./Reveal.jsx";

export default function About() {
  return (
    <section id="about">
      <Reveal as="h2">À propos</Reveal>
      <Reveal as="p" delay={100}>
        Tout au long de l'année, les ENSIT Tech Clubs seront animés par des hackathons, 
        des ateliers pratiques, des conférences, des compétitions et des projets collaboratifs. 
        Autant d'occasions d'apprendre, de partager ses connaissances, de relever des défis et 
        de donner vie à ses idées.
      </Reveal>
    </section>
  );
}
