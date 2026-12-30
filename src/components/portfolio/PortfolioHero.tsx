"use client";

import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/profile";

type PortfolioHeroProps = {
  projectCount: number;
};

export function PortfolioHero({ projectCount }: PortfolioHeroProps) {
  const reduceMotion = useReducedMotion();
  const countLabel = String(projectCount).padStart(2, "0");

  return (
    <section className="portfolio-hero">
      <motion.div
        className="portfolio-hero__copy"
        initial={reduceMotion ? false : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="portfolio-hero__eyebrow">Selected work</p>
        <h1 className="portfolio-hero__title font-display">
          Product design
          <span>with lasting form.</span>
        </h1>
        <p className="portfolio-hero__intro">{profile.intro}</p>
      </motion.div>

      <motion.dl
        className="portfolio-hero__meta"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
          <dt>Projects</dt>
          <dd>{countLabel}</dd>
        </div>
        <div>
          <dt>Focus</dt>
          <dd>Web & mobile</dd>
        </div>
        <div>
          <dt>Availability</dt>
          <dd className="portfolio-hero__availability">
            <span aria-hidden="true" />
            {profile.availability}
          </dd>
        </div>
      </motion.dl>
    </section>
  );
}
