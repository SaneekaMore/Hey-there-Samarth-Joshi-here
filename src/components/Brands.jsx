import { motion, useReducedMotion } from "framer-motion";
import { Asterisk } from "lucide-react";

const brands = [
  "Trring",
  "Career.io",
  "GSC",
  "Ambition Learning",
  "FLC",
  "Gym One",
  "CL Studios",
  "Giantview Pvt Ltd",
  "Aquatek Engineers",
];

export default function Brands() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="brands"
      className="bg-ink text-paper px-6 lg:px-16 py-16 md:py-24"
    >
      <div className="max-w-[1400px] mx-auto">

        <div className="flex items-center justify-between border-b border-white/30 pb-4 mb-10">
          <p className="font-mono text-xs text-ash">
            02 / THE COMPANY I KEEP
          </p>

          <Asterisk
            size={30}
            className="text-red-500"
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-end mb-12">
          <h2 className="font-display text-[clamp(3rem,7vw,7rem)] leading-[1.1]">
            GOOD WORK.
            <br />
            <span className="text-red-500">
              GOOD COMPANY.
            </span>
          </h2>

          <p className="max-w-md lg:ml-auto text-ash text-lg leading-relaxed">
            Different brands. Different briefs.
            Different stories. A few of the names
            I've had the opportunity to work with.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 border-t border-l border-white/20">
          {brands.map((brand, index) => (
            <motion.div
              key={brand}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 15 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: reduceMotion ? 0 : index * 0.04,
              }}
              className="group relative border-r border-b border-white/20 min-h-[135px] md:min-h-[180px] flex items-center justify-center p-5 hover:bg-accent transition-colors duration-300"
            >
              <span className="absolute top-4 left-4 font-mono text-[10px] text-ash">
                {String(index + 1).padStart(2, "0")}
              </span>

              <p className="font-body font-bold text-xl md:text-3xl text-center tracking-tight">
                {brand}
              </p>

              <span className="absolute bottom-3 right-4 text-ash text-sm">
                +
              </span>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-wrap justify-between items-center gap-5 mt-8">
          <p className="font-mono text-xs text-ash">
            SELECTED BRAND ASSOCIATIONS / 09
          </p>

          <p className="font-handwritten text-2xl text-ash">
            Every brief is a different story.
          </p>
        </div>
      </div>
    </section>
  );
}