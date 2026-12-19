import Reveal from "./Reveal.jsx";

export default function About() {
  return (
    <section id="about">
      <Reveal as="h2">À propos</Reveal>
      <Reveal as="p" delay={100}>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Consectetur
        voluptate blanditiis provident libero quod veniam molestias ducimus ea,
        consequuntur maiores architecto cupiditate necessitatibus tempore ipsum,
        perspiciatis est veritatis dolore voluptates.
      </Reveal>
    </section>
  );
}
