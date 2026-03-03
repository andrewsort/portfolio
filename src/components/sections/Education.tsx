"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import { FaGraduationCap } from "react-icons/fa";

export default function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading title="Education" />

        <div className="flex flex-col gap-6">
          {portfolioData.education.map((edu, index) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-2xl p-8 glow-border hover:bg-bg-card-hover transition-colors duration-300 flex items-center gap-6"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                style={{
                  background: "linear-gradient(to bottom right, var(--accent-primary), var(--accent-secondary))",
                }}
              >
                <FaGraduationCap className="text-2xl" style={{ color: "var(--bg-primary)" }} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-text-primary">
                  {edu.institution}
                </h3>
                <p className="text-accent-secondary font-medium">
                  {edu.degree}
                </p>
                <p className="text-text-secondary text-sm font-mono mt-1">
                  {edu.period}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
