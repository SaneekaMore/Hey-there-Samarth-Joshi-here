
import { motion, useReducedMotion } from "framer-motion";
import { Asterisk } from "lucide-react";

const brands = [
  { name: "Japalouppe", logo: "japalouppe.png" },
  { name: "Trring", logo: "trring.png" },
  { name: "Aakruti AI", logo: "aakruti-ai.png" },
  { name: "Janta Jewelers", logo: "janta-jewelers.png" },
  { name: "Future Leaders Club", logo: "future-leaders-club.png" },
  { name: "Jupiter Vastu", logo: "jupiter-vastu.png" },
  { name: "Talent Inc.", logo: "talent.png" },
  { name: "Career.io", logo: "career-io.png" },
  { name: "GSC", logo: "gsc.png" },
  { name: "Gym One", logo: "gym-one.png" },
  { name: "CL Studios", logo: "cl-studios.png" },
  { name: "Giantview Pvt Ltd", logo: "giantview.png" },
  { name: "Aquatek Engineers", logo: "aquatek-engineers.png" },
];

export default function Brands() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="brands"
      className="bg-white text-ink px-6 lg:px-16 py-16 md:py-24"
    >
      <div className="max-w-[1400px] mx-auto">

        {/* SECTION LABEL */}

        <div className="flex items-center justify-between border-b border-black/20 pb-4 mb-10">
          <p className="font-mono text-xs text-black/60">
            02 / THE COMPANY I KEEP
          </p>

          <Asterisk
            size={30}
            className="text-red-600"
          />
        </div>

        {/* SECTION HEADING */}

        <div className="grid lg:grid-cols-2 gap-8 items-end mb-12">

          <h2 className="font-display text-[clamp(3rem,7vw,7rem)] leading-[1.1]">
            GOOD WORK.
            <br />
            <span className="text-red-600">
              GOOD COMPANY.
            </span>
          </h2>

          <p className="max-w-md lg:ml-auto text-black/65 text-lg leading-relaxed">
            Different brands. Different briefs.
            Different stories. A few of the names
            I've had the opportunity to work with.
          </p>

        </div>

        {/* MINIMAL BRAND GRID */}

        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-l border-black/15">

          {brands.map((brand, index) => (
            <motion.div
              key={brand.name}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 8 }
              }
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.35,
                delay: reduceMotion ? 0 : index * 0.025,
              }}
              className={`
                group
                relative
                flex
                items-center
                justify-center
                border-r
                border-b
                border-black/15
                min-h-[130px]
                md:min-h-[175px]
                p-5
                md:p-8
                hover:bg-black/[0.025]
                transition-colors
                duration-300
                ${index === brands.length - 1
                  ? "col-span-2 md:col-span-4"
                  : ""}
              `}
              title={brand.name}
            >

              <img
                src={`/images/brands/${brand.logo}`}
                alt={brand.name}
                loading="lazy"
                decoding="async"
                className={`
                  w-full
                  max-w-[200px]
                  h-[90px]
                  md:h-[115px]
                  object-contain
                  mix-blend-multiply
                  ${reduceMotion
                    ? ""
                    : "transition-transform duration-300 group-hover:scale-105"}
                `}
              />

            </motion.div>
          ))}

        </div>

        {/* SUBTLE FOOTER */}

        <div className="flex justify-end mt-6">
          <p className="font-handwritten text-2xl text-black/50">
            Every brief is a different story.
          </p>
        </div>

      </div>
    </section>
  );
}
