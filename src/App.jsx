import Navbar from "./components/sections/Navbar/Navbar";
import Hero from "./components/sections/Hero/Hero";
import Skills from "./components/sections/Skills/Skills";
import Projects from "./components/sections/Projects/Projects";
import About from "./components/sections/About/About";
import Education from "./components/sections/Education/Education";
import Contact from "./components/sections/Contact/Contact";
import Footer from "./components/sections/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <About/>
      <Education/>
      <Contact/>
      <Footer/>
    </>
  );
}

export default App;