"use client";
import React, { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "../SectionTitle";
import ArrowLink from "../ArrowLink";

type ProjectLink = {
  label: string;
  url: string;
};

type Project = {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  url?: string;
  links?: ProjectLink[];
  logo?: string;
  captures?: string[];
  type: "SaaS" | "Web App" | "Mobile" | "Plateforme";
  year: string;
  status?: "En cours";
  featured?: boolean;
};

const PROJECTS: Project[] = [
  {
    id: -1,
    title: "CashPoint",
    description:
      "Application mobile de gestion de transactions mobile money (MVola, Airtel Money, Orange Money). Centralisation des historiques, tri intelligent, sauvegarde automatique par email, sécurité par PIN/empreinte digitale et mode hors ligne.",
    technologies: [
      "React Native",
      "Next.js",
      "Nest.js",
      "TypeScript",
      "TailwindCSS",
      "Redux",
      "PostgreSQL",
    ],
    url: "https://cash-point.space",
    links: [
      { label: "Site web", url: "https://cash-point.space/" },
      {
        label: "Play Store",
        url: "https://play.google.com/store/apps/details?id=com.paulandrianante.cashpoint&pcampaignid=web_share&pli=1",
      },
    ],
    logo: "https://cash-point.space/favicon.ico",
    captures: ["/cashpoint.png", "/cashpoint-playstore.jpg"],
    type: "SaaS",
    year: "2024",
    featured: true,
  },
  {
    id: 7,
    title: "Location Space",
    description:
      "Logiciel de gestion locative pour propriétaires : suivi des loyers et impayés, génération automatique de contrats de bail et de quittances de loyer en PDF. Pensé pour la location de chambres, la colocation et la cité étudiante.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Nest.js",
      "PostgreSQL",
      "TailwindCSS",
      "pdf-lib",
    ],
    url: "https://locationspace.site/",
    logo: "https://locationspace.site/icon.png?icon.2urg0b5ro6mbp.png",
    captures: ["/locationspace.jpg"],
    type: "SaaS",
    year: "2025",
    featured: true,
  },
  {
    id: 0,
    title: "PDF Sign",
    description:
      "Application web de signature électronique de documents PDF. Dessin de signature, annotations texte, paraphe multi-pages, export PDF signé. Intégration Stripe pour les abonnements.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "TailwindCSS",
      "pdf-lib",
      "react-pdf",
      "Stripe",
    ],
    url: "https://pdfsign.site/",
    logo: "https://pdfsign.site/favicon.ico",
    captures: ["/pdfsign1.png", "/pdfsign2.png"],
    type: "Web App",
    year: "2025",
    featured: true,
  },
  {
    id: 8,
    title: "VoaryLink",
    description:
      "Plateforme de gestion multi-services pour vendeurs de Wi-Fi : routeurs MikroTik, utilisateurs et profils hotspot, vouchers, baux DHCP, règles NAT, ventes et rapports. Tout l'espace numérique du métier centralisé dans un seul outil.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Nest.js",
      "PostgreSQL",
      "TailwindCSS",
      "MikroTik API",
    ],
    url: "https://v2.voarylink.net/",
    logo: "https://v2.voarylink.net/favicon.ico",
    captures: ["/voarylink.jpg"],
    type: "SaaS",
    year: "2025–2026",
    featured: true,
  },
  {
    id: 9,
    title: "Orvex Health",
    description:
      "Plateforme SaaS en cours de développement pour le secteur de la santé : gestion des établissements, suivi des patients et outils dédiés aux professionnels de santé. Conception et développement en cours.",
    technologies: ["Next.js", "React", "TypeScript", "Nest.js", "PostgreSQL", "TailwindCSS"],
    type: "SaaS",
    year: "2026",
    status: "En cours",
  },
  {
    id: 10,
    title: "Video Maker",
    description:
      "Outil interne de génération et montage automatisé de vidéos. Projet privé, développé pour un usage personnel et pour des besoins clients ponctuels.",
    technologies: ["Next.js", "React", "TypeScript", "FFmpeg", "Node.js"],
    type: "Web App",
    year: "2025",
  },
  {
    id: 3,
    title: "An-Tsoratra",
    description:
      "Plateforme numérique de gestion du quotidien : contenu, rédaction, statistiques et outils utilisateur. Dashboard interactif, espace utilisateur et application mobile CashPoint.",
    technologies: [
      "React",
      "Vue.js",
      "Next.js",
      "Nuxt.js",
      "Nest.js",
      "TailwindCSS",
      "Redux",
      "Pinia",
      "PWA",
    ],
    url: "https://an-tsoratra.com/",
    logo: "https://an-tsoratra.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FtopLeft1.f906a76a.png&w=750&q=75",
    captures: ["/antsoratra.png"],
    type: "Plateforme",
    year: "2024",
  },
  {
    id: 1,
    title: "Medical Place",
    description:
      "Plateforme SaaS multi-tenant pour le secteur médical : gestion des établissements de santé, cartographie interactive, calendrier médical, annuaire et visualisation de données.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "TailwindCSS",
      "OpenLayers",
      "Shadcn",
    ],
    url: "https://medical-place.com/territoire-de-sant%C3%A9",
    logo: "https://i.postimg.cc/VNPfZDGg/Design-sans-titre-6.png",
    type: "SaaS",
    year: "2025",
  },
  {
    id: 2,
    title: "SOKA Club",
    description:
      "Plateforme de pronostics de matchs de football avec application mobile React Native (SOKA Live) et version PWA. Gestion des paris, résultats en temps réel, back-office.",
    technologies: [
      "React",
      "Next.js",
      "Nest.js",
      "React Native",
      "RTK Query",
      "TypeScript",
      "PostgreSQL",
      "Firebase",
    ],
    url: "https://www.soka.club/",
    logo: "https://www.soka.club/new-design/logo_soka.png",
    captures: ["/sokaweb.png", "/sokalive.png"],
    type: "Mobile",
    year: "2022–2024",
  },
  {
    id: 4,
    title: "OIM-CUA & Renault",
    description:
      "Applications web et mobiles pour la Commune Urbaine d'Antananarivo (gestion urbaine) et pour Renault (gestion et traçabilité). Conception des maquettes et développement fullstack.",
    technologies: [
      "React",
      "Vue.js",
      "Vite",
      "Spring Boot",
      "GCP Maps",
      "TailwindCSS",
      "MongoDB",
      "TypeScript",
    ],
    url: "https://etechconsulting-mg.com/",
    logo: "https://etechconsulting-mg.com/web/image/website/1/logo/etech?unique=bf3a896",
    type: "Web App",
    year: "2022–2025",
  },
  {
    id: 5,
    title: "Object-if",
    description:
      "Plateforme de tirage d'articles au hasard. Développement fullstack et design UI/UX : intégration frontend, back-office, déploiement continu. Conception sur Figma.",
    technologies: [
      "React",
      "Angular",
      "Next.js",
      "Nest.js",
      "MongoDB",
      "Redux",
      "MaterialUI",
      "TypeScript",
      "Figma",
    ],
    url: "https://object-if.online",
    logo: "https://object-if.online/_next/image?url=%2Flogo.png&w=64&q=75",
    captures: ["/vente.png"],
    type: "Web App",
    year: "2022–2023",
  },
  {
    id: 6,
    title: "Facilypost / Facilyapp",
    description:
      "Plateforme web de gestion des courriers (Facilypost) et application mobile pour les coursiers (Facilyapp). Conception UX, intégration frontend et développement backend.",
    technologies: [
      "Next.js",
      "Nest.js",
      "React Native",
      "TypeScript",
      "MariaDB",
      "Prisma",
      "Redux",
      "MaterialUI",
    ],
    type: "Mobile",
    year: "2021–2022",
  },
];

