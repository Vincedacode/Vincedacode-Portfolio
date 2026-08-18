import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { contact, profile } from "../data/content.js";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <motion.div
        className="contact-card"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="eyebrow mono">Contact</span>
        <h2>{contact.heading}</h2>
        <p>{contact.body}</p>
        <a className="btn btn--primary" href={`mailto:${profile.email}`}>
          {contact.ctaLabel}
          <ArrowUpRight size={16} />
        </a>
      </motion.div>
    </section>
  );
}
