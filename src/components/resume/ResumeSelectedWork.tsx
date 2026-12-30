"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { StoreBadges } from "@/components/ui/StoreBadges";
import {
  getProjectCaseStudyHref,
  hasProjectCaseStudy,
  projects,
} from "@/data/projects";
import { shouldShowStoreBadges } from "@/lib/project-store-links";

export function ResumeSelectedWork() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="resume-block" aria-labelledby="resume-work-title">
      <div className="resume-block__head">
        <p className="resume-kicker">Selected work</p>
        <h2 id="resume-work-title" className="font-display">
          Selected projects
        </h2>
        <p className="resume-block__lede">
          The same verified portfolio projects featured on the homepage and
          portfolio.
        </p>
      </div>

      <div className="resume-work">
        {projects.map((project, index) => {
          const caseStudyHref = getProjectCaseStudyHref(project);
          const showStores =
            shouldShowStoreBadges(project) &&
            Boolean(project.appStoreUrl || project.playStoreUrl);

          return (
            <motion.article
              key={project.id}
              className={`resume-work-item resume-featured-card${
                index === 0 ? " resume-work-item--feature" : ""
              }`}
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: reduceMotion ? 0 : Math.min(index, 3) * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <a
                href={caseStudyHref ?? `/portfolio#${project.id}`}
                className="resume-work-item__media"
                {...(caseStudyHref
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                aria-label={
                  hasProjectCaseStudy(project)
                    ? `View case study for ${project.title}`
                    : `View ${project.title} in the portfolio`
                }
              >
                <Image
                  src={project.thumbnail}
                  alt={project.title}
                  fill
                  sizes={
                    index === 0
                      ? "(max-width: 900px) 100vw, 70vw"
                      : "(max-width: 900px) 100vw, 46vw"
                  }
                  className="resume-work-item__image"
                  priority={index === 0}
                />
              </a>
              <div className="resume-work-item__body">
                <p className="resume-work-item__category">{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="resume-work-item__links">
                  {caseStudyHref ? (
                    <a
                      href={caseStudyHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View case study
                    </a>
                  ) : (
                    <a href={`/portfolio#${project.id}`}>View project</a>
                  )}
                </div>
                {showStores ? (
                  <StoreBadges
                    appStoreUrl={project.appStoreUrl}
                    playStoreUrl={project.playStoreUrl}
                    className="resume-work-item__stores"
                  />
                ) : null}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
