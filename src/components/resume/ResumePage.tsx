"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { ResumeClose } from "@/components/resume/ResumeClose";
import { ResumeContributions } from "@/components/resume/ResumeContributions";
import { ResumeCredentials } from "@/components/resume/ResumeCredentials";
import { ResumeExperience } from "@/components/resume/ResumeExperience";
import { ResumeHero } from "@/components/resume/ResumeHero";
import { ResumePdfTemplate } from "@/components/resume/ResumePdfTemplate";
import { ResumeSelectedWork } from "@/components/resume/ResumeSelectedWork";
import { ResumeSkills } from "@/components/resume/ResumeSkills";
import { resumeSummary } from "@/data/resume";
import "@/components/resume/resume-page.css";

export function ResumePage() {
  const reduceMotion = useReducedMotion();

  return (
    <main id="main-content" className="resume-page">
      <Container>
        <ResumeHero />

        <motion.section
          className="resume-block resume-summary"
          aria-labelledby="resume-summary-title"
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="resume-block__head">
            <p className="resume-kicker">Profile</p>
            <h2 id="resume-summary-title" className="font-display">
              Professional summary
            </h2>
          </div>
          <div className="resume-summary__copy">
            <p>{resumeSummary.text}</p>
            <p>{resumeSummary.text2}</p>
            <p className="resume-summary__goal">{resumeSummary.goal}</p>
          </div>
        </motion.section>

        <ResumeExperience />
        <ResumeSelectedWork />
        <ResumeContributions />
        <ResumeSkills />
        <ResumeCredentials />
        <ResumeClose />
      </Container>
      <ResumePdfTemplate />
    </main>
  );
}
