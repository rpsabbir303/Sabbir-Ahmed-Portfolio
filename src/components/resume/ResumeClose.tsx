"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ResumeActions } from "@/components/resume/ResumeActions";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { resumeSocialLinks } from "@/data/resume";

export function ResumeClose() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section className="resume-block resume-download" aria-labelledby="resume-download-title">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="resume-kicker">Personal CV</p>
          <h2 id="resume-download-title" className="font-display">
            Download the latest CV
          </h2>
          <p>
            The original PDF includes experience, selected product contributions,
            live products, skills, education, and contact details.
          </p>
          <ResumeActions mode="download" className="resume-download__actions" />
        </motion.div>
      </section>

      <section className="resume-close" aria-labelledby="resume-contact-title">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="resume-kicker">Collaboration</p>
          <h2 id="resume-contact-title" className="font-display">
            Let’s design the next product with care.
          </h2>
          <p>
            Available for UI/UX design, product design, design systems, and web
            and mobile applications.
          </p>
          <ul className="resume-close__contacts">
            {resumeSocialLinks.map((item) => (
              <li key={item.label}>
                <span>{item.label}</span>
                {"href" in item && item.href ? (
                  <a
                    href={item.href}
                    {...(item.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {item.value}
                  </a>
                ) : (
                  <strong>{item.value}</strong>
                )}
              </li>
            ))}
          </ul>
          <div className="resume-close__actions">
            <ResumeActions mode="cta" />
            <SocialLinks variant="contact" />
          </div>
        </motion.div>
      </section>
    </>
  );
}
