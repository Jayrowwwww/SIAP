import Header from '../assets/components/Header';
import Hero from '../assets/components/Hero';
import About from '../assets/components/About';
import Skills from '../assets/components/Skills';
import Experience from '../assets/components/Experience';
import Projects from '../assets/components/Projects';
import Contact from '../assets/components/Contact';
import Footer from '../assets/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
