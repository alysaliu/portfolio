import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Works from './components/Works.jsx';
import Testimonials from './components/Testimonials.jsx';
import Play from './components/Play.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Works />
        <Testimonials />
        <Play />
        <About />
        <Contact />
      </main>
    </>
  );
}
