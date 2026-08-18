import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile } from "../data/content.js";

function useCyclingText(items, intervalMs = 2800) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (items.length < 2) return;

    const id = setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, intervalMs);

    return () => clearInterval(id);
  }, [items, intervalMs]);

  return items[index];
}

export default function Hero() {
  const role = useCyclingText(profile.roles);

  return (
    <section id="top" className="hero">
      <div className="hero__inner">

        {/* LEFT SIDE — TEXT */}
        <div className="hero__content">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="status-pill__dot" />
            {profile.availability} — {profile.location}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {profile.name}
          </motion.h1>

          <motion.p
            className="hero__role"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            key={role}
          >
            {role}
          </motion.p>

          <motion.p
            className="hero__tagline"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <a className="btn btn--primary" href="#work">
              See my work
              <ArrowDownRight size={16} />
            </a>

            <a
              className="btn btn--ghost"
              href={`mailto:${profile.email}`}
            >
              Get in touch
              <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </div>

        {/* RIGHT SIDE — IMAGE */}
        <motion.div
          className="hero__image"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <img
            src="/profile.jpg"
            alt="Vincent Toluwani"
          />
        </motion.div>

      </div>
    </section>
  );
}