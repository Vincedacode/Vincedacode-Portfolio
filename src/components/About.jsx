import React from "react";
import { motion } from "framer-motion";
import { about } from "../data/content.js";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section__inner about">

        <motion.div
          className="section__heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="eyebrow mono">About</span>
          <h2>{about.heading}</h2>
        </motion.div>

        <div className="about__layout">

          {/* About text */}
          <motion.div
            className="about__body"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {about.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}

            <div className="about__stats">
              {about.stats.map((stat) => (
                <div className="about__stat" key={stat.label}>
                  <span className="about__stat-value">
                    {stat.value}
                  </span>

                  <span className="about__stat-label">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* About image */}
          <motion.div
            className="about__image"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="about__image-frame">
              <img
                src="/profile.jpg"
                alt="Vincent Toluwani"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
    
  );
}
