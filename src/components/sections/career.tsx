"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { Briefcase, Car, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

const roles = [
  {
    title: "Hospitality Team Member",
    org: "Crown Casino Melbourne",
    date: "2016 -- Present",
    icon: Briefcase,
    accent: "amber" as const,
    narrative:
      "For over a decade, Nick has worked 24/7 rostered shifts including nights at one of Melbourne's busiest venues. As a bartender and barista at Crown Casino, he's delivered customer service to diverse audiences in a fast-paced environment, and trained and taught new staff members in customer service.",
    aside:
      "Ten years of night shifts while completing an atmospheric science degree. That's not a job -- that's a statement about discipline, reliability, and the willingness to do what it takes.",
    highlights: [
      "10+ years of 24/7 shift work including nights",
      "Customer service to diverse audiences",
      "Training and mentoring new staff",
    ],
  },
  {
    title: "Australian Open Courtesy Car Driver",
    org: "Tennis Australia",
    date: "2020 -- Present",
    icon: Car,
    accent: "teal" as const,
    narrative:
      "Each January, Nick works at one of the world's premier sporting events. As a courtesy car driver for the Australian Open, he manages the transport of players and corporate sponsors to games and events, applying time management strategies in a dynamic operational environment. He demonstrates initiative in anticipating the preferences and needs of the players, and interacts with players and staff in a respectful and helpful manner.",
    aside:
      "It's a role that demands punctuality, poise, and the ability to read a room -- or a car -- at speed.",
    highlights: [
      "Transport of players and corporate sponsors",
      "Time management in dynamic operations",
      "Professional interactions with elite athletes",
    ],
  },
  {
    title: "Junior Tennis Coach",
    org: "Tennis Coach",
    date: "Current",
    icon: Heart,
    accent: "amber" as const,
    narrative:
      "Nick completed a Tennis Community Coach Course and now teaches kids how to play tennis. He holds a current Working With Children Check.",
    aside:
      "It's a role that reflects something core to who he is: the enjoyment of explaining concepts to others, patience, and a genuine desire to give back to a sport that has been part of his life since school.",
    highlights: [
      "Completed Tennis Community Coach Course",
      "Teaching children fundamentals of tennis",
      "Current Working With Children Check",
    ],
  },
];

export function Career() {
  return (
    <section id="career" className="py-24 md:py-32 relative">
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
            Experience
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-serif text-4xl sm:text-5xl font-bold text-text-primary"
          >
            Career & Experience
          </motion.h2>
        </motion.div>

        {/* Role cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-8"
        >
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <motion.div
                key={role.title}
                variants={fadeUp}
                className="group relative bg-surface-1 border border-border-default rounded-2xl p-6 sm:p-8 hover:border-border-active transition-all duration-300"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl bg-amber-400/3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="relative">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-5">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
                        role.accent === "amber"
                          ? "bg-amber-400/10 text-amber-400"
                          : "bg-teal-400/10 text-teal-400"
                      )}
                    >
                      <Icon size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                        <h3 className="text-text-primary font-semibold text-lg">
                          {role.title}
                        </h3>
                        <span className="font-mono text-xs text-text-tertiary bg-surface-2 px-3 py-1 rounded-full w-fit">
                          {role.date}
                        </span>
                      </div>
                      <p className="text-text-tertiary text-sm mt-1">
                        {role.org}
                      </p>
                    </div>
                  </div>

                  {/* Narrative */}
                  <p className="text-text-secondary text-base leading-relaxed mb-4">
                    {role.narrative}
                  </p>

                  {/* Aside */}
                  <p className="text-text-secondary/70 text-sm italic leading-relaxed mb-5">
                    {role.aside}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2">
                    {role.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="text-xs text-text-tertiary bg-surface-2 border border-border-subtle px-3 py-1.5 rounded-lg"
                      >
                        {hl}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
