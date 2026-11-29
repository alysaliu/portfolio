import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Works from './components/Works.jsx';
import Testimonials from './components/Testimonials.jsx';
import Play from './components/Play.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';

// Play and Testimonials are still in progress: they show on the local dev server only,
// not in the deployed build.
const SHOW_WIP = import.meta.env.DEV;

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Works />
        {SHOW_WIP && <Testimonials />}
        {SHOW_WIP && <Play />}
        <About />
        <Contact />
      </main>
    </>
  );
}
