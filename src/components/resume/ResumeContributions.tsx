"use client";

import { motion, useReducedMotion } from "framer-motion";
import { resumeContributions } from "@/data/resume";

export function ResumeContributions() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="resume-block" aria-labelledby="resume-contributions-title">
      <div className="resume-block__head">
        <p className="resume-kicker">From the CV</p>
        <h2 id="resume-contributions-title" className="font-display">
          Selected product contributions
        </h2>
        <p className="resume-block__lede">
          Verified design contributions recorded on the latest personal CV.
        </p>
      </div>

      <div className="resume-contributions">
        {resumeContributions.map((item, index) => (
          <motion.details
            key={item.id}
            className="resume-contribution"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.5,
              delay: reduceMotion ? 0 : Math.min(index, 4) * 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <summary>
              <span className="resume-contribution__index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="resume-contribution__heading">
                <strong>{item.name}</strong>
                <em>{item.type}</em>
              </span>
            </summary>
            <div className="resume-contribution__body">
              <p>{item.summary}</p>
              <p>
                <span>Core feature</span>
                {item.core}
              </p>
              <p>
                <span>Unique selling point</span>
                {item.usp}
              </p>
              <p className="resume-contribution__tool">{item.tool}</p>
            </div>
          </motion.details>
        ))}
      </div>
    </section>
  );
}
