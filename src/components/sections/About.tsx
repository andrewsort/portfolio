"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title="About Me" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <p className="text-text-secondary leading-relaxed text-lg mb-6">
              {portfolioData.summary}
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="glass rounded-xl p-4 text-center glow-border">
                <div className="text-3xl font-bold gradient-text">10+</div>
                <div className="text-text-secondary text-sm mt-1">Years Experience</div>
              </div>
              <div className="glass rounded-xl p-4 text-center glow-border">
                <div className="text-3xl font-bold gradient-text">4</div>
                <div className="text-text-secondary text-sm mt-1">Companies</div>
              </div>
              <div className="glass rounded-xl p-4 text-center glow-border">
                <div className="text-3xl font-bold gradient-text">50+</div>
                <div className="text-text-secondary text-sm mt-1">Technologies</div>
              </div>
              <div className="glass rounded-xl p-4 text-center glow-border">
                <div className="text-3xl font-bold gradient-text">AI</div>
                <div className="text-text-secondary text-sm mt-1">Focused</div>
              </div>
            </div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="glass rounded-2xl p-8 glow-border">
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-3 h-3 rounded-full bg-accent-tertiary" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="font-mono text-sm space-y-2">
                  <p><span className="text-accent-secondary">const</span> <span className="text-accent">andrew</span> = {"{"}</p>
                  <p className="pl-4"><span className="text-accent-tertiary">role</span>: <span className="text-green-400">&quot;{portfolioData.title}&quot;</span>,</p>
                  <p className="pl-4"><span className="text-accent-tertiary">experience</span>: <span className="text-yellow-400">&quot;10+ years&quot;</span>,</p>
                  <p className="pl-4"><span className="text-accent-tertiary">focus</span>: <span className="text-green-400">&quot;Generative AI & Full Stack&quot;</span>,</p>
                  <p className="pl-4"><span className="text-accent-tertiary">passion</span>: <span className="text-green-400">&quot;Building the future&quot;</span>,</p>
                  <p>{"}"}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
