import Hero from '../components/Hero';
import About from './about/page';
import Skills from './skills/page';
import Projects from './projects/page';
import Contact from './contact/page';

export default function Home() {
  return (
    <>
    <Hero />
    <div className="max-w-6xl mx-auto px-6">
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
    </>
  );
}