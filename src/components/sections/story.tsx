"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { images } from "@/lib/images";
import { fadeUp, slideFromLeft, slideFromRight, staggerContainer } from "@/lib/animations";

export function Story() {
  return (
    <section id="story" className="py-24 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-16"
        >
          <motion.p
            variants={fadeUp}
            className="text-amber-400 text-sm font-mono tracking-widest uppercase mb-3"
          >
            The Story
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-serif text-4xl sm:text-5xl font-bold text-text-primary"
          >
            Always Looking Up
          </motion.h2>
        </motion.div>

        {/* Content grid */}
        <div className="grid md:grid-cols-5 gap-12 md:gap-16">
          {/* Text column */}
          <motion.div
            className="md:col-span-3 space-y-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.p variants={fadeUp} className="text-text-secondary leading-relaxed text-base sm:text-lg">
              Nick grew up in Geelong with his eyes on the sky. At Geelong
              Grammar School, he chose science subjects all the way through —
              Physics, Chemistry, Mathematical Methods, Specialist Mathematics,
              Further Mathematics — and earned an ATAR of 92.85. In Year 9, he
              spent a year at Timbertop, Geelong Grammar&apos;s legendary
              high-country campus in the Victorian bush. It&apos;s an immersive
              outdoor program built on resilience, physical fitness, and learning
              to rely on the people around you. That year, the weather surprised
              them with heavy snow during a hike in November — and for Nick,
              something clicked about the power and unpredictability of the
              atmosphere.
            </motion.p>

            <motion.p variants={fadeUp} className="text-text-secondary leading-relaxed text-base sm:text-lg">
              He went on to represent the school in the First Tennis Team and the
              ski team at Mt Buller, but it was the pull of science that defined
              his next step. He enrolled at Monash University to study a Bachelor
              of Science, majoring in Atmospheric Science with minors in
              Mathematics, Earth Science, and Astrophysics. His subject choices
              were deliberate — every one selected with the specific aim of a
              career in meteorology.
            </motion.p>

            <motion.p variants={fadeUp} className="text-text-secondary leading-relaxed text-base sm:text-lg">
              Nick&apos;s university journey took longer than the standard
              timeline. He navigated mental health challenges along the way —
              taking breaks from study to travel, work, and seek the support he
              needed. He returned each time more determined than the last.{" "}
              <span className="text-text-primary italic">
                &ldquo;This period of time has given me invaluable life skills
                and experience, and certainly demonstrates my tenacity and
                commitment,&rdquo;
              </span>{" "}
              he says. He completed his degree in 2023, having supported himself
              throughout with hospitality work, living independently in a
              Melbourne share house since leaving school.
            </motion.p>

            <motion.p variants={fadeUp} className="text-text-secondary leading-relaxed text-base sm:text-lg">
              It&apos;s a story about persistence, not a straight line. And the
              person who emerged from that journey carries something that
              can&apos;t be taught in a lecture theatre.
            </motion.p>
          </motion.div>

          {/* Photos column */}
          <div className="md:col-span-2 flex flex-col gap-8 items-center md:items-end">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={slideFromRight}
              className="relative"
            >
              <div className="transform rotate-2 rounded-lg overflow-hidden shadow-2xl shadow-black/30 border border-border-subtle">
                <Image
                  src={images.tennisTeam.src}
                  alt={images.tennisTeam.alt}
                  width={images.tennisTeam.width}
                  height={images.tennisTeam.height}
                  className="filter-vintage w-56 sm:w-64 h-auto"
                  sizes="(max-width: 640px) 224px, 256px"
                />
              </div>
              <p className="text-text-tertiary text-xs mt-3 text-center font-mono">
                First Tennis Team, Geelong Grammar
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={slideFromRight}
              className="relative"
            >
              <div className="transform -rotate-1 rounded-lg overflow-hidden shadow-2xl shadow-black/30 border border-border-subtle">
                <Image
                  src={images.skiTeam.src}
                  alt={images.skiTeam.alt}
                  width={images.skiTeam.width}
                  height={images.skiTeam.height}
                  className="filter-vintage w-52 sm:w-60 h-auto"
                  sizes="(max-width: 640px) 208px, 240px"
                />
              </div>
              <p className="text-text-tertiary text-xs mt-3 text-center font-mono">
                Ski Team, Mt Buller
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
