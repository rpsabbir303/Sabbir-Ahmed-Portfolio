"use client";

import { motion, useReducedMotion } from "framer-motion";
import { experience } from "@/data/experience";

export function ResumeExperience() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="resume-block" aria-labelledby="resume-experience-title">
      <div className="resume-block__head">
        <p className="resume-kicker">Career</p>
        <h2 id="resume-experience-title" className="font-display">
          Professional experience
        </h2>
      </div>

      <ol className="resume-timeline">
        {experience.map((item, index) => (
          <motion.li
            key={item.id}
            className="resume-timeline__item"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{
              duration: 0.55,
              delay: reduceMotion ? 0 : index * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="resume-timeline__period">
              <p>{item.period}</p>
              <span>{item.employment}</span>
            </div>
            <div className="resume-timeline__body">
              <p className="resume-timeline__company">{item.company}</p>
              <h3>{item.title}</h3>
              {item.location ? (
                <p className="resume-timeline__location">{item.location}</p>
              ) : null}
              <p className="resume-timeline__summary">{item.summary}</p>
              <ul>
                {item.responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
