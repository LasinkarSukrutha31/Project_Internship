import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
import Achievements from "./components/Achievements";
import Info from "./components/Info";
import AIChatWidget from "./components/AIChat";

function App() {
  return (
    <>
    <div className="bg-shapes">
  <span className="shape circle"></span>
  <span className="shape diamond"></span>
  <span className="shape circle small"></span>
  <span className="shape diamond small"></span>
  <span className="shape circle big"></span>
</div>
      {/* STAR BACKGROUND */}
      <div className="stars"></div>
      <div className="stars2"></div>
      <div className="stars3"></div>

      {/* CONTENT */}
      <Navbar/>
      <Hero />
      <Info/>
      <Skills />
      <Projects />
      <Achievements/>
      <Contact />
      <AIChatWidget />
    </>
  );
}

export default App;