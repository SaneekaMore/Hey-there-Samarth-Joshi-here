import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Asterisk } from "lucide-react";

const capabilities = [
  {
    number: "01",
    title: "Copywriting",
    description:
      "Brand copy, campaign messaging, headlines and content that has something to say.",
  },
  {
    number: "02",
    title: "Scriptwriting",
    description:
      "Writing for films, advertisements, branded content and digital storytelling.",
  },
  {
    number: "03",
    title: "Concept Development",
    description:
      "Finding the central idea before figuring out how to bring it to life.",
  },
  {
    number: "04",
    title: "Creative Strategy",
    description:
      "Connecting the brief, the audience and the story into a clear creative direction.",
  },
];

export default function About() {
  const reduceMotion = useReducedMotion();
  const [photoMissing, setPhotoMissing] = useState(false);

  return (
    <section
      id="about"
      className="bg-paper border-y-2 border-ink px-6 lg:px-16 py-16 md:py-24"
    >
      <div className="max-w-[1400px] mx-auto">

        {/* Section heading */}

        <div className="flex justify-between items-center border-b border-ink pb-4 mb-12">
          <p className="font-mono text-xs text-accent">
            01 / A LITTLE ABOUT ME
          </p>

          <Asterisk
            size={30}
            className="text-accent"
          />
        </div>

        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-16 items-center">

          {/* Introduction */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 25 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-handwritten text-3xl text-accent mb-3">
              Oh, hey there.
            </p>

            <h2 className="font-display text-[clamp(3.5rem,8vw,8rem)] leading-[1.08]">
              HELLO,
              <br />
              I'M{" "}
              <span className="red-underline">
                SAMARTH.
              </span>
            </h2>

            <p className="font-editorial italic text-2xl md:text-3xl mt-10 max-w-xl leading-relaxed">
              I write. I conceptualise.
              I turn ideas into stories.
            </p>

            <div className="mt-6 space-y-5 max-w-xl text-lg leading-relaxed text-graphite">
              <p>
                I'm a multidisciplinary creative working
                across writing, visual storytelling and
                concept development.
              </p>

              <p>
                My work starts long before the camera
                rolls or the final copy goes live.
                It starts with a thought, a question,
                or an idea worth exploring.
              </p>

              <p>
                From scripts and brand communication
                to creative concepts, I enjoy figuring
                out what a story needs to say and how
                it should be told.
              </p>
            </div>

            <p className="font-handwritten text-3xl text-accent mt-7">
              There's always a story somewhere.
            </p>
          </motion.div>

          {/* Portrait */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, rotate: 0 }
            }
            whileInView={{
              opacity: 1,
              rotate: -3,
            }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative max-w-[430px] w-full mx-auto"
          >
            <div className="absolute inset-0 bg-ash rotate-6 border border-ink" />

            <div className="relative bg-ink p-3 pb-5 shadow-xl">

              {photoMissing ? (
                <div className="aspect-[4/5] bg-ash flex items-center justify-center text-center p-6">
                  <p className="font-mono text-xs text-ink">
                    ADD PORTRAIT AT
                    <br />
                    /images/portraits/samarth.jpg
                  </p>
                </div>
              ) : (
                <img
                  src="/images/portraits/samarth.jpg"
                  alt="Samarth Joshi"
                  onError={() => setPhotoMissing(true)}
                  className="editorial-portrait w-full aspect-[4/5] object-cover object-center"
                />
              )}

              <p className="font-mono text-[10px] text-paper mt-4 flex justify-between">
                <span>FIG. 01</span>
                <span>THE WRITER.</span>
              </p>
            </div>

            <div className="absolute -bottom-5 -right-2 md:-right-8 bg-accent text-white px-5 py-3 rotate-6 shadow-lg">
              <p className="font-handwritten text-2xl">
                The face behind the drafts.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Capabilities */}

        <div className="mt-24 md:mt-32">
          <div className="border-b-2 border-ink pb-5 mb-3">
            <p className="font-mono text-xs text-accent mb-4">
              THE TOOLKIT / WHAT I DO
            </p>

            <h3 className="font-display text-5xl md:text-7xl">
              MORE THAN{" "}
              <span className="font-editorial italic text-accent">
                words.
              </span>
            </h3>
          </div>

          {capabilities.map((item) => (
            <div
              key={item.number}
              className="group grid grid-cols-[36px_1fr_25px] md:grid-cols-[60px_1fr_1fr_30px] gap-4 md:gap-8 items-center border-b border-ink/30 py-7 hover:bg-smoke transition-colors"
            >
              <span className="font-mono text-xs text-accent">
                {item.number}.
              </span>

              <h4 className="font-display text-2xl md:text-4xl uppercase group-hover:text-accent transition-colors">
                {item.title}
              </h4>

              <p className="hidden md:block text-sm text-graphite leading-relaxed">
                {item.description}
              </p>

              <ArrowUpRight
                size={24}
                className="group-hover:text-accent transition-colors"
              />

              <p className="md:hidden col-start-2 col-span-2 text-sm text-graphite">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}