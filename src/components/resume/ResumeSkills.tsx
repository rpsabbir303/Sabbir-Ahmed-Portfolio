"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AboutToolIcon } from "@/components/sections/about/ToolIcons";
import { resumeSkillCategories, resumeTools } from "@/data/resume";

export function ResumeSkills() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="resume-block" aria-labelledby="resume-skills-title">
      <div className="resume-block__head">
        <p className="resume-kicker">Practice</p>
        <h2 id="resume-skills-title" className="font-display">
          Skills and expertise
        </h2>
      </div>

      <div className="resume-skills">
        {resumeSkillCategories.map((group, index) => (
          <motion.article
            key={group.category}
            className="resume-skill"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.45,
              delay: reduceMotion ? 0 : index * 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <h3>{group.category}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>

      <div className="resume-tools" aria-labelledby="resume-tools-title">
        <h3 id="resume-tools-title">Tools and technologies</h3>
        <ul>
          {resumeTools.map((tool) => (
            <li key={tool.id}>
              <AboutToolIcon id={tool.id} size={22} />
              <span>{tool.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
