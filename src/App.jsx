
import Navbar from "./components/Navbar";
import Marquee from "./components/Marquee";
import Hero from "./components/Hero";
import About from "./components/About";
import Brands from "./components/Brands";
import SelectedWork from "./components/SelectedWork";
import Contact from "./components/Contact";

import { ArrowUpRight } from "lucide-react";

function App() {
  return (
    <>
      <Navbar />
      <Marquee />

      <main>
        <Hero />

        <About />

        <Brands />

        <SelectedWork />

        <Contact />
      </main>

      {/* Footer */}

      <footer className="bg-ink text-ash border-t border-white/20 px-6 lg:px-16 py-8">

        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

          <div className="text-center md:text-left">

            <p className="font-display text-3xl text-paper">
              SJ<span className="text-red-500">.</span>
            </p>

            <p className="font-mono text-[10px] mt-2">
              &copy; {new Date().getFullYear()} SAMARTH JOSHI
            </p>

          </div>

          <p className="font-handwritten text-xl text-center">
            Still a work in progress.
            <br />
            Just like every good idea.
          </p>

          <div className="flex flex-col items-center md:items-end gap-3">

            <a
              href="https://www.linkedin.com/in/samarth-joshi28/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs flex items-center gap-2 hover:!text-red-500 transition-colors"
            >
              LINKEDIN
              <ArrowUpRight size={14} />
            </a>

            <a
              href="#home"
              className="font-mono text-xs hover:!text-red-500 transition-colors"
            >
              BACK TO TOP &uarr;
            </a>

          </div>

        </div>

      </footer>
    </>
  );
}

export default App;
