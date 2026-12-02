import SceneWrapper from "@/components/SceneWrapper";
import Hero from "@/components/Hero";
import TechMarquee from "@/components/TechMarquee";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full flex flex-col items-center overflow-x-clip bg-grid-pattern">
      <SceneWrapper />
      <Hero />
      <TechMarquee />
      <div className="relative z-10 w-full flex flex-col items-center bg-[var(--bg)]/88">
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </div>
    </main>
  );
}
