"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { images } from "@/lib/images";
import {
  fadeUp,
  fadeIn,
  scaleIn,
  slideFromLeft,
  slideFromRight,
  staggerContainer,
} from "@/lib/animations";

export function Athlete() {
  return (
    <section id="athlete" className="py-24 md:py-32 relative overflow-hidden">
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
            Endurance
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-serif text-4xl sm:text-5xl font-bold text-text-primary"
          >
            Athlete & Adventurer
          </motion.h2>
        </motion.div>

        {/* Opening paragraph */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-text-secondary leading-relaxed text-base sm:text-lg max-w-3xl mb-20"
        >
          If Nick&apos;s academic record shows what he knows, his athletic life
          shows who he is. The same person who earned a High Distinction in
          Dynamical Meteorology has also crossed the finish line of multiple full
          marathons, swum the open ocean for charity more times than most people
          go to the beach, and competed in tennis at every level from school to
          Melbourne Park.
        </motion.p>

        {/* === MARATHON === */}
        <div className="mb-24">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mb-10"
          >
            <motion.div variants={fadeUp} className="flex items-baseline gap-4 mb-4">
              <span className="font-mono text-4xl sm:text-5xl font-bold text-amber-400/20">
                42.2
              </span>
              <span className="font-mono text-sm text-amber-400/50 uppercase tracking-wider">
                km
              </span>
            </motion.div>
            <motion.h3
              variants={fadeUp}
              className="font-serif text-2xl sm:text-3xl text-text-primary mb-4"
            >
              Marathon Running
            </motion.h3>
            <motion.p
              variants={fadeUp}
              className="text-text-secondary leading-relaxed text-base sm:text-lg max-w-2xl"
            >
              Nick is a multiple marathon finisher. He has completed the
              Melbourne Marathon and the Sydney Marathon — 42.2 kilometres of
              sustained effort, mental discipline, and the refusal to stop.
              &ldquo;I enjoy setting myself difficult challenges,&rdquo; he says.
              Running is how he tests himself, and the finish line is never
              really the point. It&apos;s the training, the commitment, and the
              knowledge that he showed up and did the work.
            </motion.p>
          </motion.div>

          {/* Marathon photo mosaic */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            <motion.div
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="col-span-2 md:col-span-1 md:row-span-2"
            >
              <div className="clip-blob-3 relative aspect-[3/4] overflow-hidden">
                <Image
                  src={images.marathon2019.src}
                  alt={images.marathon2019.alt}
                  width={images.marathon2019.width}
                  height={images.marathon2019.height}
                  className="w-full h-full object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <p className="text-text-tertiary text-xs mt-3 text-center font-mono">
                Melbourne 2019
              </p>
            </motion.div>

            <motion.div
              variants={slideFromRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <div className="clip-blob-2 relative aspect-square overflow-hidden">
                <Image
                  src={images.marathon2024.src}
                  alt={images.marathon2024.alt}
                  width={images.marathon2024.width}
                  height={images.marathon2024.height}
                  className="w-full h-full object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <p className="text-text-tertiary text-xs mt-3 text-center font-mono">
                Melbourne 2024
              </p>
            </motion.div>

            <motion.div
              variants={slideFromRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <div className="clip-blob-4 relative aspect-square overflow-hidden">
                <Image
                  src={images.marathonSydney2025.src}
                  alt={images.marathonSydney2025.alt}
                  width={images.marathonSydney2025.width}
                  height={images.marathonSydney2025.height}
                  className="w-full h-full object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <p className="text-text-tertiary text-xs mt-3 text-center font-mono">
                Sydney 2025
              </p>
            </motion.div>
          </div>
        </div>

        {/* === OCEAN SWIMMING === */}
        <div className="mb-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={slideFromLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <div className="clip-blob-5 relative aspect-[3/4] overflow-hidden max-w-sm mx-auto md:mx-0">
                <Image
                  src={images.pierToPub2025.src}
                  alt={images.pierToPub2025.alt}
                  width={images.pierToPub2025.width}
                  height={images.pierToPub2025.height}
                  className="w-full h-full object-cover"
                  sizes="(max-width: 768px) 80vw, 40vw"
                />
              </div>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.div variants={fadeUp} className="flex items-baseline gap-4 mb-4">
                <span className="font-mono text-4xl sm:text-5xl font-bold text-teal-400/20">
                  10+
                </span>
                <span className="font-mono text-sm text-teal-400/50 uppercase tracking-wider">
                  years
                </span>
              </motion.div>
              <motion.h3
                variants={fadeUp}
                className="font-serif text-2xl sm:text-3xl text-text-primary mb-4"
              >
                Ocean Swimming
              </motion.h3>
              <motion.p
                variants={fadeUp}
                className="text-text-secondary leading-relaxed text-base sm:text-lg"
              >
                Every year, Nick swims the Lorne Pier to Pub — one of
                Australia&apos;s most iconic open-water events. He&apos;s been
                doing it for over a decade, making him a veteran competitor now
                swimming in the SHARKBAIT category. It&apos;s a charity swim that
                raises money for the local Surf Club and community, and
                it&apos;s become one of the constants in his year.
              </motion.p>
            </motion.div>
          </div>
        </div>

        {/* === TRAIL RUNNING === */}
        <div className="mb-24">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mb-10"
          >
            <motion.h3
              variants={fadeUp}
              className="font-serif text-2xl sm:text-3xl text-text-primary mb-4"
            >
              Mountain to Surf & Trail Running
            </motion.h3>
            <motion.p
              variants={fadeUp}
              className="text-text-secondary leading-relaxed text-base sm:text-lg max-w-2xl"
            >
              Nick is a regular competitor in the Mountain to Surf run and has
              been racing trail events for years. Whether it&apos;s bush trails
              through eucalyptus forest or the coastal terrain between Aireys
              Inlet and Lorne, running in nature is where fitness meets the
              landscape he loves.
            </motion.p>
          </motion.div>

          {/* Trail photos: large feature + two smaller */}
          <div className="grid grid-cols-3 gap-4 md:gap-6">
            <motion.div
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="col-span-3 md:col-span-2"
            >
              <div className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-2xl">
                <Image
                  src={images.trail2012.src}
                  alt={images.trail2012.alt}
                  width={images.trail2012.width}
                  height={images.trail2012.height}
                  className="w-full h-full object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 66vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-0/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p className="text-text-tertiary text-xs font-mono">
                    Trail Race, 2012
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="col-span-3 md:col-span-1 grid grid-cols-2 md:grid-cols-1 gap-4 md:gap-6">
              <motion.div
                variants={slideFromRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
              >
                <div className="clip-blob-1 relative aspect-square overflow-hidden">
                  <Image
                    src={images.mts2025.src}
                    alt={images.mts2025.alt}
                    width={images.mts2025.width}
                    height={images.mts2025.height}
                    className="w-full h-full object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
                <p className="text-text-tertiary text-xs mt-2 text-center font-mono">
                  MTS 2025
                </p>
              </motion.div>

              <motion.div
                variants={slideFromRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
              >
                <div className="clip-blob-4 relative aspect-square overflow-hidden">
                  <Image
                    src={images.mts2023.src}
                    alt={images.mts2023.alt}
                    width={images.mts2023.width}
                    height={images.mts2023.height}
                    className="w-full h-full object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
                <p className="text-text-tertiary text-xs mt-2 text-center font-mono">
                  MTS 2023
                </p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* === NZ HIKING FEATURE === */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="relative mb-24 -mx-6 md:mx-0 rounded-none md:rounded-3xl overflow-hidden"
        >
          <div className="relative aspect-[3/4] sm:aspect-[4/5] md:aspect-[16/9] lg:aspect-[2/1]">
            <Image
              src={images.nzHiking.src}
              alt={images.nzHiking.alt}
              width={images.nzHiking.width}
              height={images.nzHiking.height}
              className="w-full h-full object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-0 via-surface-0/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 md:p-14">
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-text-primary mb-4">
                Travel & Adventure
              </h3>
              <p className="text-text-secondary leading-relaxed text-base sm:text-lg max-w-2xl">
                Nick has travelled extensively through Europe, Asia, the United
                States, and New Zealand. He describes himself as someone who
                loves learning about different cultures and meeting different
                people. The photos tell the story — hiking above Queenstown with
                mountains and glacial lakes stretching to the horizon, or
                standing on the summit of the You Yangs in Victoria with the
                Australian bush rolling out beneath a dramatic sky.
              </p>
            </div>
          </div>
        </motion.div>

        {/* === COMMUNITY / CHARITY + TENNIS & SKIING === */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          {/* Charity */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col items-center md:items-start"
          >
            <motion.div
              variants={scaleIn}
              className="w-48 sm:w-56 mb-6"
            >
              <div className="clip-blob-2 relative aspect-square overflow-hidden">
                <Image
                  src={images.charity2014.src}
                  alt={images.charity2014.alt}
                  width={images.charity2014.width}
                  height={images.charity2014.height}
                  className="w-full h-full object-cover filter-vintage"
                  sizes="224px"
                />
              </div>
            </motion.div>
            <motion.p
              variants={fadeUp}
              className="text-text-tertiary text-xs font-mono mb-3"
            >
              The Color Run, 2014
            </motion.p>
          </motion.div>

          {/* Tennis & Skiing callbacks */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-6"
          >
            <motion.div variants={fadeUp}>
              <h3 className="font-serif text-xl text-text-primary mb-2">
                Competitive Tennis
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                Tennis has been a thread through Nick&apos;s entire life. He
                represented Geelong Grammar School in the First Tennis Team,
                played for the Monash University Tennis Team, and currently plays
                competition tennis at Melbourne Park. He recently completed a
                Tennis Community Coach Course and now coaches junior players —
                closing the loop from competitor to mentor.
              </p>
            </motion.div>

            <motion.div variants={fadeUp}>
              <h3 className="font-serif text-xl text-text-primary mb-2">
                Skiing
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                As a schoolboy, Nick was part of the ski team at Mt Buller —
                another expression of the same appetite for physicality and the
                outdoors that runs through everything he does.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
