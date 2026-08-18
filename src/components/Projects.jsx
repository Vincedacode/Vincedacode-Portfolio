import React from "react";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard.jsx";
import { projects } from "../data/content.js";

export default function Projects() {
  return (
    <section id="work" className="section">
      <div className="section__inner">
        <motion.div
          className="section__heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="eyebrow mono">Selected work</span>
          <h2>Things I've built recently</h2>
        </motion.div>

        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
