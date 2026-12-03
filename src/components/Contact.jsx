import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  Phone,
  Globe,
  Copy,
  Check,
  Asterisk,
} from "lucide-react";

const EMAIL = "jsamarth85@gmail.com";
const PHONE = "+91 98907 42464";

const contactLinks = [
  {
    number: "01",
    label: "DROP ME A MAIL",
    value: EMAIL,
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`,
    icon: Mail,
    external: true,
  },
  {
    number: "02",
    label: "GIVE ME A RING",
    value: PHONE,
    href: "tel:+919890742464",
    icon: Phone,
    external: false,
  },
  {
    number: "03",
    label: "LET'S CONNECT",
    value: "LinkedIn",
    href: "https://www.linkedin.com/in/samarth-joshi28/",
    icon: Globe,
    external: true,
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setCopyError(false);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyError(true);
    }
  };

  return (
    <section
      id="contact"
      className="bg-ink text-paper px-6 lg:px-16 py-16 md:py-24"
    >
      <div className="max-w-[1400px] mx-auto">

        {/* Section heading */}

        <div className="flex items-center justify-between border-b border-white/30 pb-4 mb-12">
          <p className="font-mono text-xs text-ash">
            04 / LET'S MAKE SOMETHING
          </p>

          <Asterisk
            size={30}
            className="text-accent"
          />
        </div>

        {/* Main headline */}

        <div className="text-center">
          <h2 className="font-display text-[clamp(3rem,9vw,9rem)] leading-[1.15]">
            YOUR BRIEF.
            <br />
            <span className="text-accent">
              MY BRAIN.
            </span>
          </h2>

          <p className="font-handwritten text-3xl md:text-4xl mt-6">
            Let's make something worth talking about.
          </p>
        </div>

        {/* Contact cards */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-14">
          {contactLinks.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.number}
                href={item.href}
                target={
                  item.external ? "_blank" : undefined
                }
                rel={
                  item.external
                    ? "noopener noreferrer"
                    : undefined
                }
                className="group block border border-white/30 p-6 md:p-8 text-paper! hover:bg-accent hover:border-accent transition-colors duration-300"
              >
                <div className="flex items-center justify-between gap-4 mb-8">
                  <span className="font-mono text-xs text-ash group-hover:text-white">
                    {item.number} / {item.label}
                  </span>

                  <ArrowUpRight
                    size={22}
                    className="shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                </div>

                <Icon
                  size={32}
                  strokeWidth={1.5}
                  className="text-accent group-hover:text-white mb-5"
                />

                <p className="font-body text-lg md:text-xl font-medium break-all">
                  {item.value}
                </p>
              </a>
            );
          })}
        </div>

        {/* Copy email button */}

        <div className="flex justify-center mt-6">
          <button
            type="button"
            onClick={copyEmail}
            className="flex items-center gap-3 border border-white/30 px-5 py-3 font-mono text-xs cursor-pointer hover:bg-white hover:text-ink transition-colors"
          >
            {copied ? (
              <Check size={16} />
            ) : (
              <Copy size={16} />
            )}

            {copied
              ? "EMAIL COPIED!"
              : "COPY EMAIL ADDRESS"}
          </button>
        </div>

        {copyError && (
          <p className="text-center text-sm mt-3 text-ash">
            Please copy the email address manually.
          </p>
        )}

        {/* Closing note */}

        <p className="font-handwritten text-2xl md:text-3xl text-ash text-center mt-12">
          Good things usually start with a conversation.
        </p>

        {/* Visual portfolio */}

        <div className="border-t border-white/20 mt-14 pt-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <p className="font-mono text-xs text-ash">
            CURIOUS ABOUT MY VISUAL WORK?
          </p>

          <a
            href="https://sj-creative.emergent.host/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 font-mono text-xs text-paper! hover:text-accent! transition-colors"
          >
            I MAKE FILMS TOO
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}