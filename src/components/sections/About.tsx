"use client";

import { useSpring, useTransform } from "framer-motion";
import { usePointerParallax } from "@/hooks/usePointerParallax";
import { Container } from "@/components/ui/Container";
import { AboutBackground } from "@/components/sections/about/AboutBackground";
import { AboutVisual } from "@/components/sections/about/AboutVisual";
import { AboutContent } from "@/components/sections/about/AboutContent";
import "@/components/sections/about/about.css";

export function About() {
  const { sectionRef, mouseX, mouseY, reduceMotion } = usePointerParallax();
  const springX = useSpring(mouseX, { stiffness: 32, damping: 28 });
  const springY = useSpring(mouseY, { stiffness: 32, damping: 28 });
  const decoX = useTransform(springX, [0, 1], reduceMotion ? [0, 0] : [-12, 12]);
  const decoY = useTransform(springY, [0, 1], reduceMotion ? [0, 0] : [-10, 10]);

  return (
    <section ref={sectionRef} id="about" className="about-section scroll-mt-28">
      <AboutBackground parallaxX={decoX} parallaxY={decoY} />

      <Container>
        <div className="about-grid">
          <AboutVisual parallaxX={decoX} parallaxY={decoY} />
          <AboutContent />
        </div>
      </Container>
    </section>
  );
}
