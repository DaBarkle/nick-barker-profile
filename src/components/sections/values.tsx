"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { images } from "@/lib/images";
import { fadeUp, fadeIn, scaleIn, staggerContainer } from "@/lib/animations";
import { MapPin, Mail } from "lucide-react";

export function Values() {
  return (
    <section id="values" className="py-24 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-16 text-center"
        >
          <motion.h2
            variants={fadeUp}
            className="font-serif text-4xl sm:text-5xl font-bold text-text-primary"
          >
            Values & What&apos;s Next
          </motion.h2>
        </motion.div>

        {/* Personal qualities */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <motion.p
            variants={fadeUp}
            className="text-text-secondary leading-relaxed text-base sm:text-lg mb-6"
          >
            Nick describes himself as having &ldquo;a quiet but friendly
            personality.&rdquo; He is persistent. He pays attention to detail. He
            values honesty. He enjoys problem-solving and explaining concepts to
            others. He is, in his own words, &ldquo;unstoppably curious&rdquo; —
            someone who seeks to learn something new every day.
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="text-text-secondary/70 leading-relaxed text-base sm:text-lg"
          >
            These aren&apos;t resume keywords. They&apos;re the qualities that
            show up in every part of his life — in the way he completed a
            science degree through adversity, in the discipline of a decade of
            shift work, in the resilience of crossing a marathon finish line, and
            in the patience of teaching a kid how to hold a tennis racquet.
          </motion.p>
        </motion.div>

        {/* Feature quote */}
        <motion.blockquote
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-3xl mx-auto text-center mb-16 py-8"
        >
          <p className="font-serif text-xl sm:text-2xl lg:text-3xl text-text-primary/90 italic leading-relaxed">
            &ldquo;I have aspired to a scientific career all my life and believe
            now, more than ever, how vital it is to apply the skills of critical
            thinking, data evaluation and problem-solving to address some of the
            issues facing Australians and the planet on which we live.&rdquo;
          </p>
        </motion.blockquote>

        {/* Aspirations */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-text-secondary leading-relaxed text-base sm:text-lg max-w-3xl mx-auto text-center mb-20"
        >
          Nick is looking for a role where he can apply his atmospheric science
          education, his technical skills, and his deep curiosity about the
          natural world in an organisation that makes a difference. He is willing
          to relocate anywhere in Australia and is available for 24/7 shift work
          — something he has been doing, without complaint, for over a decade.
        </motion.p>

        {/* Closing image */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="relative max-w-2xl mx-auto mb-20"
        >
          <div className="mask-fade-edges mask-fade-bottom rounded-2xl overflow-hidden">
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

        {/* Contact */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center"
        >
          <motion.div
            variants={fadeUp}
            className="flex items-center justify-center gap-2 text-text-tertiary text-sm mb-4"
          >
            <MapPin size={16} className="text-amber-400/60" />
            <span>Melbourne, Australia</span>
          </motion.div>

          <motion.a
            variants={fadeUp}
            href="mailto:nickb125@gmail.com"
            className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors text-base mb-6"
          >
            <Mail size={18} />
            <span>nickb125@gmail.com</span>
          </motion.a>

          <motion.p
            variants={fadeUp}
            className="text-text-tertiary text-sm"
          >
            Let&apos;s connect.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
