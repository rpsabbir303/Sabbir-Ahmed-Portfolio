"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ResumeActions } from "@/components/resume/ResumeActions";
import { profile, profileStats } from "@/data/profile";
import { resumeHero } from "@/data/resume";

export function ResumeHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="resume-hero" aria-labelledby="resume-hero-name">
      <motion.div
        className="resume-hero__copy"
        initial={reduceMotion ? false : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="resume-kicker">Curriculum vitae</p>
        <h1 id="resume-hero-name" className="resume-hero__name font-display">
          {resumeHero.name}
        </h1>
        <p className="resume-hero__title">{resumeHero.title}</p>
        <p className="resume-hero__intro">{profile.summary}</p>
        <ResumeActions mode="hero" className="resume-hero__actions" />
      </motion.div>

      <motion.aside
        className="resume-hero__aside"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="resume-hero__availability">
          <span aria-hidden="true" />
          {profile.availability}
        </p>
        <dl className="resume-hero__meta">
          <div>
            <dt>Experience</dt>
            <dd>{profile.yearsExperienceLabel} years</dd>
          </div>
          <div>
            <dt>Current role</dt>
            <dd>{profile.company}</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>
              {profile.address}
              <span> · {profile.locationNote}</span>
            </dd>
          </div>
        </dl>
        <ul className="resume-hero__stats">
          {profileStats.map((item) => (
            <li key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </motion.aside>
    </section>
  );
}
