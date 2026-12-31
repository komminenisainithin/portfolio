import About from "@/components/About";
import Capabilities from "@/components/Capabilities";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import SaleFlow from "@/components/SaleFlow";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <SaleFlow />
      <Capabilities />
      <Process />
      <Experience />
      <Skills />
      <About />
      <Contact />
    </>
  );
}