const typeColors: Record<string, { badge: string; color: string }> = {
  SaaS: {
    badge: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    color: "243, 158, 28",
  },
  "Web App": {
    badge: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    color: "59, 130, 246",
  },
  Mobile: {
    badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    color: "16, 185, 129",
  },
  Plateforme: {
    badge: "bg-violet-500/10 text-violet-400 border-violet-500/20",
    color: "139, 92, 246",
  },
};

function Logo({ project, size = 44 }: { project: Project; size?: number }) {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (!project.logo || error) {
    return (
      <div
        className="rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <span
          className="font-bold text-gray-600"
          style={{ fontSize: size * 0.35 }}
        >
          {project.title.charAt(0)}
        </span>
      </div>
    );
  }

  return (
    <>
      {!loaded && (
        <div
          className="rounded-xl bg-white/[0.04] border border-white/[0.06] animate-pulse"
          style={{ width: size, height: size }}
        />
      )}
      <Image
        src={project.logo}
        alt={project.title}
        width={size}
        height={size}
        className="rounded-xl border border-white/[0.06] object-contain bg-white/[0.04] p-1"
        onError={() => setError(true)}
        onLoad={() => setLoaded(true)}
        style={{
          display: loaded ? "block" : "none",
          width: size,
          height: size,
        }}
        unoptimized
      />
    </>
  );
}

