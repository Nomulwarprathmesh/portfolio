import Hero from "./components/Hero/Hero";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Services from "./components/services";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Services />
      <Projects />
      <Contact />
    </main>
  );
}
