"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  resumeCertification,
  resumeEducation,
  resumeLiveProductGroups,
} from "@/data/resume";
import { profileAchievements } from "@/data/profile";

export function ResumeCredentials() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section className="resume-block" aria-labelledby="resume-achievements-title">
        <div className="resume-block__head">
          <p className="resume-kicker">Record</p>
          <h2 id="resume-achievements-title" className="font-display">
            Professional achievements
          </h2>
        </div>
        <dl className="resume-achievements">
          {profileAchievements.map((item, index) => (
            <motion.div
              key={item.label}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.45,
                delay: reduceMotion ? 0 : index * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <dt>
                {item.value.toLocaleString("en-US")}
                {item.suffix}
              </dt>
              <dd>{item.label}</dd>
            </motion.div>
          ))}
        </dl>
      </section>

      <section className="resume-block" aria-labelledby="resume-products-title">
        <div className="resume-block__head">
          <p className="resume-kicker">Live products</p>
          <h2 id="resume-products-title" className="font-display">
            Eighteen products in market
          </h2>
          <p className="resume-block__lede">
            Names and categories as listed on the latest personal CV.
          </p>
        </div>
        <div className="resume-live">
          {resumeLiveProductGroups.map((group) => (
            <article key={group.label}>
              <h3>{group.label}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item.name}>
                    <span>{item.name}</span>
                    {item.category ? <em>{item.category}</em> : null}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="resume-block" aria-labelledby="resume-education-title">
        <div className="resume-block__head">
          <p className="resume-kicker">Background</p>
          <h2 id="resume-education-title" className="font-display">
            Education and certification
          </h2>
        </div>
        <div className="resume-education">
          <article>
            <p className="resume-kicker">Education</p>
            <h3>{resumeEducation.institute}</h3>
            <ul>
              {resumeEducation.credentials.map((credential) => (
                <li key={credential.title}>
                  <strong>{credential.title}</strong>
                  <span>{credential.year}</span>
                </li>
              ))}
            </ul>
          </article>
          <article>
            <p className="resume-kicker">Certification</p>
            <h3>{resumeCertification.title}</h3>
            <p>
              {resumeCertification.institute} — {resumeCertification.year}
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
