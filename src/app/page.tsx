import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Effects } from "@/components/Effects";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { site } from "@/data";

const sections: Record<string, React.ReactNode> = {
  skills: <Skills />,
  about: <About />,
  experience: <Experience />,
  projects: <Projects />,
  contact: <Contact />,
};

export default function Home() {
  return (
    <>
      <div className="aurora" aria-hidden><i /><i /><i /></div>
      <Navbar />
      <main>
        <Hero />
        {site.sections.filter((s) => s.show).map((s) => (
          <div key={s.id} id={s.id}>{sections[s.id]}</div>
        ))}
      </main>
      <Footer />
      <Effects />
    </>
  );
}
