"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { images } from "@/lib/images";
import { fadeUp, fadeIn, scaleIn, staggerContainer, staggerFast } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { FlaskConical, Thermometer, BookOpen } from "lucide-react";

const grades = [
  { subject: "Dynamical Meteorology", grade: "High Distinction (81)", tier: "hd" },
  { subject: "Intro to Atmospheric Physics and Dynamics", grade: "Distinction (70)", tier: "d" },
  { subject: "Earth Atmosphere and Environment", grade: "Distinction", tier: "d" },
  { subject: "Classical Physics and Relativity", grade: "Distinction", tier: "d" },
  { subject: "Climate Dynamics", grade: "Credit", tier: "c" },
  { subject: "Climate Science", grade: "Credit", tier: "c" },
  { subject: "Astronomy", grade: "Credit", tier: "c" },
  { subject: "Scientific Practice and Communication", grade: "Credit", tier: "c" },
];

const skills = [
  "Python",
  "MATLAB",
  "RStudio",
  "GIS",
  "Field Instrumentation",
];

const fieldwork = [
  {
    title: "Climate Science Field Investigation",
    description:
      "Worked in a small team collecting and processing observational data using meteorological instrumentation. Measured air pressure, temperature, and humidity, then analysed the results to ensure data accuracy.",
  },
  {
    title: "Paleoclimatology Practical",
    description:
      "Worked with analysis methods used to interpret isotopic data from Antarctic ice core samples, relating to greenhouse gas analysis — the kind of work that connects deep geological time to the climate questions that matter right now.",
  },
];

export function Science() {
  return (
    <section id="science" className="py-24 md:py-32 relative">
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
            className="text-teal-400 text-sm font-mono tracking-widest uppercase mb-3"
          >
            The Foundation
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-serif text-4xl sm:text-5xl font-bold text-text-primary"
          >
            Science & Expertise
          </motion.h2>
        </motion.div>

        {/* Foundation paragraph */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-text-secondary leading-relaxed text-base sm:text-lg max-w-3xl mb-12"
        >
          Nick&apos;s degree was built with intention. His major in Atmospheric
          Science at Monash covered the breadth of the discipline: Dynamical
          Meteorology, Physical Meteorology, Tropical Meteorology, Climate
          Dynamics, Climate Science, Future Climates, and Paleoclimatology. His
          minors in Mathematics, Earth Science, and Astrophysics gave him the
          quantitative and physical science foundation that underpins serious
          atmospheric work.
        </motion.p>

        {/* Feature quote */}
        <motion.blockquote
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="border-l-2 border-amber-400/40 pl-8 py-4 mb-16 max-w-3xl"
        >
          <p className="font-serif text-xl sm:text-2xl lg:text-3xl text-text-primary/90 italic leading-relaxed">
            &ldquo;I am inspired by the wonder of the weather and how profoundly
            it affects all of us every day. I am always looking up.&rdquo;
          </p>
        </motion.blockquote>

        <div className="grid lg:grid-cols-2 gap-16 mb-16">
          {/* Grades table */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.h3
              variants={fadeUp}
              className="text-text-primary font-medium text-lg mb-6 flex items-center gap-2"
            >
              <BookOpen size={18} className="text-teal-400" />
              Academic Highlights
            </motion.h3>
            <div className="rounded-xl border border-border-default overflow-hidden">
              <table className="w-full">
                <tbody>
                  {grades.map((row, i) => (
                    <motion.tr
                      key={row.subject}
                      variants={fadeUp}
                      className={cn(
                        "border-b border-border-subtle last:border-b-0 transition-colors",
                        row.tier === "hd" && "bg-amber-400/5",
                        row.tier === "d" && "bg-teal-400/3"
                      )}
                    >
                      <td className="px-4 py-3 text-sm text-text-secondary">
                        {row.subject}
                      </td>
                      <td
                        className={cn(
                          "px-4 py-3 text-sm font-mono text-right whitespace-nowrap",
                          row.tier === "hd" && "text-amber-400",
                          row.tier === "d" && "text-teal-400",
                          row.tier === "c" && "text-text-tertiary"
                        )}
                      >
                        {row.grade}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Skills and fieldwork */}
          <div className="space-y-10">
            {/* Technical skills */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.h3
                variants={fadeUp}
                className="text-text-primary font-medium text-lg mb-5 flex items-center gap-2"
              >
                <FlaskConical size={18} className="text-teal-400" />
                Technical Skills
              </motion.h3>
              <motion.div variants={staggerFast} className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={fadeUp}
                    className="px-4 py-2 rounded-full text-sm font-mono bg-surface-2 text-teal-300 border border-border-default hover:border-teal-400/30 transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
              <motion.p
                variants={fadeUp}
                className="text-text-tertiary text-sm mt-4 leading-relaxed"
              >
                Used to analyse atmospheric datasets and model atmospheric
                phenomena across multiple subjects.
              </motion.p>
            </motion.div>

            {/* Fieldwork */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.h3
                variants={fadeUp}
                className="text-text-primary font-medium text-lg mb-5 flex items-center gap-2"
              >
                <Thermometer size={18} className="text-teal-400" />
                Research & Fieldwork
              </motion.h3>
              <div className="space-y-4">
                {fieldwork.map((item) => (
                  <motion.div
                    key={item.title}
                    variants={fadeUp}
                    className="border-l-2 border-teal-400/30 pl-5 py-2"
                  >
                    <h4 className="text-text-primary font-medium text-sm mb-1">
                      {item.title}
                    </h4>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* BOM callout */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="bg-surface-1 border border-border-default rounded-xl p-6 mb-16 max-w-3xl"
        >
          <p className="text-text-secondary text-sm leading-relaxed">
            <span className="text-amber-400 font-mono text-xs uppercase tracking-wider">
              2017
            </span>{" "}
            — While still an undergraduate, Nick completed the Bureau of
            Meteorology&apos;s Introduction to Meteorology intensive course. It
            was a signal of where his focus had always been — and where it was
            heading.
          </p>
        </motion.div>

        {/* Feature image */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="relative max-w-2xl mx-auto mb-12"
        >
          <div className="mask-fade-edges rounded-2xl overflow-hidden">
            <Image
              src={images.youYangs.src}
              alt={images.youYangs.alt}
              width={images.youYangs.width}
              height={images.youYangs.height}
              className="w-full h-auto"
              sizes="(max-width: 768px) 100vw, 672px"
            />
          </div>
        </motion.div>

        {/* Closing paragraph */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-text-secondary leading-relaxed text-base sm:text-lg max-w-3xl mx-auto text-center"
        >
          Nick is fascinated by extreme weather patterns, space weather, and how
          global systems affect Australia, the surrounding islands, the Antarctic
          and beyond. He follows SpaceX launches closely and describes himself as
          an autodidact — someone who is constantly learning about climate,
          weather, physics, and astronomy. His aspiration is to contribute
          science that supports the Paris Agreement.
        </motion.p>
      </div>
    </section>
  );
}
