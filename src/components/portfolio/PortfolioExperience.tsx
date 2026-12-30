"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects } from "@/data/projects";
import {
  getAvailablePortfolioFilters,
  getPortfolioFilterCount,
  projectMatchesFilter,
  type PortfolioFilterId,
} from "@/data/portfolio-filters";
import { profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PortfolioFilters } from "@/components/portfolio/PortfolioFilters";
import { PortfolioHero } from "@/components/portfolio/PortfolioHero";
import {
  getPortfolioProjectLayout,
  PortfolioProject,
} from "@/components/portfolio/PortfolioProject";
import "@/components/portfolio/portfolio-page.css";

const designDisciplines =
  skillGroups.find((group) => group.category === "Design")?.items ?? [];

export function PortfolioExperience() {
  const reduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<PortfolioFilterId>("all");

  const filters = useMemo(
    () =>
      getAvailablePortfolioFilters(projects).map((filter) => ({
        ...filter,
        count: getPortfolioFilterCount(projects, filter.id),
      })),
    []
  );

  const visibleProjects = useMemo(
    () => projects.filter((project) => projectMatchesFilter(project, activeFilter)),
    [activeFilter]
  );

  return (
    <div className="portfolio-page">
      <Container>
        <PortfolioHero projectCount={projects.length} />

        <div className="portfolio-toolbar">
          <div>
            <p className="portfolio-toolbar__label">Index</p>
            <h2 className="portfolio-toolbar__title font-display">The work</h2>
          </div>
          <PortfolioFilters
            filters={filters}
            activeFilter={activeFilter}
            onChange={setActiveFilter}
          />
        </div>

        <motion.div
          className="portfolio-showcase"
          data-count={visibleProjects.length}
          layout={!reduceMotion}
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <PortfolioProject
                key={project.id}
                project={project}
                index={index}
                layout={getPortfolioProjectLayout(index, visibleProjects.length)}
                priority={index === 0}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {designDisciplines.length > 0 ? (
          <section className="portfolio-disciplines" aria-labelledby="portfolio-disciplines-title">
            <p className="portfolio-toolbar__label">Practice</p>
            <h2 id="portfolio-disciplines-title" className="font-display">
              Design disciplines behind the work
            </h2>
            <ul>
              {designDisciplines.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="portfolio-cta">
          <p className="portfolio-toolbar__label">Collaboration</p>
          <h2 className="font-display">Have a product that needs a clearer experience?</h2>
          <p>
            {profile.intro}
          </p>
          <Button href="/#contact" showArrow>
            Start a conversation
          </Button>
        </section>
      </Container>
    </div>
  );
}