/* ─── Captures gallery (right side) ─── */
function CapturesGallery({
  project,
  minHeightClass = "min-h-[180px] md:min-h-[260px]",
}: {
  project: Project;
  minHeightClass?: string;
}) {
  const color = typeColors[project.type];
  const galleryRef = useRef<HTMLDivElement>(null);
  const [captureIndex, setCaptureIndex] = useState(0);
  const captures = project.captures ?? [];

  const scrollCapture = (dir: "prev" | "next") => {
    if (!galleryRef.current || captures.length === 0) return;
    const newIdx =
      dir === "next"
        ? (captureIndex + 1) % captures.length
        : (captureIndex - 1 + captures.length) % captures.length;
    setCaptureIndex(newIdx);
    const children = galleryRef.current.children;
    if (children[newIdx]) {
      (children[newIdx] as HTMLElement).scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  };

  // No captures - show logo placeholder
  if (captures.length === 0) {
    return (
      <div className={`relative w-full h-full ${minHeightClass} rounded-xl bg-white/[0.02] border border-white/[0.04] flex items-center justify-center overflow-hidden`}>
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(circle at 50% 50%, rgba(${color.color},0.3), transparent 70%)`,
          }}
        />
        <div className="relative flex flex-col items-center gap-3">
          <Logo project={project} size={48} />
          <span className="text-[10px] text-gray-700 font-mono">
            Aperçu bientôt disponible
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full ${minHeightClass} flex flex-col gap-3`}>
      {/* Gallery scroll */}
      <div className="relative flex-1 rounded-xl overflow-hidden border border-white/[0.04] bg-white/[0.02]">
        <div
          ref={galleryRef}
          className="flex h-full overflow-x-auto snap-x snap-mandatory scrollbar-hidden"
          style={{ scrollbarWidth: "none" }}
        >
          {captures.map((src, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-full h-full snap-center flex items-center justify-center p-3"
            >
              <Image
                src={src}
                alt={`${project.title} capture ${i + 1}`}
                width={600}
                height={400}
                className="rounded-lg object-contain max-h-full w-auto"
                unoptimized
              />
            </div>
          ))}
        </div>

        {/* Nav overlay buttons */}
        {captures.length > 1 && (
          <>
            <button
              onClick={() => scrollCapture("prev")}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 border border-white/10 flex items-center justify-center hover:bg-black/80 transition-colors focus:outline-none cursor-pointer z-10"
              aria-label="Capture précédente"
            >
              <svg
                className="w-3.5 h-3.5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={() => scrollCapture("next")}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 border border-white/10 flex items-center justify-center hover:bg-black/80 transition-colors focus:outline-none cursor-pointer z-10"
              aria-label="Capture suivante"
            >
              <svg
                className="w-3.5 h-3.5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Capture dots */}
      {captures.length > 1 && (
        <div className="flex items-center justify-center gap-1.5">
          {captures.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setCaptureIndex(i);
                const children = galleryRef.current?.children;
                if (children?.[i]) {
                  (children[i] as HTMLElement).scrollIntoView({
                    behavior: "smooth",
                    block: "nearest",
                    inline: "center",
                  });
                }
              }}
              className={`rounded-full transition-all duration-300 focus:outline-none cursor-pointer ${
                i === captureIndex
                  ? "w-5 h-1.5 bg-primary"
                  : "w-1.5 h-1.5 bg-gray-800 hover:bg-gray-600"
              }`}
              aria-label={`Capture ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Project CTA (links / privé / en cours) ─── */
function ProjectCTA({
  project,
  className = "pt-3 border-t border-white/[0.04] flex flex-wrap items-center gap-x-6 gap-y-3",
}: {
  project: Project;
  color: { badge: string; color: string };
  className?: string;
}) {
  return (
    <div className={className}>
      {project.links && project.links.length > 0 ? (
        project.links.map((link) => (
          <ArrowLink key={link.url} href={link.url}>
            {link.label}
          </ArrowLink>
        ))
      ) : project.url ? (
        <ArrowLink href={project.url}>Voir le projet</ArrowLink>
      ) : project.status === "En cours" ? (
        <span className="inline-flex items-center gap-2 text-sm text-gray-700">
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          En cours de développement
        </span>
      ) : (
        <span className="inline-flex items-center gap-2 text-sm text-gray-700">
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
          Privé
        </span>
      )}
    </div>
  );
}

/* ─── Featured card (large, top grid) ─── */
function FeaturedCard({ project }: { project: Project }) {
  const color = typeColors[project.type];

  return (
    <div className="group card-glow relative rounded-2xl bg-[#0a0a0a] overflow-hidden transition-transform duration-500 hover:-translate-y-1">
      <div
        className="h-px w-full opacity-40 group-hover:opacity-100 transition-opacity duration-700"
        style={{
          background: `linear-gradient(90deg, transparent, rgba(${color.color},0.5), transparent)`,
        }}
      />
      <div className="p-4 sm:p-5">
        <CapturesGallery
          project={project}
          minHeightClass="min-h-[220px] md:min-h-[300px]"
        />
      </div>

      <div className="px-5 sm:px-7 pb-6 sm:pb-7 flex flex-col gap-4">
        {/* Meta */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <span
            className={`text-[10px] px-2 sm:px-2.5 py-0.5 rounded-full border font-semibold uppercase tracking-widest ${color.badge}`}
          >
            {project.type}
          </span>
          <span className="text-[10px] text-gray-700 font-mono">
            {project.year}
          </span>
          {project.status && (
            <span className="text-[10px] px-2 sm:px-2.5 py-0.5 rounded-full border font-semibold uppercase tracking-widest bg-orange-500/10 text-orange-400 border-orange-500/20">
              {project.status}
            </span>
          )}
        </div>

        {/* Title + logo */}
        <div className="flex items-center gap-3">
          <Logo project={project} size={36} />
          <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
            {project.title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-gray-500 text-sm leading-relaxed">
          {project.description}
        </p>

        {/* Tech */}
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="text-[11px] px-2 sm:px-2.5 py-1 rounded-full bg-white/[0.02] text-gray-600 border border-white/[0.04] group-hover:bg-white/[0.05] group-hover:text-gray-500 transition-all duration-300"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="text-[11px] px-2 sm:px-2.5 py-1 rounded-full bg-white/[0.02] text-gray-700 border border-white/[0.04]">
              +{project.technologies.length - 5}
            </span>
          )}
        </div>

        <ProjectCTA project={project} color={color} />
      </div>
    </div>
  );
}

/* ─── Featured projects grid (à la une) ─── */
function FeaturedProjects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;

  return (
    <div className="relative w-full flex flex-col gap-6">
      <div className="flex items-center gap-2.5 sm:gap-3">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-primary">
          À la une
        </span>
        <div className="flex-1 h-px bg-gradient-to-r from-primary/30 to-transparent" />
      </div>
      <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
        {projects.map((project) => (
          <FeaturedCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const otherProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <div className="flex flex-col w-full gap-12 relative">
      {/* Background dot grid */}
      <div className="absolute inset-0 dot-grid pointer-events-none opacity-50" />

      {/* Header */}
      <div className="relative">
        <SectionTitle eyebrow="Portfolio" title="Projets Réalisés" />
      </div>

      {/* Featured projects (à la une) */}
      <FeaturedProjects projects={featuredProjects} />

      {/* Autres projets label + toggle */}
      <div className="relative flex items-center gap-2.5 sm:gap-3 w-full">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-600">
          Autres projets
        </span>
        <div className="flex-1 h-px bg-white/[0.06]" />
        <button
          onClick={() => setShowAll((v) => !v)}
          className="group/more inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors duration-300 shrink-0"
          data-cursor-hover
        >
          {showAll ? "Voir moins" : "Voir plus"}
          <svg
            className={`w-4 h-4 transition-transform duration-300 ${
              showAll ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
      </div>

      {/* Other projects grid (revealed on "Voir plus") */}
      <AnimatePresence initial={false}>
        {showAll && (
          <motion.div
            key="other-projects"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden"
          >
            <div className="grid md:grid-cols-2 gap-5 sm:gap-6 w-full">
              {otherProjects.map((project) => (
                <FeaturedCard key={project.id} project={project} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
