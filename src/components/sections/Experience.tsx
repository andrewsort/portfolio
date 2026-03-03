"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="Experience"
          subtitle="My professional journey"
        />

        <div className="relative">
          {/* Timeline line — centered on desktop, left on mobile */}
          <div
            className="absolute top-0 bottom-0 w-px"
            style={{
              left: "1rem",
              background:
                "linear-gradient(to bottom, var(--accent-primary), var(--accent-secondary), var(--accent-tertiary))",
            }}
          />
          <div
            className="hidden md:block absolute top-0 bottom-0 w-px"
            style={{
              left: "50%",
              background:
                "linear-gradient(to bottom, var(--accent-primary), var(--accent-secondary), var(--accent-tertiary))",
            }}
          />

          <div className="space-y-12">
            {portfolioData.experience.map((exp, index) => {
              const isRight = index % 2 === 1;
              return (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative"
                >
                  {/* Mobile timeline dot */}
                  <div
                    className="md:hidden absolute w-3 h-3 rounded-full"
                    style={{
                      left: "calc(1rem - 5px)",
                      top: "1.5rem",
                      background: "var(--accent-primary)",
                      boxShadow: "0 0 10px var(--accent-primary)",
                    }}
                  />

                  {/* Desktop timeline dot */}
                  <div
                    className="hidden md:block absolute w-3 h-3 rounded-full"
                    style={{
                      left: "calc(50% - 5px)",
                      top: "1.5rem",
                      background: "var(--accent-primary)",
                      boxShadow: "0 0 10px var(--accent-primary)",
                    }}
                  />

                  {/* Card container */}
                  <div
                    className={`ml-10 md:ml-0 md:w-[calc(50%-2rem)] ${
                      isRight ? "md:ml-[calc(50%+2rem)]" : ""
                    }`}
                  >
                    <div className="glass rounded-2xl p-6 glow-border hover:bg-bg-card-hover transition-all duration-300">
                      <div className="text-xs font-mono text-accent mb-2">
                        {exp.period}
                      </div>
                      <h3 className="text-xl font-bold text-text-primary mb-1">
                        {exp.role}
                      </h3>
                      <div className="text-accent-secondary font-medium text-sm mb-1">
                        {exp.company}
                      </div>
                      <div className="text-text-secondary text-xs mb-4">
                        {exp.location}
                      </div>

                      <ul className="space-y-2 text-text-secondary text-sm">
                        {exp.description.slice(0, 3).map((item, i) => (
                          <li key={i} className="leading-relaxed">
                            {item}
                          </li>
                        ))}
                        {exp.description.length > 3 && (
                          <li className="text-accent text-xs mt-2">
                            +{exp.description.length - 3} more achievements
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
