"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, ChevronDown } from "lucide-react";
import { images } from "@/lib/images";
import { fadeUp, staggerContainer } from "@/lib/animations";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900 to-surface-0" />

      {/* Floating glow orbs */}
      <div
        className="glow-orb w-[500px] h-[500px] bg-amber-400/10 top-[10%] left-[-10%]"
        style={{ animation: "float-slow 20s ease-in-out infinite, pulse-soft 8s ease-in-out infinite" }}
      />
      <div
        className="glow-orb w-[400px] h-[400px] bg-teal-400/8 bottom-[15%] right-[-5%]"
        style={{ animation: "float-slower 25s ease-in-out infinite, pulse-soft 10s ease-in-out infinite" }}
      />
      <div
        className="glow-orb w-[300px] h-[300px] bg-amber-500/6 top-[50%] left-[30%]"
        style={{ animation: "float-slow 22s ease-in-out infinite 3s, pulse-soft 12s ease-in-out infinite" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 w-full">
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
          {/* Text content */}
          <motion.div
            className="flex-1 text-center md:text-left"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              variants={fadeUp}
              className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-text-primary mb-6"
            >
              Nicholas Barker
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg sm:text-xl text-text-secondary mb-6 leading-relaxed"
            >
              <span className="text-amber-400 font-medium">
                Atmospheric Scientist.
              </span>{" "}
              Marathon Runner. Ocean Swimmer. Tennis Coach.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="text-base sm:text-lg text-text-secondary/80 leading-relaxed max-w-xl mb-8"
            >
              A Geelong kid who grew up watching the sky — and never stopped.
              Nicholas Barker holds a Bachelor of Science in Atmospheric Science
              from Monash University and brings a decade of disciplined shift
              work, a lifetime of competitive sport, and an unstoppable curiosity
              about the forces that shape our planet. Based in Melbourne,
              Australia.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex items-center justify-center md:justify-start gap-2 text-text-tertiary text-sm"
            >
              <MapPin size={16} className="text-amber-400/60" />
              <span>Melbourne, Australia</span>
            </motion.div>
          </motion.div>

          {/* Headshot */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <div className="clip-blob-1 w-64 h-72 sm:w-72 sm:h-80 md:w-80 md:h-[360px] lg:w-96 lg:h-[430px] relative">
              <Image
                src={images.hero.src}
                alt={images.hero.alt}
                width={images.hero.width}
                height={images.hero.height}
                priority
                className="w-full h-full object-cover"
                sizes="(max-width: 640px) 256px, (max-width: 768px) 288px, (max-width: 1024px) 320px, 384px"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <span className="text-text-tertiary text-xs tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ChevronDown size={20} className="text-text-tertiary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
