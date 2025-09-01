import Header from "../components/Header";
import Hero from "../components/Hero";
import About from "../components/About"; // <-- Importamos la nueva sección
import Projects from "../components/Projects";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <div>
      <Header />
      <Hero />
      <About /> {/* <-- Agregamos About aquí */}
      <Projects />
      <Contact />
    </div>
  );
}
