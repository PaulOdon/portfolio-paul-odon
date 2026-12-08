"use client";
import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function SectionTitle({
  eyebrow,
  title,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  align?: "center" | "left";
}) {
  const words = title.split(" ");
  const first = words[0];
  const rest = words.slice(1).join(" ");

  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: EASE }}
        className="font-display leading-[0.9] tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
      >
        <span className="font-normal text-gray-400">{first}</span>
        {rest && (
          <>
            {" "}
            <span className="font-black bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              {rest}
            </span>
          </>
        )}
      </motion.h2>
    </div>
  );
}
