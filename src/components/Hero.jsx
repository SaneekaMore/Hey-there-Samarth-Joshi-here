import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  RefreshCw,
  Sparkles,
  Asterisk,
} from "lucide-react";

const headlines = [
  ["I MAKE", "WORDS", "DO STUFF."],
  ["GOOD", "WORDS.", "BIG IDEAS."],
  ["LESS", "BORING.", "MORE HUMAN."],
  ["THINK.", "WRITE.", "REPEAT."],
];

export default function Hero() {
  const [version, setVersion] = useState(0);
  const reduceMotion = useReducedMotion();

  const colours = [
    "bg-ink text-paper",
    "bg-ash text-ink",
    "bg-accent text-white",
  ];

  const rotations = [-3, 2, -2];

  return (
    <section
      id="home"
      className="paper-grid relative overflow-hidden min-h-[calc(100svh-108px)] flex flex-col items-center justify-center px-5 py-10 md:py-12"
    >
      <p className="font-mono text-[10px] md:text-xs tracking-widest text-center mb-7">
        INDEPENDENT CREATIVE / SELECTED WORKS 2026
      </p>

      <motion.div
        drag={!reduceMotion}
        dragMomentum={false}
        className="absolute z-20 hidden lg:flex left-[7%] top-[22%] w-28 h-28 rounded-full bg-paper border-2 border-ink items-center justify-center text-center rotate-[-12deg] cursor-grab shadow-[5px_5px_0_#151515]"
      >
        <span className="font-display text-lg leading-tight">
          100%
          <br />
          HUMAN
          <br />
          THOUGHTS
        </span>
      </motion.div>

      <h1
        key={version}
        className="relative z-10 flex flex-col items-center max-w-full"
        aria-live="polite"
      >
        {headlines[version].map((line, index) => (
          <motion.span
            key={index}
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 35 }
            }
            animate={{
              opacity: 1,
              y: 0,
              rotate: rotations[index],
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
              delay: reduceMotion ? 0 : index * 0.1,
            }}
            className={`torn-paper ${colours[index]} block px-6 md:px-10 py-3`}
          >
            <span
              className="block font-display leading-[1.05] tracking-tight whitespace-nowrap"
              style={{
                fontSize:
                  line.length > 9
                    ? "clamp(1.9rem, 5.4vw, 5.4rem)"
                    : "clamp(2.5rem, 7vw, 7rem)",
              }}
            >
              {line}
            </span>
          </motion.span>
        ))}
      </h1>

      <div className="hidden lg:block absolute right-[7%] top-[35%] rotate-12 text-accent">
        <Sparkles size={48} strokeWidth={1.5} />

        <p className="font-handwritten text-3xl leading-tight mt-3">
          Yes, words
          <br />
          can do that.
        </p>
      </div>

      <motion.div
        drag={!reduceMotion}
        dragMomentum={false}
        className="hidden xl:block absolute z-20 left-[7%] bottom-[12%] bg-ash border border-ink p-4 w-36 rotate-[-8deg] shadow-lg cursor-grab"
      >
        <Asterisk size={23} className="text-accent" />

        <p className="font-handwritten text-2xl leading-tight">
          Currently
          <br />
          overthinking
          <br />
          something.
        </p>
      </motion.div>

      <div className="text-center mt-7 relative z-10">
        <p className="font-handwritten text-4xl md:text-5xl font-bold">
          Samarth, In Words.
        </p>

        <p className="font-mono text-[10px] md:text-xs uppercase mt-3 leading-relaxed">
          Copywriter · Scriptwriter · Creative Thinker
        </p>

        <p className="max-w-md mx-auto mt-4 text-base text-graphite">
          A collection of words, ideas and things that
          started with a blank page.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mt-6 relative z-10">
        <motion.a
          whileHover={reduceMotion ? {} : { rotate: -3 }}
          href="#work"
          className="bg-ink !text-white px-6 py-4 font-mono text-xs flex items-center gap-3 border-2 border-ink hover:bg-accent hover:border-accent transition-colors"
        >
          EXPLORE MY WORK
          <ArrowDownRight size={18} />
        </motion.a>

        <motion.button
          type="button"
          whileHover={reduceMotion ? {} : { rotate: 3 }}
          onClick={() =>
            setVersion(
              (previous) =>
                (previous + 1) % headlines.length
            )
          }
          className="bg-paper border-2 border-ink px-6 py-4 font-mono text-xs flex items-center gap-3 shadow-[4px_4px_0_#151515]"
        >
          <RefreshCw size={16} />
          REWRITE THAT.
        </motion.button>
      </div>

      <p className="font-handwritten text-xl mt-4 text-accent">
        Because the first draft is never the last.
      </p>
    </section>
  );
}