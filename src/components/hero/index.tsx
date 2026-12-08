"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownTrayIcon } from "@heroicons/react/24/solid";
import { Github, Linkedin } from "../icons";
import Image from "next/image";
import Link from "next/link";
import WhatsappIcon from "../footer/WhatsappIcon";
import Magnetic from "../Magnetic";

const ROLES = [
  "Développeur React / Next.js",
  "Développeur Vue / Nuxt.js",
  "Développeur Fullstack JS",
  "Développeur Mobile",
];

const PRODUCTS = [
  {
    name: "CashPoint",
    url: "https://cash-point.space/",
    logo: "https://cash-point.space/favicon.ico",
  },
  {
    name: "Location Space",
    url: "https://locationspace.site/",
    logo: "https://locationspace.site/icon.png?icon.2urg0b5ro6mbp.png",
  },
  {
    name: "PDF Sign",
    url: "https://pdfsign.site/",
    logo: "https://pdfsign.site/favicon.ico",
  },
  {
    name: "VoaryLink",
    url: "https://v2.voarylink.net/",
    logo: "https://v2.voarylink.net/favicon.ico",
  },
];

const STATS = [
  { value: "5+", label: "ans d'expérience" },
  { value: "+4", label: "dans dans une entreprise" },
  { value: "20+", label: "projets réalisés" },
];

const EASE = [0.16, 1, 0.3, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: EASE },
  }),
};

