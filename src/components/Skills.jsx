import React from "react";
import { motion } from "framer-motion";
import { skills } from "../data/content.js";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section__inner">
        <motion.div
          className="section__heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="eyebrow mono">Skills</span>
          <h2>What I work with</h2>
        </motion.div>

        <div className="skills-grid">
          {skills.map((group, i) => (
            <motion.div
              className="skills-group"
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <h3>{group.category}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
