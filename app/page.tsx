import { Hero }         from "@/components/sections/Hero";
import { About }        from "@/components/sections/About";
import { Skills }       from "@/components/sections/Skills";
import { Projects }     from "@/components/sections/Projects";
import { Experience }   from "@/components/sections/Experience";
import { Contact }      from "@/components/sections/Contact";
import { Why } from "@/components/sections/Why";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Why />
      <Contact />
    </>
  );
}