function ProductLogo({ product }: { product: (typeof PRODUCTS)[number] }) {
  const [error, setError] = useState(false);

  return (
    <a
      href={product.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={product.name}
      title={product.name}
      data-cursor-hover
      className="group/product flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-900/60 border border-gray-800 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
    >
      {error ? (
        <span className="w-5 h-5 rounded-md bg-white/[0.06] flex items-center justify-center text-[10px] font-bold text-gray-400">
          {product.name.charAt(0)}
        </span>
      ) : (
        <Image
          src={product.logo}
          alt={product.name}
          width={20}
          height={20}
          className="rounded-md object-contain"
          onError={() => setError(true)}
          unoptimized
        />
      )}
      <span className="text-xs text-gray-400 group-hover/product:text-white transition-colors duration-300">
        {product.name}
      </span>
    </a>
  );
}

export default function Heroes() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  // Typewriter effect
  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout: NodeJS.Timeout;

    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length + 1));
        }, 55);
      } else {
        timeout = setTimeout(() => setTyping(false), 2200);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length - 1));
        }, 28);
      } else {
        setRoleIndex((i) => (i + 1) % ROLES.length);
        setTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-28 relative overflow-hidden">
      {/* Grain texture */}
      <div className="grain-overlay" />
      {/* Ambient glow, subtle */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[640px] h-[640px] rounded-full bg-primary/[0.06] blur-[140px]" />
      </div>

      <div className="max-w-5xl mx-auto w-full relative">
        {/* Accroche */}
        <motion.span
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0}
          className="block text-center md:text-left text-xs font-medium tracking-[0.3em] text-gray-600 uppercase mb-4"
        >
          Salut, je suis
        </motion.span>

        {/* Headline massif */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: EASE }}
            className="font-display font-black text-center md:text-left leading-[0.85] tracking-tight text-[3.2rem] sm:text-[4.5rem] md:text-[6rem] lg:text-[7.5rem]"
          >
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Paul
            </span>{" "}
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Odon
            </span>
          </motion.h1>
        </div>

        <div className="grid md:grid-cols-5 gap-10 md:gap-14 items-center mt-10">
          {/* Colonne texte */}
          <div className="md:col-span-3 flex flex-col gap-5 text-center md:text-left order-2 md:order-1">
            {/* Typewriter */}
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.3}>
              <p className="text-base md:text-lg font-medium text-white min-h-[1.75rem] flex items-center justify-center md:justify-start gap-0.5">
                {displayed}
                <span className="w-0.5 h-5 bg-white inline-block animate-pulse ml-0.5" />
              </p>
            </motion.div>

            {/* Bio courte */}
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.4}>
              <p className="text-gray-400 text-sm leading-relaxed max-w-md mx-auto md:mx-0">
                Ingénieur développeur passionné par la conception de plateformes
                web & mobiles modernes, spécialisé dans l&apos;écosystème{" "}
                <span className="text-gray-200 font-medium">
                  JavaScript / TypeScript
                </span>
                .
              </p>
            </motion.div>

            {/* Réseaux + stats */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0.5}
              className="flex flex-col gap-4"
            >
              {/* Icônes réseaux */}
              <div className="flex items-center gap-2.5 justify-center md:justify-start">
                <a
                  href="https://www.linkedin.com/in/paul-odon"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Profil LinkedIn"
                  data-cursor-hover
                  className="p-2.5 rounded-full bg-gray-900 border border-gray-800 hover:border-accent/50 hover:bg-accent/10 text-gray-400 hover:text-accent transition-all duration-300"
                >
                  <Linkedin />
                </a>
                <a
                  href="https://github.com/PaulOdon"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Profil GitHub"
                  data-cursor-hover
                  className="p-2.5 rounded-full bg-gray-900 border border-gray-800 hover:border-gray-500 hover:bg-gray-800 text-gray-400 hover:text-white transition-all duration-300"
                >
                  <Github />
                </a>
                <a
                  href="https://wa.me/261342862206"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  data-cursor-hover
                  className="p-4 rounded-full bg-gray-900 border border-gray-800 hover:border-green-500/50 hover:bg-green-500/10 text-gray-400 hover:text-green-400 transition-all duration-300"
                >
                  <WhatsappIcon />
                </a>
              </div>

              {/* Stats rapides */}
              <div className="flex items-center gap-6 justify-center md:justify-start">
                {STATS.map(({ value, label }, i) => (
                  <div key={label} className="flex items-center gap-6">
                    <div>
                      <p className="text-xl font-bold text-white">{value}</p>
                      <p className="text-xs text-gray-600 mt-0.5">{label}</p>
                    </div>
                    {i < STATS.length - 1 && (
                      <div className="w-px h-8 bg-gray-800" />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0.6}
              className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start"
            >
              <Magnetic>
                <a
                  href="/CV-Paul_Odon.pdf"
                  download="CV-Paul_Odon"
                  data-cursor-hover
                  className="group border border-gray-700 text-gray-300 hover:border-primary/60 hover:text-primary px-6 py-3 rounded-full flex items-center font-medium gap-2 justify-center transition-all duration-300 text-sm"
                >
                  <ArrowDownTrayIcon className="w-4 group-hover:animate-bounce" />
                  Télécharger mon CV
                </a>
              </Magnetic>
              <Magnetic>
                <Link
                  href="https://calendly.com/paulodon/meet-me"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  className="border border-gray-700 text-gray-300 hover:border-accent/60 hover:text-accent px-6 py-3 rounded-full flex items-center font-medium gap-2 justify-center transition-all duration-300 text-sm"
                >
                  Me programmer un meet
                </Link>
              </Magnetic>
            </motion.div>

            {/* Plateformes créées */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0.7}
              className="flex flex-col gap-2.5"
            >
              <span className="text-[11px] text-gray-600 uppercase tracking-widest text-center md:text-left">
                Plateformes que j&apos;ai créées
              </span>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {PRODUCTS.map((product) => (
                  <ProductLogo key={product.name} product={product} />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Colonne photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            className="md:col-span-2 flex justify-center order-1 md:order-2"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-full border border-primary/15" />
              <Image
                alt="Photo de Paul Odon ANDRIANANTENAINA, développeur full stack"
                src="/Paul.jpg"
                width={200}
                height={200}
                className="relative rounded-full border-4 border-primary/70 shadow-2xl shadow-primary/20"
                priority
              />
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/95 border border-gray-800 px-3 py-1.5 rounded-full whitespace-nowrap text-xs shadow-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-glow-green animate-pulse" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll down */}
      <motion.button
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
        onClick={() => {
          const el = document.getElementById("projects");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
        aria-label="Aller à la section suivante"
        data-cursor-hover
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 focus:outline-none cursor-pointer"
      >
        <svg
          className="w-4 h-4 text-gray-700 animate-bounce"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </motion.button>
    </section>
  );
}
