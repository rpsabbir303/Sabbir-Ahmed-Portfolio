"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/types/project";
import {
  getProjectCaseStudyHref,
  hasProjectCaseStudy,
} from "@/data/projects";
import { isStoreUrlAvailable } from "@/lib/project-store-links";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { cn } from "@/lib/utils";

export type PortfolioProjectLayout = "feature" | "tall" | "wide";

type PortfolioProjectProps = {
  project: Project;
  index: number;
  layout: PortfolioProjectLayout;
  priority?: boolean;
};

const IMAGE_POSITION: Record<string, string> = {
  "duty-hour-app": "center 62%",
  "yoga-jen": "center 42%",
  "doctor-platform": "center center",
  autoworld: "center 58%",
  "cabwire-ride-sharing-app": "center center",
  "mapc-ev-charging": "center 46%",
};

export function getPortfolioProjectLayout(
  index: number,
  total: number
): PortfolioProjectLayout {
  if (total <= 1 || index === 0) return "feature";
  if (total === 2) return "wide";
  return index % 3 === 0 ? "feature" : index % 2 === 0 ? "wide" : "tall";
}

export function PortfolioProject({
  project,
  index,
  layout,
  priority = false,
}: PortfolioProjectProps) {
  const reduceMotion = useReducedMotion();
  const [hasError, setHasError] = useState(false);
  const caseStudyHref = getProjectCaseStudyHref(project);
  const hasCaseStudy = hasProjectCaseStudy(project);
  const showStores =
    isStoreUrlAvailable(project.appStoreUrl) ||
    isStoreUrlAvailable(project.playStoreUrl);
  const thumbnail = project.thumbnail?.trim() ?? "";
  const sizes =
    layout === "feature"
      ? "(max-width: 768px) 100vw, 92vw"
      : layout === "tall"
        ? "(max-width: 768px) 100vw, 40vw"
        : "(max-width: 768px) 100vw, 56vw";

  const media = (
    <div className="portfolio-project__media">
      {hasError || !thumbnail ? (
        <div className="portfolio-project__fallback">
          <p>Preview unavailable</p>
          <strong>{project.title}</strong>
        </div>
      ) : (
        <Image
          src={thumbnail}
          alt={`${project.title} product preview`}
          fill
          sizes={sizes}
          priority={priority}
          className="portfolio-project__image"
          style={{ objectPosition: IMAGE_POSITION[project.id] ?? "center" }}
          onError={() => setHasError(true)}
        />
      )}
      <div className="portfolio-project__veil" aria-hidden="true" />
      <span className="portfolio-project__open">
        {hasCaseStudy ? "View case study" : "Case study coming soon"}
        {hasCaseStudy ? <ArrowUpRight size={16} aria-hidden="true" /> : null}
      </span>
    </div>
  );

  return (
    <motion.article
      id={project.id}
      layout={!reduceMotion}
      initial={reduceMotion ? false : { opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: 16 }}
      transition={{
        duration: 0.55,
        delay: reduceMotion ? 0 : Math.min(index * 0.06, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        "project-card portfolio-project",
        `portfolio-project--${layout}`
      )}
    >
      {hasCaseStudy && caseStudyHref ? (
        <a
          href={caseStudyHref}
          target="_blank"
          rel="noopener noreferrer"
          className="portfolio-project__visual"
          aria-label={`View case study for ${project.title}`}
        >
          {media}
        </a>
      ) : (
        <div className="portfolio-project__visual">{media}</div>
      )}

      <div className="portfolio-project__body">
        <div className="portfolio-project__meta">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span>{project.category}</span>
        </div>
        <h2 className="portfolio-project__title font-display">{project.title}</h2>
        <p className="portfolio-project__summary">
          {project.summary ?? project.description}
        </p>
        <p className="portfolio-project__description">{project.description}</p>

        <div className="portfolio-project__actions">
          {hasCaseStudy && caseStudyHref ? (
            <a
              href={caseStudyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-project__link"
            >
              Check Full Case Study
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ) : (
            <span className="portfolio-project__soon">Coming Soon</span>
          )}
        </div>

        {showStores ? (
          <StoreBadges
            appStoreUrl={project.appStoreUrl}
            playStoreUrl={project.playStoreUrl}
            className="portfolio-project__stores"
          />
        ) : null}
      </div>
    </motion.article>
  );
}
